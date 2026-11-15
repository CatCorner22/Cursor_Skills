/** Persistent owner-scoped research ledger. Raw D1 API; no clinical participant data. */
import benchmarkData from '../knowledge/benchmarks.json' with { type: 'json' };
export type GradeCode = 'A' | 'B' | 'C' | 'D' | 'U';
export interface Grade {
    grade: GradeCode;
    rationale: string;
    scope: string;
    evidenceDepth: string;
    [key: string]: unknown;
}
export interface StudyRecord {
    title: string;
    authors: string[];
    publicationDate: string;
    purpose: string;
    authorsClaims: string[];
    keywords: string[];
    identifiers?: {
        doi?: string;
        pmid?: string;
        nctId?: string;
    };
    grades: {
        design: Grade;
        results: Grade;
        conclusions: Grade;
    };
    [key: string]: unknown;
}
export interface SourceRecord {
    title: string;
    url: string;
    evidenceDepth: string;
    [key: string]: unknown;
}
interface DbResult {
    results?: Record<string, unknown>[];
    meta?: {
        changes?: number;
    };
}
export interface ResearchDatabase {
    prepare(sql: string): {
        bind(...values: unknown[]): any;
        all(): Promise<DbResult>;
        first(): Promise<Record<string, unknown> | null>;
        run(): Promise<DbResult>;
    };
    batch(statements: any[]): Promise<DbResult[]>;
}
function checkOwner(owner: string) { if (typeof owner !== 'string' || !owner.trim() || owner.length > 300)
    throw new Error('Authenticated Site identity is required for persistent research records.'); }
function textValue(v: unknown, name: string, max = 10000): string { if (typeof v !== 'string' || !v.trim() || v.length > max)
    throw new Error(`${name} must be a nonblank string of at most ${max} characters.`); return v.trim(); }
function idValue(v: unknown, name = 'id') { const s = textValue(v, name, 180); if (!/^[A-Za-z0-9_:.\/()+-]+$/.test(s))
    throw new Error(`${name} contains unsupported characters.`); return s; }
function stringList(v: unknown, name: string, required = false): string[] { if (!Array.isArray(v) || v.length > 100 || (required && v.length === 0))
    throw new Error(`${name} must be an array${required ? ' with at least one entry' : ''}, at most 100 entries.`); return v.map(x => textValue(x, name, 2000)); }
function integer(v: unknown, name: string, min: number, max: number, defaultValue?: number) { if (v === undefined && defaultValue !== undefined)
    return defaultValue; if (typeof v !== 'number' || !Number.isInteger(v) || v < min || v > max)
    throw new Error(`${name} must be an integer from ${min} to ${max}.`); return v; }
function obj(v: unknown, name: string): Record<string, any> { if (!v || typeof v !== 'object' || Array.isArray(v))
    throw new Error(`${name} must be an object.`); return v as Record<string, any>; }
function dateNow() { return new Date().toISOString(); }
function json(v: unknown) { const result = JSON.stringify(v); if (result.length > 140000)
    throw new Error('Record exceeds the 140,000-character limit. Save concise evidence records, not full documents or participant data.'); return result; }
function parse(s: unknown) { try {
    return JSON.parse(String(s));
}
catch {
    throw new Error('Stored research record is unreadable; preserve it for recovery.');
} }
function grade(v: unknown, name: string): Grade { const g = obj(v, name); if (!['A', 'B', 'C', 'D', 'U'].includes(g.grade))
    throw new Error(`${name}.grade must be A, B, C, D, or U.`); return { ...g, grade: g.grade, rationale: textValue(g.rationale, `${name}.rationale`, 10000), scope: textValue(g.scope, `${name}.scope`, 4000), evidenceDepth: textValue(g.evidenceDepth, `${name}.evidenceDepth`, 2000) } as Grade; }
export function validateStudy(v: unknown): StudyRecord {
    const r = obj(v, 'record'), grades = obj(r.grades, 'grades');
    const publicationDate = textValue(r.publicationDate, 'publicationDate', 40);
    if (publicationDate !== 'unknown' && !/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(publicationDate))
        throw new Error('publicationDate must be YYYY, YYYY-MM, YYYY-MM-DD, or unknown.');
    const identifiers = r.identifiers ? obj(r.identifiers, 'identifiers') : {};
    const ids: Record<string, string> = {};
    if (identifiers.doi) {
        const doi = textValue(identifiers.doi, 'doi', 300).replace(/^https?:\/\/(?:dx\.)?doi.org\//i, '').toLowerCase();
        if (!/^10\.\d{4,9}\/\S+$/.test(doi))
            throw new Error('Invalid DOI.');
        ids.doi = doi;
    }
    if (identifiers.pmid) {
        const pmid = String(identifiers.pmid);
        if (!/^\d+$/.test(pmid))
            throw new Error('Invalid PMID.');
        ids.pmid = pmid;
    }
    if (identifiers.nctId) {
        const nct = textValue(identifiers.nctId, 'nctId', 11).toUpperCase();
        if (!/^NCT\d{8}$/.test(nct))
            throw new Error('Invalid NCT identifier.');
        ids.nctId = nct;
    }
    const record = { ...r, title: textValue(r.title, 'title', 1500), authors: stringList(r.authors, 'authors', true), publicationDate, purpose: textValue(r.purpose, 'purpose'), authorsClaims: stringList(r.authorsClaims, 'authorsClaims', true), keywords: stringList(r.keywords ?? [], 'keywords'), identifiers: ids, grades: { design: grade(grades.design, 'design'), results: grade(grades.results, 'results'), conclusions: grade(grades.conclusions, 'conclusions') }, rubricVersion: '1.0' } as StudyRecord;
    json(record);
    return record;
}
function normalizeTitle(title: string) { return title.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }
export function studyDedupeKey(r: StudyRecord) { if (r.identifiers?.doi)
    return 'doi:' + r.identifiers.doi; if (r.identifiers?.pmid)
    return 'pmid:' + r.identifiers.pmid; return [r.identifiers?.nctId ?? 'report', normalizeTitle(r.title), r.publicationDate].join(':'); }
async function stableId(prefix: string, value: string) { const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)); return prefix + '_' + Array.from(new Uint8Array(hash).slice(0, 16), b => b.toString(16).padStart(2, '0')).join(''); }
async function rows(db: ResearchDatabase, sql: string, ...values: unknown[]): Promise<Record<string, unknown>[]> { return ((await db.prepare(sql).bind(...values).all()).results ?? []) as Record<string, unknown>[]; }
async function one(db: ResearchDatabase, sql: string, ...values: unknown[]) { return db.prepare(sql).bind(...values).first() as Promise<Record<string, unknown> | null>; }
async function activeSession(db: ResearchDatabase, owner: string, sessionId: unknown) { checkOwner(owner); const id = idValue(sessionId, 'sessionId'); const s = await one(db, 'SELECT * FROM research_sessions WHERE owner=? AND id=?', owner, id); if (!s || s.status !== 'open')
    throw new Error('An open research session owned by this caller is required. Call begin_research and review its existing records first.'); return id; }
function studyRow(r: Record<string, unknown>) { return { id: r.id, version: r.version, createdAt: r.created_at, updatedAt: r.updated_at, record: parse(r.record_json) }; }
function sourceRow(r: Record<string, unknown>) { return { id: r.id, version: r.version, createdAt: r.created_at, updatedAt: r.updated_at, record: parse(r.record_json) }; }
export async function researchStatus(db: ResearchDatabase, owner: string) { checkOwner(owner); const counts = await one(db, 'SELECT (SELECT COUNT(*) FROM research_studies WHERE owner=?) AS studies,(SELECT COUNT(*) FROM research_sources WHERE owner=?) AS sources,(SELECT COUNT(*) FROM research_citations WHERE owner=?) AS citations,(SELECT COUNT(*) FROM research_study_versions WHERE owner=?) AS studyVersions', owner, owner, owner, owner); const sessions = await rows(db, 'SELECT id,topic,status,opened_at,closed_at,summary,unresolved_json FROM research_sessions WHERE owner=? ORDER BY opened_at DESC LIMIT 10', owner); const recentSearches = await rows(db, 'SELECT id,session_id,query,database,keywords_json,filters_json,result_count,notes,searched_at FROM research_searches WHERE owner=? ORDER BY searched_at DESC LIMIT 20', owner); const citationFrontier = await rows(db, "SELECT c.id,c.from_id,c.to_id,c.claim,c.locator,c.depth,c.status,c.created_at FROM research_citations c WHERE c.owner=? AND c.status IN ('partial','unverified') AND NOT EXISTS (SELECT 1 FROM research_citations newer WHERE newer.owner=c.owner AND newer.from_id=c.from_id AND newer.to_id=c.to_id AND newer.claim=c.claim AND newer.locator=c.locator AND newer.depth=c.depth AND newer.rowid>c.rowid) ORDER BY c.created_at DESC LIMIT 30", owner); return { counts, recentSearches: recentSearches.map(s => ({ ...s, keywords: parse(s.keywords_json), filters: parse(s.filters_json), keywords_json: undefined, filters_json: undefined })), citationFrontier, sessions: sessions.map(s => ({ ...s, unresolved: parse(s.unresolved_json), unresolved_json: undefined })), rubricVersion: '1.0', scope: 'Persistent records belong to the authenticated Site user. Research updates occur only when the plugin is invoked and these tools execute; no background or universal-chat activation is implied.' }; }
export async function searchStudies(db: ResearchDatabase, owner: string, input: {
    query?: string;
    limit?: number;
    offset?: number;
} = {}) { checkOwner(owner); const limit = integer(input.limit, 'limit', 1, 50, 20), offset = integer(input.offset, 'offset', 0, 100000, 0); const query = input.query === undefined ? '' : textValue(input.query, 'query', 500).toLowerCase(); const escaped = query.replace(/[\\%_]/g, '\\$&'); const found = await rows(db, "SELECT * FROM research_studies WHERE owner=? AND search_text LIKE ? ESCAPE '\\' ORDER BY updated_at DESC,id LIMIT ? OFFSET ?", owner, '%' + escaped + '%', limit + 1, offset); return { studies: found.slice(0, limit).map(r => { const data = studyRow(r); const rec = data.record as StudyRecord; return { id: data.id, version: data.version, updatedAt: data.updatedAt, title: rec.title, publicationDate: rec.publicationDate, authors: rec.authors.slice(0, 20), keywords: rec.keywords, grades: Object.fromEntries(Object.entries(rec.grades).map(([key, g]) => [key, { grade: g.grade, rationale: g.rationale.slice(0, 1000), scope: g.scope.slice(0, 500), evidenceDepth: g.evidenceDepth.slice(0, 500) }])) }; }), nextOffset: found.length > limit ? offset + limit : null, query }; }
export const listStudies = searchStudies;
export async function getStudy(db: ResearchDatabase, owner: string, input: {
    id: string;
    version?: number;
}) { checkOwner(owner); const id = idValue(input.id); const row = await one(db, 'SELECT * FROM research_studies WHERE owner=? AND id=?', owner, id); if (!row)
    throw new Error('Study not found in this caller’s database.'); const versions = await rows(db, 'SELECT version,session_id,saved_at FROM research_study_versions WHERE owner=? AND study_id=? ORDER BY version DESC', owner, id); const citations = await rows(db, 'SELECT id,from_id,to_id,claim,locator,depth,status,created_at FROM research_citations WHERE owner=? AND (from_id=? OR to_id=?) ORDER BY depth,created_at LIMIT 51', owner, id, id); let displayed = studyRow(row); if (input.version !== undefined) {
    const requested = integer(input.version, 'version', 1, 1000000);
    const old = await one(db, 'SELECT record_json,version,saved_at FROM research_study_versions WHERE owner=? AND study_id=? AND version=?', owner, id, requested);
    if (!old)
        throw new Error('Requested study version not found.');
    displayed = { ...displayed, version: old.version, updatedAt: old.saved_at, record: parse(old.record_json) };
} return { ...displayed, currentVersion: row.version, historical: input.version !== undefined && input.version !== row.version, versions, citations: citations.slice(0, 50), citationsTruncated: citations.length > 50 }; }
export async function getSource(db: ResearchDatabase, owner: string, input: {
    id: string;
}) { checkOwner(owner); const id = idValue(input.id); const row = await one(db, 'SELECT * FROM research_sources WHERE owner=? AND id=?', owner, id); if (!row)
    throw new Error('Source not found in this caller’s database.'); const citations = await listCitations(db, owner, { nodeId: id, limit: 50 }); const versions = await rows(db, 'SELECT version,session_id,saved_at FROM research_source_versions WHERE owner=? AND source_id=? ORDER BY version DESC', owner, id); return { ...sourceRow(row), versions, ...citations }; }
export async function searchSources(db: ResearchDatabase, owner: string, input: {
    query?: string;
    limit?: number;
    offset?: number;
} = {}) { checkOwner(owner); const limit = integer(input.limit, 'limit', 1, 50, 20), offset = integer(input.offset, 'offset', 0, 1000000, 0), query = input.query === undefined ? '' : textValue(input.query, 'query', 500).toLowerCase(), pattern = '%' + query.replace(/[\\%_]/g, '\\$&') + '%'; const found = await rows(db, "SELECT id,title,url,version,updated_at FROM research_sources WHERE owner=? AND (lower(title) LIKE ? ESCAPE '\\' OR lower(url) LIKE ? ESCAPE '\\') ORDER BY updated_at DESC,id LIMIT ? OFFSET ?", owner, pattern, pattern, limit + 1, offset); return { sources: found.slice(0, limit), nextOffset: found.length > limit ? offset + limit : null, query }; }
export async function beginResearch(db: ResearchDatabase, owner: string, input: {
    topic: string;
    keywords?: string[];
}) { checkOwner(owner); const topic = textValue(input.topic, 'topic', 2000), keywords = stringList(input.keywords ?? [], 'keywords'), id = crypto.randomUUID(), now = dateNow(); const prior = await researchStatus(db, owner); await db.prepare('INSERT INTO research_sessions (owner,id,topic,keywords_json,status,opened_at,unresolved_json) VALUES (?,?,?,?,?,?,?)').bind(owner, id, topic, json(keywords), 'open', now, '[]').run(); const matches = await searchStudies(db, owner, { query: keywords[0] ?? undefined, limit: 20 }); return { sessionId: id, openedAt: now, priorDatabase: prior, existingStudies: matches, requiredReview: 'Review relevant existing entries, prior unresolved issues, citation links, source dates, and grades before starting new research. Save changes and call end_research before concluding.' }; }
async function findDuplicateReport(db: ResearchDatabase, owner: string, record: StudyRecord) {
    const doi = record.identifiers?.doi ?? null, pmid = record.identifiers?.pmid ?? null;
    const fallback = [record.identifiers?.nctId ?? 'report', normalizeTitle(record.title), record.publicationDate].join(':');
    const candidates = await rows(db, "SELECT * FROM research_studies WHERE owner=? AND (dedupe_key=? OR dedupe_key=? OR (? IS NOT NULL AND json_extract(record_json,'$.identifiers.doi')=?) OR (? IS NOT NULL AND json_extract(record_json,'$.identifiers.pmid')=?)) LIMIT 3", owner, studyDedupeKey(record), fallback, doi, doi, pmid, pmid);
    if (candidates.length > 1) throw new Error('Identifiers match more than one stored report. Review and reconcile the records; no automatic merge was performed.');
    return candidates[0] ?? null;
}
export async function saveStudy(db: ResearchDatabase, owner: string, input: {
    sessionId: string;
    id?: string;
    expectedVersion?: number;
    record: StudyRecord;
}) {
    const sessionId = await activeSession(db, owner, input.sessionId), record = validateStudy(input.record), dedupe = studyDedupeKey(record), recordJson = json(record);
    const duplicate = await findDuplicateReport(db, owner, record);
    let id = input.id ? idValue(input.id) : duplicate ? String(duplicate.id) : await stableId('study', dedupe);
    if (duplicate && duplicate.id !== id)
        throw new Error(`This report already exists as ${duplicate.id}; read it and use its id and version.`);
    const existing = await one(db, 'SELECT * FROM research_studies WHERE owner=? AND id=?', owner, id);
    const now = dateNow(), searchText = [record.title, ...record.authors, ...record.keywords, record.purpose, ...record.authorsClaims, ...Object.values(record.identifiers ?? {})].join(' ').toLowerCase();
    if (existing) {
        const expected = integer(input.expectedVersion, 'expectedVersion for update', 1, 1000000);
        if (Number(existing.version) !== expected)
            throw new Error('Version conflict: reload the current study and reconcile before saving.');
        const next = expected + 1;
        const sqlActive = 'EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')';
        const statements = [db.prepare(`INSERT INTO research_study_versions (owner,study_id,version,record_json,session_id,saved_at) SELECT owner,id,?,?,?,? FROM research_studies WHERE owner=? AND id=? AND version=? AND ${sqlActive}`).bind(next, recordJson, sessionId, now, owner, id, expected, owner, sessionId), db.prepare(`UPDATE research_studies SET dedupe_key=?,title=?,publication_date=?,search_text=?,record_json=?,version=?,updated_at=? WHERE owner=? AND id=? AND version=? AND ${sqlActive}`).bind(dedupe, record.title, record.publicationDate, searchText, recordJson, next, now, owner, id, expected, owner, sessionId), db.prepare('INSERT INTO research_session_studies (owner,session_id,study_id,saved_at) SELECT owner,?,id,? FROM research_studies WHERE owner=? AND id=? AND version=? AND record_json=? ON CONFLICT(owner,session_id,study_id) DO UPDATE SET saved_at=excluded.saved_at').bind(sessionId, now, owner, id, next, recordJson)];
        const result = await db.batch(statements);
        if (result[1].meta?.changes !== 1)
            throw new Error('Version or session conflict: no study update was saved. Reload before retrying.');
        return { id, version: next, savedAt: now, created: false };
    }
    if (input.expectedVersion !== undefined && input.expectedVersion !== 0)
        throw new Error('New studies require omitted expectedVersion or zero.');
    const result = await db.batch([db.prepare('INSERT INTO research_studies (owner,id,dedupe_key,title,publication_date,search_text,record_json,version,created_at,updated_at) SELECT ?,?,?,?,?,?,?,1,?,? WHERE EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')').bind(owner, id, dedupe, record.title, record.publicationDate, searchText, recordJson, now, now, owner, sessionId), db.prepare('INSERT INTO research_study_versions (owner,study_id,version,record_json,session_id,saved_at) SELECT owner,id,version,record_json,?,? FROM research_studies WHERE owner=? AND id=? AND version=1 AND record_json=?').bind(sessionId, now, owner, id, recordJson), db.prepare('INSERT INTO research_session_studies (owner,session_id,study_id,saved_at) SELECT owner,?,id,? FROM research_studies WHERE owner=? AND id=? AND version=1 AND record_json=?').bind(sessionId, now, owner, id, recordJson)]);
    if (result[0].meta?.changes !== 1)
        throw new Error('Session closed before this study could be saved.');
    return { id, version: 1, savedAt: now, created: true };
}
export async function saveSource(db: ResearchDatabase, owner: string, input: {
    sessionId: string;
    id?: string;
    expectedVersion?: number;
    record: SourceRecord;
}) {
    const sessionId = await activeSession(db, owner, input.sessionId), r = obj(input.record, 'record');
    const title = textValue(r.title, 'title', 1500), url = textValue(r.url, 'url', 4000);
    let parsedUrl: URL;
    try {
        parsedUrl = new URL(url);
    }
    catch {
        throw new Error('Source URL must be absolute HTTPS.');
    }
    if (parsedUrl.protocol !== 'https:' || parsedUrl.username || parsedUrl.password)
        throw new Error('Source URL must be public HTTPS without embedded credentials.');
    const record = { ...r, title, url, evidenceDepth: textValue(r.evidenceDepth, 'evidenceDepth', 2000) };
    const recordJson = json(record), id = input.id ? idValue(input.id) : await stableId('source', url), now = dateNow(), existing = await one(db, 'SELECT * FROM research_sources WHERE owner=? AND id=?', owner, id);
    if (existing) {
        const expected = integer(input.expectedVersion, 'expectedVersion for update', 1, 1000000);
        if (Number(existing.version) !== expected)
            throw new Error('Version conflict: reload the source before saving.');
        const next = expected + 1;
        const results = await db.batch([db.prepare('INSERT INTO research_source_versions (owner,source_id,version,record_json,session_id,saved_at) SELECT owner,id,?,?,?,? FROM research_sources WHERE owner=? AND id=? AND version=? AND EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')').bind(next, recordJson, sessionId, now, owner, id, expected, owner, sessionId), db.prepare('UPDATE research_sources SET url=?,title=?,record_json=?,version=?,updated_at=? WHERE owner=? AND id=? AND version=? AND EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')').bind(url, title, recordJson, next, now, owner, id, expected, owner, sessionId)]);
        if (results[1].meta?.changes !== 1)
            throw new Error('Version or session conflict: no source update saved.');
        return { id, version: next, created: false };
    }
    if (input.expectedVersion !== undefined && input.expectedVersion !== 0)
        throw new Error('New sources require omitted expectedVersion or zero.');
    const results = await db.batch([db.prepare('INSERT INTO research_sources (owner,id,url,title,record_json,version,created_at,updated_at) SELECT ?,?,?,?,?,1,?,? WHERE EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')').bind(owner, id, url, title, recordJson, now, now, owner, sessionId), db.prepare('INSERT INTO research_source_versions (owner,source_id,version,record_json,session_id,saved_at) SELECT owner,id,version,record_json,?,? FROM research_sources WHERE owner=? AND id=? AND version=1 AND record_json=?').bind(sessionId, now, owner, id, recordJson)]);
    if (results[0].meta?.changes !== 1)
        throw new Error('Session closed before saving source.');
    return { id, version: 1, created: true };
}
export async function saveCitation(db: ResearchDatabase, owner: string, input: {
    sessionId: string;
    fromId: string;
    toId: string;
    claim: string;
    locator: string;
    depth: number;
    status: string;
}) { const sessionId = await activeSession(db, owner, input.sessionId), fromId = idValue(input.fromId, 'fromId'), toId = idValue(input.toId, 'toId'), claim = textValue(input.claim, 'claim'), locator = textValue(input.locator, 'locator', 4000), depth = integer(input.depth, 'depth', 1, 20), status = textValue(input.status, 'status', 40); if (!['verified', 'partial', 'unverified', 'contradicted', 'not_supporting'].includes(status))
    throw new Error('Citation status must be verified, partial, unverified, contradicted, or not_supporting.'); if (fromId === toId)
    throw new Error('Self-citation edge must connect distinct source/report nodes.'); for (const node of [fromId, toId]) {
    const found = await one(db, 'SELECT id FROM research_studies WHERE owner=? AND id=? UNION ALL SELECT id FROM research_sources WHERE owner=? AND id=? LIMIT 1', owner, node, owner, node);
    if (!found)
        throw new Error(`Citation node ${node} does not exist in this caller’s studies or sources. Save it first.`);
} const last=await one(db,'SELECT id,status FROM research_citations WHERE owner=? AND from_id=? AND to_id=? AND claim=? AND locator=? AND depth=? ORDER BY rowid DESC LIMIT 1',owner,fromId,toId,claim,locator,depth);if(last?.status===status)return {id:String(last.id),created:false,status,note:'Existing latest citation observation has the same evidence status.'};const id='cite_'+crypto.randomUUID(); const result = await db.prepare('INSERT OR IGNORE INTO research_citations (owner,id,session_id,from_id,to_id,claim,locator,depth,status,created_at) SELECT ?,?,?,?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')').bind(owner, id, sessionId, fromId, toId, claim, locator, depth, status, dateNow(), owner, sessionId).run(); if (result.meta?.changes !== 1 && !await one(db, 'SELECT id FROM research_citations WHERE owner=? AND id=?', owner, id))
    throw new Error('Session closed before citation could be saved.'); return { id, created: result.meta?.changes === 1, status, note: 'Edges preserve the reported evidence status. A verified citation link alone does not establish that the cited claim is true.' }; }
export async function listCitations(db: ResearchDatabase, owner: string, input: {
    nodeId?: string;
    status?: string;
    limit?: number;
    offset?: number;
} = {}) { checkOwner(owner); const limit = integer(input.limit, 'limit', 1, 50, 20), offset = integer(input.offset, 'offset', 0, 1000000, 0), nodeId = input.nodeId ? idValue(input.nodeId, 'nodeId') : null, status = input.status ? textValue(input.status, 'status', 40) : null; const found = await rows(db, 'SELECT id,from_id,to_id,claim,locator,depth,status,created_at FROM research_citations WHERE owner=? AND (? IS NULL OR from_id=? OR to_id=?) AND (? IS NULL OR status=?) ORDER BY depth,created_at,id LIMIT ? OFFSET ?', owner, nodeId, nodeId, nodeId, status, status, limit + 1, offset); return { citations: found.slice(0, limit), nextOffset: found.length > limit ? offset + limit : null }; }
export async function recordSearch(db: ResearchDatabase, owner: string, input: {
    sessionId: string;
    query: string;
    database: string;
    keywords?: string[];
    filters?: Record<string, unknown>;
    resultCount?: number;
    notes?: string;
}) { const sessionId = await activeSession(db, owner, input.sessionId), query = textValue(input.query, 'query', 5000), database = textValue(input.database, 'database', 500), keywords = stringList(input.keywords ?? [], 'keywords'), filters = input.filters ? obj(input.filters, 'filters') : {}, resultCount = input.resultCount === undefined ? null : integer(input.resultCount, 'resultCount', 0, 1000000000), notes = input.notes === undefined ? null : textValue(input.notes, 'notes', 10000), id = crypto.randomUUID(), searchedAt = dateNow(); const result = await db.prepare('INSERT INTO research_searches (owner,id,session_id,query,database,keywords_json,filters_json,result_count,notes,searched_at) SELECT ?,?,?,?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM research_sessions WHERE owner=? AND id=? AND status=\'open\')').bind(owner, id, sessionId, query, database, json(keywords), json(filters), resultCount, notes, searchedAt, owner, sessionId).run(); if (result.meta?.changes !== 1)
    throw new Error('Session closed before search record could be saved.'); return { id, searchedAt, saved: true }; }
export async function endResearch(db: ResearchDatabase, owner: string, input: {
    sessionId: string;
    summary: string;
    unresolved?: string[];
}) { const sessionId = await activeSession(db, owner, input.sessionId), summary = textValue(input.summary, 'summary', 20000), unresolved = stringList(input.unresolved ?? [], 'unresolved'), now = dateNow(); const result = await db.prepare('UPDATE research_sessions SET status=\'closed\',closed_at=?,summary=?,unresolved_json=? WHERE owner=? AND id=? AND status=\'open\'').bind(now, summary, json(unresolved), owner, sessionId).run(); if (result.meta?.changes !== 1)
    throw new Error('Session was already closed; review its saved summary.'); const changed = await rows(db, 'SELECT s.id,s.title,s.version FROM research_studies s JOIN research_session_studies ss ON s.owner=ss.owner AND s.id=ss.study_id WHERE ss.owner=? AND ss.session_id=? ORDER BY s.title', owner, sessionId); const dbStatus = await researchStatus(db, owner); return { sessionId, closedAt: now, summary, unresolved, studiesSaved: changed, finalDatabaseReview: dbStatus, completionNote: 'The session record and listed updates are durably saved. Review these returned records and disclose unresolved evidence before concluding. This does not mean every planned analysis or source was completed.' }; }
export async function exportResearch(db: ResearchDatabase, owner: string, input: {
    table?: string;
    offset?: number;
    limit?: number;
} = {}) { checkOwner(owner); const tables = ['research_studies', 'research_study_versions', 'research_sources', 'research_source_versions', 'research_citations', 'research_sessions', 'research_session_studies', 'research_searches']; if (!input.table)
    return { exportedAt: dateNow(), schemaVersion: '1.0', tables, instructions: 'Export each listed table using table, offset=0, limit=10; follow nextOffset until null. This manifest is not a full backup.' }; if (!tables.includes(input.table))
    throw new Error('Unknown research export table.'); const offset = integer(input.offset, 'offset', 0, 10000000, 0), limit = integer(input.limit, 'limit', 1, 10, 10); const data = await rows(db, `SELECT * FROM ${input.table} WHERE owner=? ORDER BY rowid LIMIT ? OFFSET ?`, owner, limit + 1, offset); return { exportedAt: dateNow(), schemaVersion: '1.0', table: input.table, offset, nextOffset: data.length > limit ? offset + limit : null, rows: data.slice(0, limit).map(({ owner: _, ...row }) => row), notice: 'One private research-ledger export page; source rights and evidence limits remain applicable.' }; }
export async function importBenchmarks(db: ResearchDatabase, owner: string, input: {
    sessionId: string;
}) {
    const sessionId = await activeSession(db, owner, input.sessionId);
    const data = benchmarkData as unknown as {
        studies: any[];
        sources: any[];
        citationEdges: any[];
    };
    const results: {
        kind: string;
        id: string;
        status: string;
        message?: string;
    }[] = [];
    const mapping = new Map<string, string>();
    for (const source of data.sources ?? []) {
        const rec = source.record ?? source;
        const id = source.id ?? await stableId('source', rec.url);
        const existing = await one(db, 'SELECT id FROM research_sources WHERE owner=? AND id=?', owner, id);
        if (existing) {
            mapping.set(id, id);
            results.push({ kind: 'source', id, status: 'retained_existing' });
            continue;
        }
        try {
            const saved = await saveSource(db, owner, { sessionId, id, record: { ...rec, evidenceDepth: rec.evidenceDepth ?? rec.inspected_depth ?? rec.depth ?? 'Source metadata; review exact record for inspection limits' } });
            mapping.set(id, saved.id);
            results.push({ kind: 'source', id: saved.id, status: 'created' });
        }
        catch (e) {
            results.push({ kind: 'source', id, status: 'error', message: String(e) });
        }
    }
    for (const study of data.studies ?? []) {
        const rec = study.record ?? study;
        const suppliedId = study.id;
        try {
            const validated = validateStudy(rec), existing = await findDuplicateReport(db, owner, validated);
            if (existing) {
                if (suppliedId)
                    mapping.set(suppliedId, String(existing.id));
                results.push({ kind: 'study', id: String(existing.id), status: 'retained_existing' });
                continue;
            }
            const saved = await saveStudy(db, owner, { sessionId, id: suppliedId, record: validated });
            if (suppliedId)
                mapping.set(suppliedId, saved.id);
            results.push({ kind: 'study', id: saved.id, status: 'created' });
        }
        catch (e) {
            results.push({ kind: 'study', id: suppliedId ?? 'unknown', status: 'error', message: String(e) });
        }
    }
    for (const edge of data.citationEdges ?? []) {
        try {
            const saved = await saveCitation(db, owner, { ...edge, sessionId, fromId: mapping.get(edge.fromId) ?? edge.fromId, toId: mapping.get(edge.toId) ?? edge.toId });
            results.push({ kind: 'citation', id: saved.id, status: saved.created ? 'created' : 'retained_existing' });
        }
        catch (e) {
            results.push({ kind: 'citation', id: edge.id ?? 'unknown', status: 'error', message: String(e) });
        }
    }
    return { results, complete: results.every(r => r.status !== 'error'), note: 'Curated benchmarks are illustrative method exemplars, not a complete ranking of all trials. Existing user-reviewed records are preserved rather than overwritten by seed data.' };
}
