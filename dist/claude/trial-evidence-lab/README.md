# Trial Evidence Lab (Claude plugin)

Version 1.1.0. Derived from Trial Evidence Lab 1.0.1 (portable plugin packaged November 15, 2026).

## What it does

The plugin adds one skill, `appraise-clinical-evidence`. When you invoke it, Claude:

- researches the primary sources for a trial (full report, protocol, registry record and change history);
- compares the baseline, placebo, sham, and active-comparator evidence and records which comparisons are available, confirmed absent, unreported, or inapplicable;
- recomputes the statistics the data support and shows what the data cannot support;
- explains each design flaw as evidence, mechanism, direction of bias, effect on the claim, and possible repair;
- audits misleading presentation and restates the claim fairly;
- grades design, published results, and conclusions separately, with reasons;
- records each studied trial, source, and citation link in a local research ledger.

It gives no treatment recommendation. Appraisal output does not replace a clinician's judgment.

## How to start it

The skill runs only on request. Use any of these:

- type `/trial-evidence-lab:appraise-clinical-evidence`;
- say "use Trial Evidence Lab";
- say "appraise this trial with Trial Evidence Lab".

The skill file also carries the setting `disable-model-invocation: true`. Claude Code honors that setting. This package does not verify that every Claude app honors it, so the skill description also says to run only on explicit request.

## What the plugin contains

| Folder or file | Contents |
| --- | --- |
| `skills/appraise-clinical-evidence/SKILL.md` | The workflow (revised for Claude). |
| `skills/appraise-clinical-evidence/references/` | Nine knowledge documents and the source register (identical to the original), plus `tool-map.md` and `review-template.md` (new). |
| `ledger/ledger.mjs` | The local research ledger and statistics calculators (hardened). |
| `ledger/source/` | The original database and statistics code, migrations, and benchmark data (identical to the original). |
| `ledger/seed/reference-library.sqlite` | Seed database: 20 reference studies, 82 sources, 9 citation links. Read-only; the plugin never writes to it. |
| `SHA256SUMS.txt` | Checksums for every file in the plugin. |

## First-time setup of the research ledger

The ledger needs Node.js. Tests ran on Node 22.23.4. The original package author reports tests on Node 24.22.1. Claude runs these steps for you when you invoke the skill:

1. `node ledger/ledger.mjs --check` confirms that the runtime works.
2. `node ledger/ledger.mjs --init /your/folder/trial-evidence-ledger.sqlite` creates your working database from the seed. Choose a folder that you back up. Do not choose a folder inside the plugin.
3. Every later command passes `--db /your/folder/trial-evidence-ledger.sqlite`, or sets the environment variable `TEL_LEDGER_DB`.
4. After a session that wrote records, `--backup` writes an integrity-checked copy and prints its checksum.

Without the ledger, the skill still works. Claude then states that the ledger is unavailable and gives a pending checkpoint in the reply instead of claiming a save.

## Limits

- The plugin does not search the literature by itself. Claude must have web search and web fetch tools for fresh research.
- The three calculators handle independent-arm aggregate data only. They do not fit survival, multilevel, Bayesian, missing-data, or meta-analytic models.
- The ledger is a single-user, unencrypted file. Filesystem access is the only access control. Store no credentials, patient records, or participant identifiers in it.
- No synchronization exists between this ledger and the original hosted ChatGPT workspace.
- The reference grades and review dates are those recorded in the original package. Packaging did not re-appraise any study. Refresh consequential sources during new research.
- The original ChatGPT App link, the OpenAI interface settings, and the 4 MB web-application source are not part of this plugin. The original transfer package keeps them.

## Changes from the original portable plugin

1. Replaced the OpenAI plugin manifest with `.claude-plugin/plugin.json`.
2. Set the skill to manual activation.
3. Added a preflight step, a tool map, and failure contingencies to `SKILL.md`.
4. Added the review template as a reference file.
5. Rewrote `ledger.mjs` to protect the seed, require an explicit working database, create backups, and report runtime problems clearly. The database logic, calculators, migrations, and benchmark data are byte-identical copies.
6. Left every scientific reference document unchanged.
