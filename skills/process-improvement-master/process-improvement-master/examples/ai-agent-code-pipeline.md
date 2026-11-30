# Worked example: AI-agent code pipeline

A fictional team that uses coding agents to open pull requests. Numbers are invented.

## 1. Problem

"Over 4 weeks, 47% of agent-opened pull requests needed human rework before merge, and
the median time from task to merge was 7 days against a target of 2. Reviewers need
changes that pass checks and match the task on first review."

## 2. Route

Both flow (a queue at review) and quality (rework). Load `software-and-ai-agents.md`.
Stabilize quality first: rework loops make every lead time lie.

## 3. Current state

| Step | First-pass yield | How measured |
|---|---|---|
| Task written clearly enough to act on | 92% | Agent did not need clarification |
| Agent plan matches the task | 85% | Reviewer tag |
| Code passes CI first time | 90% | CI |
| Change stays in scope | 95% | Reviewer tag |
| Passes human review first time | 80% | No changes requested |

`pi_calc.py rty --yields 0.92,0.85,0.90,0.95,0.80` → **53%**. That agrees with 47% rework.

Flow: 42 open pull requests, 6 merged a day. `pi_calc.py flow --wip 42 --throughput 6`
→ **7 days**. Review is the constraint.

Gauge check first: 2 reviewers tagged the same 50 pull requests. They agreed on 43
(86%). Below the 90% line, so the tag definitions were tightened and the check rerun: 46 of 50.

## 4. Diagnosis

Stratified the 141 reworked pull requests by reason:

| Reason | Share |
|---|---|
| Plan misread the task; no acceptance test given | 41% |
| Review found missing tests | 28% |
| CI failed on lint or types | 14% |
| Out of scope edits | 9% |
| Other | 8% |

Tasks that included an explicit acceptance test had 12% rework; tasks without had 61%.
Verified by a 1-week trial: adding acceptance tests to 30 tasks gave 4 reworks (13%).

Root cause: the task template does not require a definition of done, so the agent
guesses and the reviewer finds the gap 5 steps later. Not "the model makes mistakes".

## 5. Recommendation

1. **Mistake-proof the input**: the task form requires an acceptance test and a scope
   line. A preflight step halts the agent if either is missing.
2. **Jidoka between steps**: the agent must run lint, types, and tests, and may open a
   pull request only when all pass.
3. **Standard work**: the agent's instructions require a test for each behavior change.
4. **WIP limit**: at most 12 agent pull requests open. New tasks wait when the limit is hit.
5. **Protect the constraint**: reviewers get a 1-screen summary: task, acceptance test, evidence.

Expected yields: plan 96%, review 93%. `pi_calc.py rty --yields 0.92,0.96,0.90,0.95,0.93`
→ **70%**. With WIP at 12 and 6 merges a day, lead time is 2 days.

Rejected option: "add a second review pass". That is more inspection at the constraint.

## 6. Test

Change the task form first, alone, for 2 weeks. Prediction: plan yield at or above 94%.
To detect a rework rate near 25% within ±5 points:
`pi_calc.py sample-proportion --margin 0.05 --p 0.25` → 289 pull requests. At 30 a
week that is too slow, so the pilot reports a confidence interval and continues.

Then add the WIP limit. One change at a time.

## 7. Control

| Controlled item | Check | Frequency | Reaction |
|---|---|---|---|
| Tasks missing an acceptance test | Preflight halt | Every task | Task returns to author |
| Rework rate | p chart | Weekly | On a signal: stratify that week's reasons |
| Open agent pull requests | Limit 12 | Live board | Stop starting; help review |
| Cost per merged pull request | XmR | Weekly | On a signal: check retries and context size |
| Model or prompt version change | Fixed regression set must pass | Every change | Roll back |

Owner: engineering lead. Every escaped failure is added to the regression set.
