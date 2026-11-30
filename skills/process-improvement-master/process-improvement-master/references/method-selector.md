# Method selector

Pick the method from the problem, never the other way round.

## Contents

1. Five questions that route the problem
2. Decision table
3. Size the effort
4. Tools by DMAIC phase
5. When methods combine

## 1. Five questions that route the problem

Ask these in order. Stop at the first clear answer.

1. **Is there a process yet?** No → design it (DMADV, QFD, FMEA). Yes → go on.
2. **Is the cause already known and the fix cheap to reverse?** Yes → just do it, with a
   before-and-after measure (PDCA).
3. **Is the pain time or flow?** (waits, queues, late delivery, piles of work) → Lean and
   industrial engineering: map the flow, find the constraint, cut batch size, pull.
4. **Is the pain defects or variation?** (errors, rework, unpredictable results) → Six
   Sigma: measure, find the verified cause, reduce variation.
5. **Does the problem keep coming back after it was "fixed"?** → TPS: build the check
   into the work (jidoka), standardize, and manage daily (andon, leader standard work).

Most real problems are both flow and quality. Start with stability: a process that is
out of control cannot be leaned out or made capable. Then flow. Then variation.

## 2. Decision table

| Symptom | Likely type | First tool | Then | Reference |
|---|---|---|---|---|
| "It takes too long" | Flow | Value stream map with times | Find constraint, cut WIP and batch | lean, industrial-engineering |
| Work piles up before 1 step | Constraint | Capacity vs demand per step | 5 focusing steps | industrial-engineering |
| Long waits at variable demand | Queue | Arrival and service rates | M/M/c, pool, level demand | industrial-engineering |
| High error or rework rate | Defects | Pareto of defect types | 5 whys, fishbone, verify | six-sigma |
| Results vary shift to shift | Variation | Control chart, stratify | MSA, then DOE | spc-and-capability |
| "Sometimes it fails" | Special cause | Control chart | Is / is-not analysis | spc-and-capability, six-sigma |
| Data nobody trusts | Measurement | Operational definition | Gage R&R or agreement study | six-sigma |
| Changeover eats capacity | Setup | Video the changeover | SMED | lean |
| Machine stops, slow, scrap | Equipment | OEE with loss tree | TPM, SMED | industrial-engineering |
| Stock-outs and excess together | Inventory | Demand and lead-time data | Kanban, EOQ, safety stock | industrial-engineering |
| Searching, clutter, lost items | Workplace | 5S with a measured goal | Visual controls | lean, service-excellence |
| Everyone does it differently | No standard | Observe the best method | Standard work, job instruction | lean, toyota-production-system |
| Fix did not stick | No control | Control plan | Daily management, audits | toyota-production-system |
| Complaints, low satisfaction | Requirements gap | Voice of the customer | CTQ tree, importance vs satisfaction | service-excellence |
| Handoffs bounce back | Service rework | First-pass yield per handoff | Requirements-based design | service-excellence |
| New service or product | Design | Customer needs, QFD | FMEA, pilot, capability | six-sigma |
| Risk of rare, severe failure | Risk | FMEA | Mistake-proofing | six-sigma |
| Slow delivery of software | Flow | Lead time, WIP, deploy data | WIP limits, small batches | software-and-ai-agents |
| Flaky agent or prompt output | Variation | Eval set as the gauge | Stratify failures, fix at source | software-and-ai-agents |
| Team stuck or resisting | People | Stakeholder map | Change plan | change-and-teams |
| Many problems, where to start | Selection | Pareto by cost | Impact vs effort grid | this file |

## 3. Size the effort

| Size | Signs | Shape | Typical length |
|---|---|---|---|
| Just do it | Cause known, low risk, easy to undo | 1 PDCA cycle | Hours to days |
| Kaizen event | 1 area, cause visible on the floor, team can change it | 3 to 5 focused days | 1 week plus 30-day follow-up |
| A3 | 1 owner, cross-functional, cause must be found | 1 page, coached | 2 to 8 weeks |
| DMAIC project | Cause unknown, data needed, real money | Chartered team, tollgates | 2 to 6 months |
| DMADV | Nothing to fix; build new | Design project | 3 to 12 months |

Pick the smallest shape that fits. Escalate only when the smaller one fails.

**Pick projects** by scoring each candidate 1 to 5 on customer impact, money, effort
(reverse), and likelihood of success. Rank by cost, not by count: the most frequent
defect is often not the most costly one. Check 4 filters before starting: a named
sponsor, a measurable output, a process that repeats, and a scope 1 team can finish.

## 4. Tools by DMAIC phase

| Phase | Question | Core tools | Output |
|---|---|---|---|
| Define | What problem, for whom, worth what? | Charter, SIPOC, VOC, CTQ tree | Approved charter |
| Measure | How bad, and can we trust the data? | Process map, data plan, MSA, run chart, baseline sigma | Trusted baseline |
| Analyze | Why? | Pareto, fishbone, 5 whys, stratification, scatter, hypothesis test, regression | Verified root causes |
| Improve | What fixes it? | Brainstorm, benchmark, poka-yoke, DOE, pilot, FMEA of the fix, cost-benefit | Proven solution |
| Control | How does it stay fixed? | Standard work, control chart, control plan, training, handover | Gain held and owned |

## 5. When methods combine

- **Lean first, then Six Sigma** when the process is cluttered. Removing steps removes
  chances for defects, and the remaining variation is easier to see.
- **Six Sigma first** when defects block flow. Rework loops make every lead time lie.
- **TPS always** for holding: every fix ends in standard work and a visible check.
- **Industrial engineering** whenever a number decides it: how many people, how much
  stock, how long the wait, where the machine goes.
