#!/usr/bin/env node
/**
 * Trial Evidence Lab local ledger (Claude plugin edition).
 * Single-user command-line adapter for the research-database and statistics code.
 * Filesystem permission is the authorization boundary.
 *
 * Differences from the transfer package's tools/ledger.mjs (the research-db.ts,
 * statistics.ts, migrations, and benchmark seed are byte-identical copies):
 *   1. The plugin never writes to its bundled seed database. A working database
 *      lives at a path the user chooses (--db PATH or TEL_LEDGER_DB).
 *   2. --init PATH creates that working database from the seed (never overwrites).
 *   3. --backup DEST writes a consistent, integrity-checked copy (never overwrites).
 *   4. --check reports the runtime and seed status before any research starts.
 *   5. Node-version and module failures produce a clear JSON error.
 *   6. The Node "experimental SQLite" notice no longer pollutes stderr.
 */
import { existsSync, readFileSync, readdirSync, mkdirSync, openSync, closeSync, copyFileSync, chmodSync, statSync, realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

process.removeAllListeners('warning'); // suppress only the experimental-SQLite notice

const ROOT = fileURLToPath(new URL('./', import.meta.url));
const SEED = resolve(ROOT, 'seed/reference-library.sqlite');
const OWNER = 'local-user';
const LIMIT = 1024 * 1024;

const operations = {
  research_status: 'researchStatus', begin_research: 'beginResearch',
  search_studies: 'searchStudies', get_study: 'getStudy',
  search_sources: 'searchSources', get_source: 'getSource',
  list_citations: 'listCitations', save_study: 'saveStudy',
  save_source: 'saveSource', save_citation: 'saveCitation',
  record_search: 'recordSearch', import_benchmarks: 'importBenchmarks',
  end_research: 'endResearch', export_research: 'exportResearch',
};
const calculations = {
  analyze_binary: 'analyzeBinary', analyze_continuous: 'analyzeContinuous',
  analyze_prepost: 'analyzePrePost',
};

const USAGE = [
  'node ledger.mjs --help',
  'node ledger.mjs --check',
  'node ledger.mjs --init WORKING_DB_PATH',
  'node ledger.mjs --db WORKING_DB_PATH --backup BACKUP_PATH',
  'node ledger.mjs [--db WORKING_DB_PATH] < request.json   (TEL_LEDGER_DB may replace --db)',
];

function fail(message) { throw new Error(message); }
const sha256File = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const sameFile = (a, b) => {
  if (resolve(a) === resolve(b)) return true;
  try { return existsSync(a) && existsSync(b) && realpathSync(a) === realpathSync(b); } catch { return false; }
};

async function loadRuntime() {
  const [maj, min] = process.versions.node.split('.').map(Number);
  let DatabaseSync, research, statistics;
  try { ({ DatabaseSync } = await import('node:sqlite')); }
  catch (e) { fail(`This Node.js (${process.versions.node}) lacks the built-in node:sqlite module. Tested on 22.23.4; the package author tested 24.22.1. Install Node.js 22.18 or later. (${e.message})`); }
  try {
    research = await import('./source/lib/research-db.ts');
    statistics = await import('./source/lib/statistics.ts');
  } catch (e) {
    fail(`This Node.js (${process.versions.node}) cannot load the bundled TypeScript modules without a flag. Use Node.js 22.18 or later, or add --experimental-strip-types. (${e.message})`);
  }
  return { DatabaseSync, research, statistics, maj, min };
}

class SqliteD1 {
  constructor(DatabaseSync, filename) {
    const migrationDir = resolve(ROOT, 'source/drizzle');
    const migrations = readdirSync(migrationDir).filter(f => f.endsWith('.sql')).sort()
      .map(f => [f, readFileSync(resolve(migrationDir, f), 'utf8')]);
    if (!migrations.length) fail('Bundled database migrations are missing.');
    this.signature = createHash('sha256').update(JSON.stringify(migrations)).digest('hex');
    const fresh = !existsSync(filename);
    if (fresh) {
      mkdirSync(dirname(filename), { recursive: true });
      closeSync(openSync(filename, 'wx', 0o600));
    }
    this.sql = new DatabaseSync(filename);
    try {
      this.sql.exec('PRAGMA busy_timeout=5000');
      if (fresh) {
        this.sql.exec('BEGIN');
        try {
          for (const [, sql] of migrations) this.sql.exec(sql);
          this.sql.exec('CREATE TABLE _portable_ledger_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
          this.sql.prepare('INSERT INTO _portable_ledger_meta (key,value) VALUES (?,?)').run('migration_sha256', this.signature);
          this.sql.exec('COMMIT');
        } catch (error) { this.sql.exec('ROLLBACK'); throw error; }
      } else {
        const table = this.sql.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='_portable_ledger_meta'").get();
        if (!table || this.sql.prepare("SELECT value FROM _portable_ledger_meta WHERE key='migration_sha256'").get()?.value !== this.signature)
          fail('Existing database schema is not this portable ledger version. Preserve it and choose a new --db path; no migrations were applied.');
      }
    } catch (error) { this.sql.close(); throw error; }
  }
  prepare(sql) {
    const db = this.sql;
    let values = [];
    const statement = {
      bind(...args) { values = args; return statement; },
      async all() { return { results: db.prepare(sql).all(...values) }; },
      async first() { return db.prepare(sql).get(...values) ?? null; },
      async run() { return { meta: { changes: Number(db.prepare(sql).run(...values).changes) } }; },
    };
    return statement;
  }
  async batch(statements) {
    this.sql.exec('BEGIN');
    try {
      const result = [];
      for (const statement of statements) result.push(await statement.run());
      this.sql.exec('COMMIT');
      return result;
    } catch (error) { this.sql.exec('ROLLBACK'); throw error; }
  }
  close() { this.sql.close(); }
}

async function readInput() {
  if (process.stdin.isTTY) fail('Provide one JSON request on standard input.');
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > LIMIT) fail('Input exceeds the 1 MiB limit.');
    chunks.push(chunk);
  }
  let request;
  try { request = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { fail('Standard input is not valid JSON.'); }
  if (!request || typeof request !== 'object' || Array.isArray(request)
      || Object.keys(request).some(k => !['operation', 'args'].includes(k)))
    fail('Provide one JSON object with operation and optional args.');
  if (!Object.hasOwn(operations, request.operation) && !Object.hasOwn(calculations, request.operation))
    fail('Unknown operation. Run with --help for supported operations.');
  const args = request.args ?? {};
  if (!args || typeof args !== 'object' || Array.isArray(args) || Object.hasOwn(args, 'owner'))
    fail('args must be an object without an owner override.');
  return { operation: request.operation, args };
}

function parseArgv(argv) {
  const out = { mode: 'request', db: process.env.TEL_LEDGER_DB || null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '--check') { out.mode = a.slice(2); }
    else if (a === '--init' || a === '--backup' || a === '--db') {
      const v = argv[++i];
      if (!v || v.startsWith('--')) fail(`${a} requires a path.\n${USAGE.join('\n')}`);
      if (a === '--db') out.db = v; else { out.mode = a.slice(2); out.target = v; }
    } else fail(`Unknown argument ${a}.\n${USAGE.join('\n')}`);
  }
  return out;
}

const localScope = 'Persistent local single-user ledger. Filesystem permissions authorize access; no authenticated identity or cloud synchronization is used.';
let db;
try {
  const opts = parseArgv(process.argv.slice(2));

  if (opts.mode === 'help') {
    console.log(JSON.stringify({ usage: USAGE,
      input: { operation: 'research_status', args: {} },
      operations: [...Object.keys(operations), ...Object.keys(calculations)],
      scope: 'Local single-user CLI, not HTTP or MCP. Filesystem permissions authorize access; no multiuser security, synchronization, automatic research, or background execution.' }, null, 2));
  } else if (opts.mode === 'check') {
    const report = { node: process.versions.node, seedPresent: existsSync(SEED), seedSha256: existsSync(SEED) ? sha256File(SEED) : null, moduleSqlite: false, moduleTypeScript: false, errors: [] };
    try { await import('node:sqlite'); report.moduleSqlite = true; } catch (e) { report.errors.push(String(e.message)); }
    try { await import('./source/lib/statistics.ts'); await import('./source/lib/research-db.ts'); report.moduleTypeScript = true; } catch (e) { report.errors.push(String(e.message)); }
    report.ready = report.seedPresent && report.moduleSqlite && report.moduleTypeScript;
    report.workingDatabase = opts.db ? { path: resolve(opts.db), exists: existsSync(opts.db) } : 'not set (use --init PATH, then pass --db PATH or set TEL_LEDGER_DB)';
    console.log(JSON.stringify(report, null, 2));
    if (!report.ready) process.exitCode = 1;
  } else if (opts.mode === 'init') {
    const target = resolve(opts.target);
    if (sameFile(target, SEED)) fail('Choose a working database path outside the plugin folder.');
    if (existsSync(target)) fail(`${target} already exists. Choose a new path; this command never overwrites a database.`);
    const rt = await loadRuntime(); // verify the runtime before creating any file
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(SEED, target, 1 /* COPYFILE_EXCL */);
    try { chmodSync(target, 0o600); } catch { /* permission model varies by platform */ }
    const check = new SqliteD1(rt.DatabaseSync, target); // verifies schema signature
    const verdict = check.sql.prepare('PRAGMA integrity_check').get();
    const counts = Object.fromEntries(['research_studies', 'research_sources', 'research_citations', 'research_sessions']
      .map(t => [t, check.sql.prepare(`SELECT COUNT(*) AS c FROM ${t}`).get().c]));
    check.close();
    console.log(JSON.stringify({ initialized: target, sha256: sha256File(target), integrity: verdict.integrity_check, counts,
      next: 'Pass --db with this path (or set TEL_LEDGER_DB) on every ledger command. Back this file up outside the plugin folder.' }, null, 2));
  } else if (opts.mode === 'backup') {
    if (!opts.db) fail('--backup requires --db WORKING_DB_PATH (or TEL_LEDGER_DB).');
    const source = resolve(opts.db), dest = resolve(opts.target);
    if (!existsSync(source)) fail(`Working database ${source} does not exist.`);
    if (sameFile(source, dest)) fail('The backup path must differ from the working database.');
    if (existsSync(dest)) fail(`${dest} already exists. Choose a new path; this command never overwrites a file.`);
    mkdirSync(dirname(dest), { recursive: true });
    const rt = await loadRuntime();
    db = new SqliteD1(rt.DatabaseSync, source);
    db.sql.exec(`VACUUM INTO '${dest.replace(/'/g, "''")}'`);
    try { chmodSync(dest, 0o600); } catch { /* permission model varies by platform */ }
    const copy = new rt.DatabaseSync(dest);
    const integrity = copy.prepare('PRAGMA integrity_check').get().integrity_check;
    const counts = Object.fromEntries(['research_studies', 'research_sources', 'research_citations', 'research_sessions']
      .map(t => [t, copy.prepare(`SELECT COUNT(*) AS c FROM ${t}`).get().c]));
    copy.close();
    if (integrity !== 'ok') fail(`Backup written to ${dest} but failed its integrity check (${integrity}). Do not rely on it.`);
    console.log(JSON.stringify({ backup: dest, bytes: statSync(dest).size, sha256: sha256File(dest), integrity, counts }, null, 2));
  } else {
    const { operation, args } = await readInput();
    const rt = await loadRuntime();
    let result;
    if (Object.hasOwn(calculations, operation)) result = rt.statistics[calculations[operation]](args);
    else {
      if (!opts.db) fail('No working database chosen. Run --init WORKING_DB_PATH once, then pass --db WORKING_DB_PATH (or set TEL_LEDGER_DB). The plugin never writes to its bundled seed.');
      const path = resolve(opts.db);
      if (sameFile(path, SEED)) fail('Refusing to open the bundled seed database. Use --init to create a working copy outside the plugin folder.');
      if (!existsSync(path)) fail(`Working database ${path} does not exist. Run --init ${path} first; this prevents a typo from silently creating an empty ledger.`);
      db = new SqliteD1(rt.DatabaseSync, path);
      result = await rt.research[operations[operation]](db, OWNER, args);
    }
    if (operation === 'research_status') result.scope = localScope;
    if (result.priorDatabase) result.priorDatabase.scope = localScope;
    if (result.finalDatabaseReview) result.finalDatabaseReview.scope = localScope;
    console.log(JSON.stringify({ operation, scope: 'local single-user', result }, null, 2));
  }
} catch (error) {
  console.error(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }));
  process.exitCode = 1;
} finally { try { db?.close(); } catch { /* already closed */ } }
