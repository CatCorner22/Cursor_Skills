# Six Sigma

Six Sigma cuts defects by cutting variation, with decisions made from data.

## Contents

1. Core ideas
2. DMAIC with tollgates
3. Define tools
4. Measure tools and data collection
5. Measurement systems analysis
6. Analyze: root cause tools
7. Hypothesis tests
8. Regression and correlation
9. Design of experiments
10. Improve: choosing and piloting
11. FMEA
12. Control
13. DMADV and QFD
14. Cost of poor quality

## 1. Core ideas

- **Y = f(x)**: the output Y depends on inputs x. Find the few x's that matter and control them.
- **Customers feel the variation, not the average.** An average wait of 10 minutes hides the 45-minute one.
- **Defect**: any failure to meet a customer requirement (CTQ). **Defective**: a unit with 1 or more defects.
- **Manage by fact.** Experience picks the suspects. Data convicts.
- **Prevention beats detection.** Fix the cause, not each defect.
- Six Sigma is not a cost-cutting drive, not a slogan program, and not a hunt for people to blame.
  People account for a minor share of process results; the system accounts for the rest.

## 2. DMAIC with tollgates

Do not pass a gate until its questions have answers backed by evidence.

| Phase | Do | Gate questions |
|---|---|---|
| **Define** | Problem and goal statements, scope, team, SIPOC, VOC to CTQ, business case | Is the problem stated as a measured gap with no cause in it? Who is the sponsor? What is in and out of scope? What is it worth? |
| **Measure** | Map the as-is process, define metrics, check the gauge, collect baseline, chart it, compute baseline sigma and cost of poor quality | Can the data be trusted? What is the baseline, over time? Is the process stable? Has the problem narrowed? |
| **Analyze** | List causes, stratify, test, verify | Which causes are verified by data? How much of the gap do they explain? |
| **Improve** | Generate options, select, mistake-proof, pilot, confirm with the same metric, plan rollout | Did the pilot move the metric as predicted? What new risks did the fix add? Cost and benefit? |
| **Control** | Standard work, control chart, control plan, training, handover, close | Who owns it? What triggers a reaction? Did the gain hold for a set period? |

Keep a **project record**: charter first, then each phase's findings and decisions added
as it closes. Hold a short review with the sponsor after Define, after Improve, and after
Control. Make reviews curious, not adversarial. A bad-news review that punishes produces
no more bad news, only late news.

## 3. Define tools

**Problem statement.** Specific, measured, states the effect only. No cause. No solution.
Bad: "Billing is slow because we lack staff." Good: "38% of claims went out more than 3
days after the visit in Q2, against a standard of 5%, delaying about $210,000 a month."

**Goal statement.** Outcome + target + date. Give 2 dates: fix in place, and result shown.

**Charter.** Problem, goal, scope (start step, end step, what is excluded), team and
roles, constraints, assumptions, milestones, communication plan, business case.
Template: `assets/project-charter.md`.

**SIPOC.** Suppliers, Inputs, Process (5 to 7 steps), Outputs, Customers. Build it with
the people in the process, then check it against 1 real case. Template: `assets/sipoc.md`.

**CTQ tree.** Need → driver → measurable requirement with a limit.
"Fast claims" → "submitted quickly" → "submitted within 2 business days, 95% of the time."

## 4. Measure tools and data collection

**Data collection plan.** Decide, in this order:

1. What you want to know.
2. How you will analyze it (this sets the form: pairs for a scatter plot, subgroups for a chart).
3. Which characteristics to record, including the reason codes for each failure.
4. The operational definition: the characteristic, the instrument, and the method.
5. Where and when to collect.
6. Who collects, and their training.
7. How much data (see sample size below).

**Data types.** Continuous (time, cost, size) carries more information per point than
discrete (pass/fail, counts). Prefer continuous. Record the time order always.

**Sampling.** Random: every unit has an equal chance. Systematic: every k-th unit, where
k = population ÷ sample size. Stratified: random within each group (shift, site, type);
lowest error when groups differ. Block: n units in a row; shows time-dependent behavior.

**Sample size.**

- Continuous: n = (z × s ÷ E)², where s is the standard deviation and E the margin of error.
- Proportion: n = z² × p × (1 − p) ÷ E². Use p = 0.5 when unknown.
- z = 1.645 (90%), 1.96 (95%), 2.576 (99%). Round up. Use `pi_calc.py sample-mean` or `sample-proportion`.

**Baseline.** Plot at least 20 to 25 points in time order before judging anything.

**Basic charts.** Histogram (shape and spread), Pareto (vital few), run chart (time),
scatter plot (relationship), box plot (compare groups).

## 5. Measurement systems analysis

Check the gauge before the process. If the measurement is noisy, every later step is wrong.

| Property | Question |
|---|---|
| Accuracy (bias) | Is the average reading right against a known standard? |
| Repeatability | Does 1 person get the same answer twice? |
| Reproducibility | Do different people get the same answer? |
| Stability | Does it drift over time? |
| Linearity | Is it right across the whole range? |
| Resolution | Can it see at least 1/10 of the tolerance? |

**Continuous data: Gage R&R.** 10 parts × 3 appraisers × 2 or 3 trials, random order,
blind. Judge the gauge's share of the tolerance or of total variation: under 10% good;
10 to 30% marginal; over 30% fix the gauge.

**Attribute data: agreement study.** 30 to 50 items, including borderline ones, each
with a known correct answer. 2 or 3 appraisers, 2 rounds, blind. Aim for 90% or better
agreement within appraiser, between appraisers, and with the standard. Kappa above 0.7
is acceptable; above 0.9 is excellent. Use `pi_calc.py gage-attribute` for a quick check.

In offices the gauge is usually a definition. "Clean claim" or "resolved on first
contact" must mean the same to everyone. In AI work the gauge is the eval or the grader.

## 6. Analyze: root cause tools

A problem has 3 layers: the **pain** people feel, the **symptom** you can observe, and
the **root cause** that, once removed, makes the symptom stop. Work down to the third.

| Tool | Use | Watch for |
|---|---|---|
| Pareto | Find the few types, places, or times that hold most of the problem | Rank by cost as well as count; cut the data several ways |
| Fishbone | Widen the list of causes: people, method, machine, material, measurement, environment (or policy, procedure, people, plant for services) | It lists suspects; it proves nothing |
| 5 whys | Drill 1 suspect down to a process cause | Back each "why" with a fact. Branch when there are 2 answers. Stop where action is possible |
| Is / is-not | Sharpen a special cause: what, where, when, how much it is and is not | The cause must explain both columns |
| Stratification | Split the data by shift, person, site, type, day | A difference between strata is a lead |
| Process map review | Find steps that add no value, loops, and handoffs | Map what happens, not the procedure |
| Scatter plot | Test a suspected x against Y | Correlation is not proof of cause |
| Fault tree | Work back from 1 severe failure through AND/OR logic | Good for safety and rare events |

**Verify** every cause before acting. Three acceptable proofs: the data show the
relationship and a mechanism explains it; a test turns the problem on and off; or the
cause is directly observed at the point of occurrence. "Human error", "lack of
training", and "not following procedure" are symptoms. Ask why the process allowed it.

## 7. Hypothesis tests

Use a test when the question is "is this difference real or noise?"

| Question | Data | Test |
|---|---|---|
| Is 1 mean different from a target? | Continuous, 1 group | 1-sample t |
| Do 2 group means differ? | Continuous, 2 groups | 2-sample t (Welch) |
| Before vs after on the same units? | Continuous, paired | Paired t |
| Do 3+ group means differ? | Continuous, 3+ groups | One-way ANOVA |
| Do 2 variances differ? | Continuous | F test or Levene |
| Do 2 proportions differ? | Pass/fail | 2-proportion z, or Fisher's exact for small counts |
| Are 2 categories related? | Counts in a table | Chi-square |
| Skewed data or small samples? | Continuous, non-normal | Mann-Whitney, Kruskal-Wallis |

Rules: state the hypothesis and the significance level (usually 0.05) before looking.
Report the effect size and its confidence interval, not just the p-value. A tiny p on a
tiny effect is not worth a project. A large p on a small sample means "not shown", not
"no difference". Check the assumptions: independence, roughly normal residuals, similar spread.

## 8. Regression and correlation

- **r** runs from −1 to +1. r² is the share of variation in Y that x explains.
- **Simple regression**: Y = a + b×x. Check the residuals: random, centered on zero,
  constant spread, roughly normal. Do not predict outside the range of the data.
- Correlation can come from a third factor, from reversed cause, or from chance. Confirm with a test.

## 9. Design of experiments

Use when several factors may matter and may interact. Changing 1 factor at a time is
slow and misses interactions.

1. State the response and how it is measured (gauge checked).
2. Pick factors and 2 levels each, set wide but safe.
3. Choose the design: **full factorial** (2^k runs) for 2 to 4 factors; **fractional
   factorial** to screen 5 or more; **response surface** to tune the 2 or 3 that matter.
4. Randomize the run order. Replicate if you can. Block on known nuisances.
5. Run it. Hold everything else steady. Record anything odd.
6. Analyze main effects and interactions. Plot them.
7. Run a confirmation at the best settings.

Where production cannot stop, use **evolutionary operation**: small planned shifts in
settings during normal running, repeated until the signal is clear.
In software, an A/B test is a 1-factor experiment; the same rules on randomizing and
sample size apply.

## 10. Improve: choosing and piloting

- Generate many options before judging any. Look at how others solved it.
- Score options against weighted criteria: effect on the cause, cost, time, risk, ease.
- Prefer elimination and mistake-proofing over inspection and training.
- Run an FMEA on the new process.
- Pilot small. Predict the result. Measure with the same definition as the baseline.
- Confirm the root cause is gone, not just that the number moved.
- Plan the rollout: who, what, when, where, how, cost, approvals.

## 11. FMEA

Failure mode and effects analysis ranks risks before they occur.

For each step: what could fail (mode), what happens then (effect), why (cause), what
catches it today (control). Score each 1 to 10:

- **Severity**: how bad is the effect?
- **Occurrence**: how often does the cause arise?
- **Detection**: how likely is it to escape? (10 = cannot detect)

RPN = S × O × D. Act first on any severity of 9 or 10 regardless of RPN, then on high
S × O, then on high RPN. Re-score after the action. Reducing occurrence beats adding detection.
Template: `assets/fmea.md`.

## 12. Control

The **control plan** is the handover contract. For each key input and output: the
specification, the measure, the method and gauge, the sample size and frequency, who
records it, the chart or check used, and the **reaction plan** (who does what when it
goes out of limits). Template: `assets/control-plan.md`.

Close the project when: the control chart shows the new level held (often 20+ points or
3 months), the process owner has signed for it, the savings are validated by finance,
and the lessons are written down.

## 13. DMADV and QFD

Use DMADV to design a new process or when the old one cannot reach the target.

| Phase | Do |
|---|---|
| Define | Goals, scope, business case |
| Measure | Customer needs, ranked; turn into CTQs with targets |
| Analyze | Generate design concepts; pick the best (Pugh matrix) |
| Design | Detail the design; predict capability; FMEA; mistake-proof |
| Verify | Pilot, confirm capability, hand over with a control plan |

**QFD (house of quality)**: rows are customer needs with importance weights; columns
are measurable design features; cells score the strength of each link (9, 3, 1). Column
totals show which features matter most. The roof shows trade-offs between features.

**Pugh matrix**: pick a baseline concept; score each other concept better (+), same
(0), or worse (−) per criterion; combine the strong points into a hybrid and repeat.

## 14. Cost of poor quality

| Category | Examples |
|---|---|
| Prevention | Training, mistake-proofing, design reviews |
| Appraisal | Inspection, audits, testing |
| Internal failure | Rework, scrap, re-entry, delays, overtime |
| External failure | Complaints, refunds, penalties, lost customers, lawsuits |

Money spent on prevention is usually repaid several times over in avoided failure.
Price the gap in money. It is the language sponsors act on. Much of this cost is a
"hidden factory": people and time spent fixing what should have been right the first time.
