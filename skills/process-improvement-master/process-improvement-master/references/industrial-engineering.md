# Industrial engineering

The math of work: how long, how many, how much, where, and how fast.

## Contents

1. Capacity and takt
2. Work measurement
3. Line balancing
4. Theory of constraints
5. Queueing
6. Variability and the laws of flow
7. Facility layout
8. Inventory
9. OEE and TPM
10. Ergonomics and human factors
11. Simulation
12. Engineering economics
13. Scheduling

## 1. Capacity and takt

- **Takt time** = net available time ÷ demand. Net time excludes breaks and meetings.
- **Capacity of a step** = available time ÷ cycle time × yield × uptime.
- **Utilization** = demand ÷ capacity. Plan for 80 to 85% where demand varies. At 95%
  the queue explodes (see section 5).
- **People needed** = total work content per unit ÷ takt time, rounded up, then adjusted for allowances.

Example: 450 minutes a day, 90 patients a day → takt 5 minutes. Front-desk work per
patient is 11 minutes → 11 ÷ 5 = 2.2, so 3 people, or cut the work content to 10 minutes and use 2.

## 2. Work measurement

**Time study**

1. Pick a trained worker using the standard method. Explain why you are timing.
2. Split the job into elements with clear start and stop points.
3. Time 10 to 30 cycles. More if the times vary. n ≈ (z × s ÷ (E × mean))².
4. Rate the pace against normal (100%). **Normal time** = observed time × rating.
5. Add allowances for personal needs, fatigue, and delays (often 10 to 15%).
   **Standard time** = normal time × (1 + allowance).

**Work sampling.** Observe at random moments and record the activity. The share of
observations in each category estimates the share of time. Sample size: n = z² p(1 − p) ÷ E².
Good for long-cycle or varied work: nurses, clerks, engineers.

**Predetermined times** (MTM, MOST). Build a time from standard motion values. Useful
before the job exists.

**In offices and software.** Use system timestamps instead of a stopwatch. Measure
touch time and wait time separately. Never use the times to rank individuals; people
will stop giving honest data.

**Learning curve.** Time per unit falls by a fixed share each time volume doubles. On
an 80% curve, unit 2 takes 80% of unit 1, unit 4 takes 64%. Plan staffing for new work with it.

## 3. Line balancing

Goal: spread tasks across stations so each is near, and not over, takt.

1. List tasks, times, and precedence (what must come first).
2. Takt = available time ÷ demand.
3. Minimum stations = total task time ÷ takt, rounded up.
4. Assign tasks to stations in precedence order. A common rule: pick the eligible task
   with the longest time (or the largest positional weight) that still fits.
5. Balance efficiency = total task time ÷ (stations × takt).
6. If a task exceeds takt: split it, add a parallel station, or improve it.

Use `pi_calc.py line-balance`. A **yamazumi** (stacked bar per person against the takt
line) shows the imbalance at a glance. The same method balances work among clerks or
among agents in a pipeline.

## 4. Theory of constraints

Every system has 1 constraint that sets its output. Time lost there is lost for the
whole system. Time saved elsewhere is a mirage.

**Five focusing steps**

1. **Identify** the constraint: the step with the biggest queue, the highest
   utilization, or the one everyone waits for.
2. **Exploit** it: never let it idle. No breaks without cover, no defective inputs,
   no setups that could be avoided, no work that others could do.
3. **Subordinate** everything else to it: release work at the constraint's pace.
4. **Elevate** it: add capacity only now.
5. **Repeat**. The constraint has moved. Do not let inertia become the constraint.

**Drum-buffer-rope.** The constraint is the drum that sets the beat. A time buffer of
work in front of it protects it from starving. The rope ties work release to the drum
so WIP cannot pile up.

**Measures.** Throughput (money generated through sales), inventory (money tied up),
operating expense (money spent turning one into the other). Judge a change by its
effect on throughput first.

A constraint may be a policy ("the dentist must sign every form") or the market, not a
machine. Policy constraints are the cheapest to lift.

## 5. Queueing

Use when work arrives unevenly and waits for a server: phones, a front desk, a review
queue, a machine, an API.

**Terms.** λ = arrival rate. μ = service rate per server. c = servers.
Utilization ρ = λ ÷ (c × μ). ρ must be below 1.

**Single server (M/M/1)**

- Average number waiting, Lq = ρ² ÷ (1 − ρ)
- Average wait, Wq = Lq ÷ λ
- Average time in system, W = Wq + 1 ÷ μ

| Utilization | Average number waiting |
|---|---|
| 50% | 0.5 |
| 70% | 1.6 |
| 80% | 3.2 |
| 90% | 8.1 |
| 95% | 18.1 |

The wait rises steeply past 80%. A system run at 95% to "be efficient" has long queues
by design.

**Several servers (M/M/c).** Use `pi_calc.py queue --arrival-rate λ --service-rate μ --servers c`.
It returns the chance of waiting and the average wait.

**With general variation (Kingman's approximation)**

Wq ≈ (ρ ÷ (1 − ρ)) × ((Ca² + Cs²) ÷ 2) × (1 ÷ μ)

Ca and Cs are the coefficients of variation (standard deviation ÷ mean) of time between
arrivals and of service time. Three levers follow: lower utilization, lower arrival
variation, lower service variation.

**Ways to cut waits without adding people**

- **Pool** servers: 1 line feeding 3 clerks beats 3 separate lines.
- **Level arrivals**: appointments, intake caps, off-peak incentives.
- **Standardize service**: checklists and templates cut service variation.
- **Triage**: a fast lane for short jobs lowers the average wait.
- **Flex capacity**: cross-train so help arrives when the queue passes a trigger.

## 6. Variability and the laws of flow

- **Little's law**: WIP = throughput × lead time. It always holds on average.
- **Variability must be buffered** by some mix of inventory, capacity, and time. Choose
  the buffer, or the system will choose time (customers wait).
- **Batching**: big batches cut setups and lengthen lead time. Transfer batch can be
  smaller than process batch.
- Variation early in a line hurts more than variation late, because it spreads downstream.
- Variation + dependence: stations in series pass delays on but rarely pass gains on.

## 7. Facility layout

| Type | When | Example |
|---|---|---|
| Product (line) | High volume, low variety | Assembly line, sterilization flow |
| Process (functional) | Low volume, high variety | Job shop, hospital departments |
| Cellular | Families of similar items | Machining cell, care team pod |
| Fixed position | The product does not move | Shipbuilding, surgery |

**Method**

1. Draw a **spaghetti diagram**: trace actual paths of people and material for a full cycle.
2. Build a **from-to chart**: trips between each pair of areas.
3. Rate each pair's need for closeness (A, E, I, O, U, X: absolutely necessary down to undesirable).
4. Place high-traffic pairs together. Minimize total (trips × distance).
5. Prefer U-shaped cells: start and end are close, and 1 person can cover several steps.
6. Keep point-of-use storage. Keep sight lines open so problems are visible.

Applies to offices (printer, files, the person you ask 20 times a day), clinics
(sterilization, operatories, supply), and screens (fields in the order used).

## 8. Inventory

- **EOQ** = √(2 × annual demand × cost per order ÷ annual holding cost per unit). The
  total-cost curve is flat near the optimum, so rounding is fine.
- **Reorder point** = daily demand × lead time + safety stock.
- **Safety stock** = z × σ of daily demand × √lead time (days). z = 1.645 for a 95%
  cycle service level, 2.33 for 99%. If lead time also varies:
  σ = √(L × σd² + d² × σL²).
- **ABC analysis**: A items (about 20% of items, 80% of value) get tight control and
  frequent review; C items get simple 2-bin rules.
- **Kanban count** = daily demand × lead time × (1 + safety) ÷ container size.
- **Newsvendor** (perishable or single-period): stock up to the critical ratio
  Cu ÷ (Cu + Co), where Cu is the cost of being 1 short and Co the cost of 1 left over.
- **Turns** = annual usage ÷ average inventory. **Days on hand** = 365 ÷ turns.

Cut lead time and its variation before tuning formulas. Both shrink safety stock directly.
Use `pi_calc.py eoq` and `kanban`.

## 9. OEE and TPM

**OEE** = availability × performance × quality.

- Availability = run time ÷ planned production time.
- Performance = (ideal cycle time × total count) ÷ run time.
- Quality = good count ÷ total count.

| Loss | Hits | Fix |
|---|---|---|
| Breakdowns | Availability | Planned and autonomous maintenance |
| Setup and adjustment | Availability | SMED |
| Small stops | Performance | Clean, inspect, fix the chronic causes |
| Reduced speed | Performance | Restore base condition |
| Startup rejects | Quality | Standard startup |
| Production rejects | Quality | Root cause, mistake-proofing |

Around 85% is often called world class for discrete manufacturing, and 60% is common.
Compare a machine with its own past, not with other plants. Raise OEE **only at the
constraint**; raising it elsewhere just builds inventory.

**TPM**: operators clean, inspect, and lubricate daily (autonomous maintenance);
maintenance plans the rest; chronic losses get focused improvement; new equipment is
designed for easy care. Track MTBF (mean time between failures) and MTTR (mean time to repair).

The same idea fits a server, a dental chair, or an AI pipeline: planned time, time
lost, speed against ideal, share right first time.

## 10. Ergonomics and human factors

Fit the job to the person. Poor fit causes injury, error, and slow work.

- **Risk factors**: force, repetition, awkward or static posture, vibration, contact stress, cold.
- **Reach zones**: frequent items within forearm reach; nothing used often above the
  shoulder or below the knee.
- **Lifting**: the NIOSH equation starts at 23 kg in ideal conditions and reduces it for
  distance, height, twist, frequency, and grip. A lifting index above 1 needs action.
- **Screening tools**: RULA and REBA score posture risk.
- **Cognitive load**: people hold about 4 items in working memory. Use checklists,
  defaults, and forcing functions for critical steps. Design so the right action is the easy one.
- **Error types**: slips (right intent, wrong action → fix the design), lapses (forgot →
  add a cue or checklist), mistakes (wrong plan → fix the information or training),
  violations (chose to deviate → ask why the standard is hard to follow).
- **Fatigue**: error rates climb late in long shifts and at night. Put critical checks early.

## 11. Simulation

Use discrete-event simulation when formulas break down: many steps, shared resources,
priorities, time-varying arrivals, or rework loops.

1. State the question and the output measure.
2. Map the process and collect arrival, service, and routing data. Fit distributions to
   real data; do not use averages alone.
3. Build the simplest model that answers the question.
4. **Verify** (the model does what you built) and **validate** (its baseline output
   matches reality within tolerance).
5. Run enough replications to get a confidence interval, after a warm-up period.
6. Test scenarios. Change 1 thing at a time. Report ranges, not single numbers.

**Monte Carlo** simulation handles uncertainty in a spreadsheet model: draw inputs from
their distributions thousands of times and read the spread of the result.

A model is a tool for comparing options, not for predicting an exact number.

## 12. Engineering economics

- **NPV** = Σ cash flowₜ ÷ (1 + r)ᵗ − investment. Accept if above 0.
- **Payback** = time for cumulative savings to repay the investment. Simple, but ignores
  time value and everything after payback. Pair it with NPV.
- **ROI** = net benefit ÷ investment.
- Count only cash that truly changes. "Saving 2 hours a day" is money only if the time
  is redeployed to paid work or overtime actually drops. Label hard savings (cash) and
  soft savings (capacity) separately.

Use `pi_calc.py npv`.

## 13. Scheduling

| Rule | Effect |
|---|---|
| Shortest processing time first | Lowest average wait; long jobs can starve |
| Earliest due date first | Lowest maximum lateness |
| First in, first out | Fair; simple; fine when jobs are similar |
| Critical ratio (time left ÷ work left) | Balances due date and remaining work |
| Weighted shortest job first (value ÷ duration) | Most value delivered soonest |

Schedule the constraint first, then everything else around it. Protect due dates with
a time buffer at the end, not padding on every task.
