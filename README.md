# Cursor_Skills

Versioned snapshot of every skill loaded in the Cloud Agent session that reviewed them, plus a line-by-line review.

- **Snapshot:** [skills/](skills/) — 202 `SKILL.md` files across 22 packs
- **Kimi (Moonshot):** [skills/kimi/](skills/kimi/) — 8 Kimi-optimized skills; installable ZIPs at [dist/kimi/](dist/kimi/) via `scripts/package-kimi-skills.sh`
- **Claude plugin:** [dist/claude/](dist/claude/) — `trial-evidence-lab` 1.1.0, a manual-activation clinical-trial appraisal plugin with a local research ledger; installable `.plugin` at [dist/claude/trial-evidence-lab-1.1.0.plugin](dist/claude/trial-evidence-lab-1.1.0.plugin). Not counted in the skill total below.
- **AI-transfer reference:** [docs/AI-TRANSFER-SKILLS.md](docs/AI-TRANSFER-SKILLS.md) — 45 loadable cross-domain techniques (catalog #1–50) plus a 100-plugin runtime at `scripts/ai_plugin_bundle.py` (Cursor Cloud, Vercel, Hugging Face, LangChain, Adobe, Supabase, Cursor Team Kit, Playwright, Cursor SDK, Pydantic AI, Prompt Optimizer, **Coding**, **Academic**, **Microsoft 365**, **Plaud**, **Projects**, plus four first-party skills authored here). Provenance in [skills/SOURCE.md](skills/SOURCE.md).
- **Frontend master guide (start here):** [docs/FRONTEND-MASTER-GUIDE.md](docs/FRONTEND-MASTER-GUIDE.md) — one consolidated, refreshed guide: why LLM UIs converge, accessibility law and engineering, cognitive load, performance, visual design, prompting, tools, audit checklist and prompts, source log. The two folders below are its deep dives.
- **Frontend design with LLMs:** [docs/frontend-design/](docs/frontend-design/README.md) — research on why LLM UIs look identical, a UI/UX/frontend education guide, a prompt and design-brief kit, and free tools/Hugging Face models.
- **Frontend knowledge base:** [docs/frontend-knowledge-base/](docs/frontend-knowledge-base/README.md) — US accessibility law and WCAG 2.2 engineering, cognitive load, eye-tracking and attention research, performance and perceived speed, input/reading/forms, annotated free research library, and an audit checklist and prompt.
- **Coding pack gap analysis:** [docs/CODING-PACK-GAP-ANALYSIS.md](docs/CODING-PACK-GAP-ANALYSIS.md)
- **Review:** [REVIEW.md](REVIEW.md) — findings after reading each skill file (original pass). A follow-up independent re-verification against all 63 original skills — confirming most findings, correcting some, and surfacing additional security issues and a router-config drift bug — is summarized in the PR that added Supabase/Cursor Team Kit and applied fixes for both passes. [REVIEW-2.md](REVIEW-2.md) is the 2026-08-27 second full pass: it re-verifies the mechanical claims, reviews every pack added since (coding, academic, craft, microsoft365, plaud, ai-transfer, projects, langchain, playwright, singles, hf-cloud-*), and flags the always-on `AGENTS.md` context leak.

**Loaded in this repo.** `.cursor/skills/` has one symlink per skill so Cursor / Cloud Agents pick up the snapshot. Plugin wrappers live under `plugins/`. To refresh this machine (project skills, `~/.cursor/skills/`, and `~/.cursor/plugins/local/`):

```bash
./scripts/load-all.sh
```

**Activation:** only [`proactive-agency`](skills/first-party/proactive-agency/SKILL.md) is always on (`metadata.sessionStart: true`). Every other skill has `disable-model-invocation: true` — mention it by name or attach it. Full inventory: [docs/SKILL-PLUGIN-CATALOG.md](docs/SKILL-PLUGIN-CATALOG.md).

## Packs

| Pack | Skills | What it covers |
|---|---|---|
| [Vercel](skills/vercel/) | 33 | Next.js, deployments, AI SDK/Gateway, auth, storage, sandbox, workflow |
| [Hugging Face](skills/huggingface/) | 26 | Model/dataset Hub, Spaces, training (LLM/vision/sentence-transformers), Gradio, SageMaker |
| [LangChain](skills/langchain/) | 12 | LangChain/LangGraph agents, RAG, persistence, human-in-the-loop, LangSmith online evals, Deep Agents |
| [Adobe App Builder](skills/adobe/) | 10 | Runtime actions, CI/CD, project scaffolding, UI, E2E testing, Workfront |
| [Cursor Team Kit](skills/cursor-team-kit/) | 8 | GitHub PR/branch workflow: new-branch-and-pr, PR review, CI fixes, merge conflicts |
| [Cursor Cloud Agent](skills/cursor-cloud/) | 5 | Cloud Agent environment setup, canvas artifacts, event subscriptions |
| [First-party](skills/first-party/) | 4 | `proactive-agency` — always-on execution posture; `skill-library-audit` — audits this library's own routing metadata, ships a runnable analyzer; `smolagents` — Hugging Face's agent framework; `v0` — Vercel's v0 Platform/Model API |
| [Playwright](skills/playwright/) | 3 | General (non-Adobe) browser automation, component testing, trace inspection |
| [Supabase](skills/supabase/) | 2 | Postgres best practices, general Supabase (Auth/Storage/Edge Functions/RLS) |
| [Cursor SDK](skills/cursor-sdk/) | 1 | Driving Cursor agents from code (`@cursor/sdk`) — CI, scripts, backends |
| [Prompt Optimizer](skills/prompt-optimizer/) | 1 | Authoring and optimizing prompt text itself — layering, few-shot, eval slices |
| [Pydantic AI](skills/pydantic-ai/) | 1 | Python agent framework — typed deps/outputs, tools, streaming |
| [Coding](skills/coding/) | 8 | Deliverable-first, clean minimal code, stable architecture, real-time testing, UI/UX engineering; `verified-build-loop` — sets up an enforced Claude Code build loop (spec and feature list, Stop/PreToolUse/PostToolUse hooks that block stopping until checks pass and block weakening tests, read-only reviewer subagent); ships the hook scripts and their tests |
| [Academic](skills/academic/) | 4 | College coursework router, writing, citations, study system |
| [Craft](skills/craft/) | 3 | OODA×lean loops, mise en place, operational craft router |
| [Microsoft 365](skills/microsoft365/) | 7 | Word, Excel, PowerPoint, Outlook, Teams, OneDrive — Copilot-compatible SKILL.md format |
| [Plaud](skills/plaud/) | 8 | AI voice recorder: capture, transcription, summaries, Ask Plaud, AutoFlow, lecture notes, export |
| [Kimi (Moonshot)](skills/kimi/) | 8 | Kimi API + Kimi Code CLI: fundamentals, reasoning, tool orchestration, cost/batch, files/vision, web research, agent builder, plugin authoring; ZIPs in `dist/kimi/` |
| [AI Transfer](skills/ai-transfer/) | 53 | 45 loadable techniques + 7 category routers + ecosystem primer; runtime `scripts/ai_plugin_bundle.py` |
| [Legal](skills/legal/) | 3 | `mscd-contracts` — review, redline (Word tracked changes), comment on, and draft contracts to Ken Adams's *A Manual of Style for Contract Drafting* (5th ed.) and his blog, with Blake's house style; ships a rule database, a lint script, and evals. `one-way-optimal-language` — draft, review, or rewrite one-way medical, pharmacy, and research text (policies, SOPs, ethics codes, patient handouts, labels, consent forms, notices) to MSCD-based rules with every clause in active voice; ships an active-voice checker, its test sets, and the research behind the rules. `unambiguous-language` — Blake's always-on language rules for any text: active voice, *might* for possibility, and a living, sourced list of ambiguous words to avoid (contronyms, *bi-* frequency words, MSCD strike-list phrases) with precise replacements and a seven-step check |
| [Medical ethics](skills/medical-ethics/) | 1 | `medical-ethics-research` — research manager for medical, psychiatric, therapy, and research ethics, psychedelics and the FDA pipeline, and trial statistics (absolute vs relative risk, NNT, CIs, design flaws); ships a 16-file knowledge base (incl. international access, trial design, psychedelic history and substances, patient-protection codes, ethics philosophy), a 13-subcommand stdlib statistics calculator (incl. blinding indexes, Bayesian reanalysis, E-values, retrodesign, meta-analysis), a Google Drive ledger protocol, and evals |
| [Projects](skills/projects/) | 1 | Project reference material, not capability skills — `nyx` character bible with reference sheets |
| **Total** | **202** | reconciles with `find skills -name SKILL.md \| wc -l` |

`vercel-agent` (pure product/pricing reference, no procedure) was removed from the Vercel pack. The LangChain pack is 12 of 22 upstream skills, and Cursor Team Kit 8 of 18 — see [skills/SOURCE.md](skills/SOURCE.md) for what was cut and why, and for the cross-pack trigger deconfliction applied to `vercel/ai-sdk` and `vercel/build-agents` so they stop steering off other packs' frameworks.
