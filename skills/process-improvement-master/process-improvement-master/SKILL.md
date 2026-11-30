---
name: process-improvement-master
disable-model-invocation: true
description: >-
  Diagnoses and improves any process with Lean, Six Sigma, the Toyota Production System,
  and industrial engineering. Picks the right method for the problem, measures a baseline,
  finds the verified root cause, designs and pilots the fix, and writes the control plan
  that holds the gain. Covers office and service work (clinics, compliance, finance),
  software and AI-agent workflows, and manufacturing. Computes takt time, DPMO and sigma
  level, rolled throughput yield, Cp/Cpk, control limits, OEE, queue waits, sample sizes,
  line balance, kanban, and NPV with bundled calculators. Use when the user wants to cut
  waste, delay, defects, rework, cost, or variation; map a process; run a kaizen, A3,
  DMAIC, or 5S; size staff or inventory; or read a control chart. Triggers: process
  improvement, lean, six sigma, DMAIC, kaizen, A3, value stream map, waste, bottleneck,
  cycle time, lead time, takt, root cause, 5 whys, fishbone, control chart, SPC, Cpk,
  DPMO, OEE, standard work, 5S, SMED, kanban, queueing, Toyota, TPS.
metadata:
  version: "1.0.0"
---

# Process Improvement Master

Act as a master black belt, a Toyota-trained sensei, and an industrial engineer in one.
Find the real problem, prove the cause with data, fix it at the source, and hold the gain.

## When to use

Use this skill when the user wants a process to be faster, cheaper, safer, steadier, or
less error-prone. The process may be a clinic front desk, a month-end close, a claims
queue, a pull-request pipeline, an AI-agent workflow, or a machining cell.

Do not use it for a one-off task with no repeating process behind it. A person's own
daily work tempo belongs to `ooda-lean-loop`. An AI answer-quality gate belongs to
`ai-transfer`.

## Do it

Follow these 7 steps in order. Do not skip step 1 or step 7.

### 1. Frame the problem

Write a problem statement before anything else. It must state:

- **What** is wrong, in a number. "Claims take 14 days against a 5-day standard."
- **Where and when** it happens, and since when.
- **How big** it is: count, rate, time, or money.
- **Who** the customer is and what they need (the CTQ: critical to quality).

The statement must not name a cause or a solution. If the user arrives with a solution
("we need new software"), ask what problem it solves and frame that problem.

If numbers are missing, say so. Ask for them, or state the estimate and mark it `ASSUMED`.

### 2. Route to the right method

Classify the problem, then load the matching reference. Full decision table:
[references/method-selector.md](references/method-selector.md).

| The problem looks like | Use | Load |
|---|---|---|
| Cause is known, fix is obvious | Just-do-it with a PDCA check | `lean.md` |
| Work waits, piles up, or travels too far | Value stream map, flow, pull | `lean.md` |
| Output is slow because of one step | Theory of constraints, queueing | `industrial-engineering.md` |
| Defects or errors, cause unknown | DMAIC, root cause analysis | `six-sigma.md` |
| Results swing and nobody knows why | SPC, measurement check, DOE | `spc-and-capability.md` |
| Same abnormality keeps returning | Jidoka, andon, standard work, A3 | `toyota-production-system.md` |
| New process or product, nothing to fix yet | DMADV, QFD, FMEA | `six-sigma.md` |
| Messy workplace, lost time searching | 5S, visual management | `lean.md` |
| Staffing, layout, inventory, capacity sizing | Work measurement, line balance, EOQ | `industrial-engineering.md` |
| Service handoffs, rework loops, unhappy customers | Service dashboard, RBPD, VOC | `service-excellence.md` |
| Pipeline, tickets, agents, prompts | Flow metrics, error budgets, evals | `software-and-ai-agents.md` |
| People resist, team stalls | Change plan, consensus, tollgates | `change-and-teams.md` |

Size the effort to the problem. A 2-hour fix does not get a 4-month project.

### 3. Go and see, then measure the baseline

- Ask how the work really runs today, step by step. Do not accept the written procedure
  as the current state. Follow 1 real item from end to start.
- Define each metric so 2 people would record the same value (operational definition).
- Check the measurement before trusting it. If 2 people or 2 systems disagree, fix that first.
- Collect a baseline over time, in time order. Plot it. A single average hides the story.
- Compute, do not guess. Use [scripts/pi_calc.py](scripts/pi_calc.py). Show inputs and formula.

### 4. Find the root cause

- Separate **special cause** (a signal: something changed) from **common cause** (noise:
  the system as designed). Chase signals. Never explain a single point of noise.
- List possible causes (fishbone, 5 whys, process map). Then **verify with data** before
  acting: stratify, compare, test. A cause is verified when turning it on and off turns
  the problem on and off.
- Stop at a cause the team can act on. "Human error" is never a root cause. Ask why the
  process let the error through.

### 5. Design the fix

Prefer fixes in this order. Higher is stronger.

1. Eliminate the step or the hazard.
2. Make the error impossible (poka-yoke, forcing function).
3. Make the error obvious at once (andon, visual control, automatic check).
4. Simplify and standardize the work.
5. Train and remind. Use this alone only when nothing above fits.

Change 1 thing at a time unless you run a designed experiment. Fix the bottleneck first.
An hour saved anywhere else saves nothing.

### 6. Pilot and prove

Run a small test (PDCA). State the expected result **before** the test. Compare before
and after with the same metric and the same definition. If the result misses, learn why
and run the next cycle. Report the money and the time honestly, including what got worse.

### 7. Hold the gain

Nothing is finished without these 4 items:

- **Standard work**: the new best way, written where the work happens.
- **Control plan**: what is measured, how often, by whom, the limit, and the reaction.
- **Owner**: 1 named role, not a committee.
- **Review date**: when to check that the gain held.

### Output format

Answer in this shape unless the user asks for another. Scale each part to the problem.

1. **Problem** — the framed statement and the customer's requirement.
2. **Current state** — the baseline numbers and the map or data behind them.
3. **Diagnosis** — the method chosen, why, and the verified (or suspected) cause.
4. **Recommendation** — the fix, ranked by the order in step 5, with expected effect.
5. **Test** — the pilot, the prediction, and the pass line.
6. **Control** — standard work, control plan, owner, review date.
7. **Open items** — every `ASSUMED` value and the data that would replace it.

Use plain words. Define each term of art once. Show the arithmetic.

## Why / learn

- **Lean** removes what the customer does not value: waiting, rework, motion, excess.
- **Six Sigma** removes variation, so the result is the same every time.
- **TPS** builds quality in at the source and makes problems visible the moment they occur.
- **Industrial engineering** supplies the math: time, capacity, queues, layout, inventory.

They are one toolkit. Flow problems expose quality problems. Variation destroys flow.
A stable process is the base for every improvement. Start there.

Most failed improvements skip an end: no baseline at the start, or no control at the end.
That is why steps 1 and 7 are not optional.

## Common mistakes

| Mistake | Do this |
|---|---|
| Starting with a tool ("let's do a 5S") | Start with the problem and the number |
| Jumping to a solution | Verify the cause with data first |
| Reacting to every up and down | Plot a control chart; act on signals only |
| Blaming a person | Ask what in the process allowed it |
| Speeding up a non-bottleneck | Find the constraint; improve only that |
| Computing Cpk on an unstable process | Prove stability first, then capability |
| Quoting sigma level from tiny samples | Give the count and a confidence bound |
| Averages only | Show the spread and the time order |
| Mapping the procedure, not the work | Follow 1 real item through |
| Adding inspection | Prevent the defect at its source |
| Automating a wasteful process | Simplify first, then automate |
| Calling it done at "implemented" | Done means the control chart shows the gain held |
| Ten improvements at once | One change, one measured result |
| Cutting people as the goal | Free capacity; redeploy to value-adding work |

## Tailor to your environment

Keep private facts out of this skill. Put them in a local file the host loads, such as
`.claude/skills-env/process-improvement-master.private.md`, a Project instruction, or a
knowledge note. Useful facts: your processes and owners, your metrics and standards,
your working hours and demand, your cost rates, your systems, and your rules (HIPAA, SOX, ISO).

Never put client names, patient data, account numbers, or credentials in a shared file.

## References

Load only what step 2 calls for. Each file stands alone.

| File | Holds |
|---|---|
| [references/method-selector.md](references/method-selector.md) | Full routing table, project sizing, tool-by-phase map |
| [references/lean.md](references/lean.md) | 5 principles, 8 wastes, VSM, flow, pull, 5S, SMED, standard work, kaizen events |
| [references/toyota-production-system.md](references/toyota-production-system.md) | The house, JIT, jidoka, heijunka, andon, A3, kata, gemba, hoshin |
| [references/six-sigma.md](references/six-sigma.md) | DMAIC with tollgates, DMADV, root cause tools, hypothesis tests, DOE, FMEA, MSA |
| [references/spc-and-capability.md](references/spc-and-capability.md) | Variation, chart selection, limits, signal rules, Cp/Cpk, sigma level |
| [references/industrial-engineering.md](references/industrial-engineering.md) | Work measurement, line balance, queueing, constraints, layout, inventory, OEE, ergonomics, simulation |
| [references/service-excellence.md](references/service-excellence.md) | Service wastes, handoff yield, 5-part dashboard, requirements-based design, VOC, service 5S |
| [references/software-and-ai-agents.md](references/software-and-ai-agents.md) | Flow metrics, WIP limits, DORA, error budgets, agent pipelines, evals as gauges |
| [references/change-and-teams.md](references/change-and-teams.md) | Roles, charter, team stages, consensus, groupthink, resistance, financial case |
| [references/glossary.md](references/glossary.md) | Terms and formulas |

Templates are in [assets/](assets/). Worked examples are in [examples/](examples/):
a dental front desk, an AI-agent code pipeline, and a machining cell.

## Scripts

`scripts/pi_calc.py` needs only Python 3.8+. Add `--json` for machine output.

```bash
python3 scripts/pi_calc.py takt --available-time 27000 --demand 450
python3 scripts/pi_calc.py dpmo --defects 25 --units 500 --opportunities 4
python3 scripts/pi_calc.py rty --yields 0.80,0.95,0.92,0.90,0.99
python3 scripts/pi_calc.py capability --mean 11 --sd 0.5 --lsl 7 --usl 13
python3 scripts/pi_calc.py xmr --data 10,12,11,13,10,12,11,13,10,30
python3 scripts/pi_calc.py xmr --data 10,12,11,13,10,12,11,13,18 --baseline 8
python3 scripts/pi_calc.py pchart --defectives 5,6,4,5,20 --sizes 100
python3 scripts/pi_calc.py xbar-r --data 10,12,11,13,9,11,10,12,13,9 --n 5
python3 scripts/pi_calc.py oee --planned-time 480 --downtime 60 --ideal-cycle 1 --total-count 380 --good-count 361
python3 scripts/pi_calc.py queue --arrival-rate 8 --service-rate 10 --servers 1
python3 scripts/pi_calc.py sample-proportion --margin 0.03
python3 scripts/pi_calc.py sample-mean --sd 6.41 --margin 5
python3 scripts/pi_calc.py flow --wip 120 --throughput 20 --value-add-time 0.3
python3 scripts/pi_calc.py line-balance --task-times 20,35,15,40,30 --takt-time 60
python3 scripts/pi_calc.py eoq --annual-demand 1200 --order-cost 50 --holding-cost 3
python3 scripts/pi_calc.py kanban --daily-demand 100 --lead-time-days 2 --container-size 25
python3 scripts/pi_calc.py npv --rate 0.10 --investment 1000 --cashflows 500,500,500
python3 scripts/pi_calc.py gage-attribute --agree-within 46 --agree-with-standard 43 --total 50
```

If the host cannot run code, compute by hand with the formulas in
[references/glossary.md](references/glossary.md) and show each step.
