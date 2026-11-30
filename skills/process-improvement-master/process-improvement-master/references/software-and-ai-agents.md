# Software and AI-agent workflows

Software delivery and agent pipelines are processes. They have flow, queues, defects,
variation, and constraints. The same laws apply.

## Contents

1. The mapping
2. Flow metrics
3. WIP limits and batch size
4. Delivery measures (DORA)
5. Reliability: SLOs and error budgets
6. Quality at the source
7. Value stream mapping a delivery pipeline
8. AI-agent pipelines as processes
9. Evals as the measurement system
10. Root cause for agent failures
11. Control plans for prompts, models, and agents
12. Incident reviews
13. Traps

## 1. The mapping

| Factory idea | Software | AI-agent workflow |
|---|---|---|
| Inventory | Open branches, unmerged PRs, backlog | Queued tasks, unreviewed outputs, long context |
| Batch size | PR size, release size | Task size given to the agent |
| Changeover | Context switch, environment setup | Loading context, tool setup |
| Defect | Bug, failed deploy | Wrong, unsupported, or off-format output |
| Rework | Fix-up commits, reopened tickets | Re-prompting, retries, human correction |
| Inspection | Code review, QA | Human review, grader, verifier agent |
| Poka-yoke | Types, linters, schema checks | Structured output, tool allow-lists, guardrails |
| Andon | Red build blocks merge | Agent halts and escalates |
| Standard work | Runbook, template, definition of done | Skill, system prompt, checklist |
| Gauge | Test suite | Eval set and grader |
| Takt | Demand: requests per week | Tasks per hour to be served |
| Constraint | Often review or release | Often human review or a rate limit |

## 2. Flow metrics

| Metric | Definition | Use |
|---|---|---|
| Lead time | Request to delivered | What the requester feels |
| Cycle time | Work started to delivered | What the team controls |
| Throughput | Items finished per period | Capacity |
| WIP | Items started, not finished | Leading sign of lead time |
| Work item age | Time since each open item started | Find stuck work today |
| Flow efficiency | Active time ÷ cycle time | Often 15% or less |

Little's law ties them: average cycle time = average WIP ÷ average throughput.

Report cycle time as percentiles (50th, 85th, 95th), not a mean; the data is skewed.
Plot a cycle-time scatter and a cumulative flow diagram. A widening band on the diagram
is growing WIP. Forecast from throughput history with Monte Carlo, not from estimates.

## 3. WIP limits and batch size

- Set a WIP limit per stage. Start near the number of people, then lower it until it
  hurts, and fix what hurts.
- When a stage is full, the upstream person helps downstream instead of starting more.
- Small batches flow faster, fail smaller, and are easier to review. Review quality
  drops sharply on large changes.
- Finish before starting. Each context switch costs focus time.
- Sort by cost of delay ÷ duration when value differs between items.

## 4. Delivery measures (DORA)

| Measure | Type |
|---|---|
| Deployment frequency | Throughput |
| Lead time for changes (commit to production) | Throughput |
| Change failure rate | Stability |
| Time to restore service | Stability |

Speed and stability rise together in strong teams, because both come from small
batches and fast feedback. Track all 4 as XmR charts and react to signals, not to
week-to-week noise. Do not use them to compare teams or rank people.

## 5. Reliability: SLOs and error budgets

- **SLI**: a measured indicator (share of requests under 300 ms).
- **SLO**: the target for it (99.9% over 30 days).
- **Error budget**: 1 − SLO. At 99.9%, about 43 minutes a month.

The budget is a control limit with a reaction plan. Budget left: ship. Budget spent:
stop feature work and fix reliability. This is jidoka for a service. Set the SLO from
what users need (the CTQ), not from what the system happens to do.

## 6. Quality at the source

Each stage that lets a defect pass multiplies the cost of finding it. Order checks from
cheapest and earliest: editor and types, linter, unit tests, integration tests, review,
staged rollout, monitoring.

- A red main branch stops the line. Fixing it outranks new work.
- A flaky test is a broken gauge. Quarantine and fix it; do not learn to ignore it.
- Review is inspection. It catches some defects and misses many. Prevent with design,
  types, and tests, then review for what machines cannot judge.
- Measure escaped defects by the stage that should have caught them.

## 7. Value stream mapping a delivery pipeline

Follow 1 real change from idea to production. At each stage record: active time, wait
time, the share that passes without coming back (percent complete and accurate), and
the batch size.

Typical stages: request → refinement → ready → in progress → review → test → release → live.

Typical findings: waits for review and for release dominate; most rework traces to
unclear requirements at the start; a release train batches finished work for days.

## 8. AI-agent pipelines as processes

Treat each agent step as a station with a yield, a cycle time, and a cost.

- **Rolled throughput yield.** A chain of steps multiplies. Six steps at 95% each give
  74% end to end. Long chains need very high step yields, or checks between steps.
- **Jidoka.** Validate each step's output before the next step uses it: schema,
  required fields, a cited source, a passing test. Halt on failure; do not pass it on.
- **Poka-yoke.** Constrain the output format. Limit tools to those the step needs.
  Make irreversible actions require confirmation.
- **Standard work.** Stable instructions, templates, and checklists cut variation
  between runs.
- **Small batches.** Give the agent 1 well-scoped task with a clear test of done.
  Large vague tasks produce large vague failures.
- **Constraint.** Human review is usually the bottleneck. Protect it: send only work
  that passed automated checks, in a form that is quick to judge.
- **Hidden factory.** Count silent human fixes to agent output. "Accepted and
  modified" is rework, and it is the signal for improving the prompt.
- **Wastes.** Re-prompting (rework), unread long outputs (overproduction), idle waits
  on approvals (waiting), context stuffed with unused material (inventory), redundant
  verification passes (recheck).
- **Cost.** Track cost per **accepted** output, not per call.

## 9. Evals as the measurement system

An eval is a gauge. Check it like one before trusting any number.

| Gauge property | Eval question |
|---|---|
| Accuracy | Does the grader agree with expert labels on a reference set? |
| Repeatability | Does the same grader give the same score on a rerun? |
| Reproducibility | Do 2 graders (human or model) agree? Report agreement or kappa |
| Stability | Does the score drift when nothing changed? |
| Resolution | Is the set large enough to see the difference you care about? |
| Representativeness | Do the cases match real traffic, including hard and rare ones? |

- Model outputs vary run to run. Run each case several times and report the spread.
- A 2-point gain on 50 cases is noise. Compute the sample size for the difference you
  need to detect (`pi_calc.py sample-proportion`), or report a confidence interval.
- Keep a fixed regression set. Add every escaped failure to it.
- Hold out cases that are never used for tuning, or the gauge is biased.
- Changing a prompt is a process change. Compare before and after on the same cases.
- Testing prompt variants is a designed experiment: randomize, replicate, and change
  factors by plan.

## 10. Root cause for agent failures

Collect failures, then stratify before theorizing: by task type, input length, tool
used, step in the chain, model version, time.

Common cause classes:

| Class | Example | Fix at source |
|---|---|---|
| Missing input | The needed file was never provided | Preflight check that halts |
| Ambiguous instruction | 2 readings, the agent picked one | Rewrite; add an example and a definition of done |
| Wrong tool or misuse | Called search when it should read the file | Narrow the tool list; describe when to use each |
| Unsupported claim | States a fact with no source | Require citation; verify step |
| Format error | Invalid JSON | Structured output; schema validation |
| Context loss | Forgot an early constraint | Shorter chain; restate constraints; checkpoints |
| Over-reach | Changed things outside scope | Explicit scope; confirm before irreversible acts |
| Gauge error | The output was right; the grader was wrong | Fix the eval |

Ask why the process allowed the failure. "The model made a mistake" is the equivalent
of "human error" and is not a root cause. Fix the instruction, the input, the check,
or the tool. Adding "be careful" to a prompt is the weakest fix, like a warning sign.

## 11. Control plans for prompts, models, and agents

| Control | What it holds |
|---|---|
| Version everything | Prompt, model version, tools, eval set, grader |
| Regression gate | No change ships unless the fixed eval set passes |
| Production sample | Review a random sample on a schedule; chart the defect rate (p chart) |
| Drift watch | XmR on key rates: acceptance, retries, cost per accepted output, latency |
| Reaction plan | Named owner; what to do on a signal: roll back, halt, escalate |
| Change log | What changed, when, why, and the measured effect |

A vendor model update is a special cause waiting to happen. Rerun the regression set
on every model change.

## 12. Incident reviews

Blameless, and aimed at the system.

1. Timeline from facts: logs, traces, messages.
2. Impact in numbers.
3. What made it possible (several causes, usually) and what delayed detection.
4. What went well.
5. Actions ranked: prevent, then detect sooner, then recover faster. Each with an owner and a date.
6. Check later that the actions were done and worked.

## 13. Traps

- Measuring utilization or lines of code. Busy is not delivered.
- Story points as a productivity measure.
- Estimates treated as commitments.
- Adding people to a late project: more handoffs, more WIP.
- More review layers instead of prevention.
- Tuning a prompt against 5 hand-picked cases.
- Chaining agents without checks between them.
- Treating a single good run as proof.
