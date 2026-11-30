# Service excellence: Lean Six Sigma for office and service work

Service work is invisible. The "inventory" is in inboxes and the "scrap" is rework.
This file gives the tools that make it visible and fix it.

Several methods here are adapted, in this skill's own words, from Gerald M. Taylor,
*Lean Six Sigma Service Excellence* (J. Ross Publishing, 2009). See `SOURCES.md` in the repository.

## Contents

1. What makes service different
2. The process model
3. Three ways to map
4. Requirements-based process design
5. The handoff and the hidden factory
6. Six service wastes
7. The 5-part service dashboard
8. Service value stream mapping
9. Four moves to cut non-value work
10. Voice of the customer
11. The importance and satisfaction grid
12. Service 5S
13. Building a performance system
14. Regulated settings

## 1. What makes service different

- The work product is information or an experience. You cannot see it pile up.
- The customer is often inside the process, and feels every delay.
- Demand arrives unevenly and cannot be stocked ahead.
- Standards are loose, so each person has a private method.
- Data is thin: few timestamps, few defect codes.

So the first job is to make work visible: define the work product, define "right", and
count what is accepted and what bounces.

## 2. The process model

Supplier → input → process → output → customer. Everyone has a customer; often it is
the next desk. Six factors shape the result: **people, technology, tools, procedures,
materials, and information**. When results vary, look across all 6 before looking at the person.

Routine back-office work needs a strict sequence. Knowledge work needs guidelines
instead: timing, checkpoints, how the result is judged, how it is reported.

A well-managed process has 7 properties:

1. Customer requirements are built into it.
2. Key measures are used to control and improve it.
3. A feedback loop runs from the customer back to the work.
4. Owners and partners get that feedback in time to act.
5. Inspection, test, and audit costs are kept low by preventing errors.
6. Suppliers and partners get help to improve.
7. The design can flex when needs change.

Five core processes exist in most service firms: winning the customer, delivering the
service, supporting the customer, billing and collecting, and working with suppliers and partners.

For each, answer 5 questions: What is it for? Who are its customers and what do they
require? How does daily work make sure requirements are met? Which measures control it?
What do the results show against the goal?

## 3. Three ways to map

| Method | Shows | Use when |
|---|---|---|
| Flowchart | Steps and decisions, as-is and should-be | You need the sequence |
| SIPOC | Suppliers, inputs, 5 to 7 steps, outputs, customers | You need scope and agreement fast |
| Requirements-based design | What each step must receive and deliver, with measures | Handoffs fail |

Build maps in a working session with the people who do the work. Use sticky notes.
Then test the map against 1 real case from start to finish. Maps drawn from memory are wrong.

Signs of a silo problem: departments compete, handoffs come back as rework, and nobody
owns the white space between departments.

## 4. Requirements-based process design

Treat the process as a chain of requirements. Each step is a customer of the step
before it and a supplier to the step after it.

**Step 1. Swim lanes.** One lane per role. Place each step in its lane. Each line that
crosses a lane is a handoff, and a place where work can bounce.

**Step 2. One T-chart per step.**

| Step name · cycle-time requirement · quality indicator | |
|---|---|
| **Requirements (inputs)**: what this step must receive to do the job right | **Work products (outputs)**: what this step hands on |

**Step 3. Performance matrix.** One row per step.

| Process step | Requirements | Work product | Key success factors | Measurement | Standard |
|---|---|---|---|---|---|
| Verify insurance | Patient ID, plan ID, visit date | Eligibility confirmed in chart | Done before the visit; correct plan | Accepted ÷ submitted | 95% |

The receiving step defines "acceptable". The matrix becomes the control plan for the
process. Template: `assets/performance-matrix.md`.

## 5. The handoff and the hidden factory

Every handoff has 3 outcomes:

1. **Accepted** as is.
2. **Accepted and modified**: the receiver quietly fixes it.
3. **Rejected** and sent back.

Outcomes 2 and 3 are the **hidden factory**. Outcome 2 is the dangerous one, because
nobody records it and the supplier never learns.

**First-pass acceptance** at a handoff = accepted as is ÷ submitted.

**Potential maximum performance** of the whole flow = the product of those rates. It is
the rolled throughput yield.

Example: 5 handoffs at 80%, 95%, 92%, 90%, 99% → 0.80 × 0.95 × 0.92 × 0.90 × 0.99 = 62%.
Only 62 of 100 items pass clean. Five handoffs at 95% each still give only 77%.
Fix the weakest handoff first. Use `pi_calc.py rty`.

To measure it, have each receiving step tally for 2 weeks: accepted, fixed, returned,
with a reason code. That tally is usually the most valuable data in a service project.

## 6. Six service wastes

The six "re" words. Each is work done a second time.

| Waste | Looks like |
|---|---|
| **Rework** | Correcting a form, re-entering data, redoing a report |
| **Recheck** | Inspecting again because the first check is not trusted |
| **Reject** | Work sent back or thrown out |
| **Reprovision** | Delivering the service again |
| **Reinstall** | Setting up again what was set up wrong |
| **Rebill** | Corrected invoices, resubmitted claims, credits |

Use these alongside the 8 classic wastes in `lean.md`. Service firms often carry a
quarter or more of their cost in this kind of work.

## 7. The 5-part service dashboard

Measure every key process on 5 dimensions. One alone invites gaming.

| Dimension | Asks | Typical measure | Chart |
|---|---|---|---|
| **Quality** | Was it right the first time? | First-pass acceptance at each handoff | p chart |
| **Efficiency** | How long per good item? | Average time per accepted work product | X-bar and R, or X-bar and S |
| **Productivity** | How many good items? | Accepted outputs per day or per person-day | XmR |
| **Effectiveness** | Did the customer get what they needed, when? | End-to-end cycle time; share defect-free and on time | Histogram with limits; p chart |
| **Cost** | What does a good item cost? | Loaded cost per accepted unit | XmR or run chart |

Count only **accepted** outputs. Counting everything rewards speed that creates rework.

Build each measure in 5 steps: name the performance factor → define the metric → set
the standard (specific, measurable, tied to a customer need) → pick the tool that
captures it → put it into daily use.

## 8. Service value stream mapping

1. Start from the final work product the customer consumes. Work backward.
2. Follow 1 real order or case in person. Do not rely on what people say happens.
3. Record the actual start and finish time at every step.
4. Map the whole flow, across every department.
5. For each stage note: touch time, wait time, people, rework loops, checks, and each
   place data is typed again into another system.

Then look for: the longest waits, the bottleneck, rework loops, checks stacked on
checks, re-keying between systems, and approvals that never reject anything.

## 9. Four moves to cut non-value work

Ask of every task: Is it necessary? Is it efficient (rework, handoffs, wrong skill
level)? Does it serve a purpose the customer or the law requires?

| Move | Meaning | Example |
|---|---|---|
| **Eliminate** | Stop doing it | Drop a report nobody reads; remove an approval that never rejects |
| **Reduce** | Do less of it | Check a sample instead of every item, once the process is stable |
| **Automate** | Let a system do it | Auto-fill from the source system; rules that validate at entry |
| **Share** | Combine or pool it | 1 intake form for 3 departments; a shared verification step |

Order matters. Eliminate before reducing. Simplify before automating. Automating waste
makes waste faster and harder to remove.

## 10. Voice of the customer

The voice has 3 parts: **need** (what they require), **attitude** (how they feel about
you), and **perception** (what they believe they received). Loyalty comes from all 3.

**Requirement dimensions to probe**: money, quantity, timeliness, accuracy,
responsiveness, functionality, thoroughness, and attributes of the product itself.

**Method**

1. **Segment** customers. Needs differ. Keep the buyer (who pays) apart from the user
   (who lives with it); a happy buyer can hide an unhappy user.
2. **Qualitative first**: interviews and focus groups of 8 to 12 to learn the words
   customers use and what matters.
3. **Quantitative second**: a survey built from those findings, sent soon after the
   service experience.
4. Each survey item must be **important** to the customer, **relevant** (they
   understand it and can judge it), and **controllable** (you can act on it).
5. Ask **importance** and **satisfaction** as separate questions, ideally at separate
   times, so one does not color the other.
6. Mine what you already have: complaints, returns, call reasons, reviews, lost customers.
7. Run a complaint process that measures response time, resolution on first contact,
   and whether the fix worked. Sort complaints by type to see patterns.
8. Turn each need into a **CTQ**: a measure with a limit.
   "Don't make me wait" → "Seated within 10 minutes of appointment time, 90% of visits."

**Kano model.** Must-be needs cause anger when missing and no delight when present.
Performance needs scale: more is better. Delighters surprise. Delighters decay into
must-be needs over time. Fix must-be failures before adding delighters.

## 11. The importance and satisfaction grid

Plot each requirement: satisfaction on the horizontal axis, importance on the vertical.

| | Low satisfaction | High satisfaction |
|---|---|---|
| **High importance** | **Fix first.** These drive defection. | **Protect.** Strengths and loyalty drivers. |
| **Low importance** | Low priority. | Possible over-delivery. Consider shifting effort. |

Start improvement projects in the upper-left box.

## 12. Service 5S

1. **Set a measured objective first.** Example: find any patient document in under 30 seconds.
2. **Record the baseline.** Photos, and a timing of the search.
3. **Sort**: remove what is not used. Applies to shared drives, templates, and inboxes too.
4. **Set in order**: a fixed, labeled place by frequency of use. Seat people who hand
   work to each other near each other.
5. **Shine**: clean, and look for problems while cleaning. For data: purge duplicates.
6. **Standardize**: naming rules, folder structure, posted work instructions that
   state the quality and quantity expected.
7. **Sustain**: short audits with results posted where all can see.

## 13. Building a performance system

Work in this order:

1. Focus on the core processes.
2. Put the 5-part measures in place.
3. Remove non-value tasks.
4. Use DMAIC as the standing way to improve.

Judge the system on 3 things: **approach** (is the method repeatable, fact-based, and
itself reviewed?), **deployment** (is it used in every core process, with no gaps?),
and **results** (levels against standards, trends, comparisons, and the link to what
customers need).

Keep 2 artifacts. A **process handbook**: customer findings, key success factors, maps
and performance matrices, current and past charts, open projects. A **process
storyboard**: a public board showing the process and how it is performing today, which
also invites ideas from other teams.

Set targets from customer requirements, balanced against what customers will pay for
and what the firm can deliver.

## 14. Regulated settings

In health care, finance, and compliance work:

- A step required by law is necessary non-value-add. Do not remove it. Make it cheaper
  and more reliable.
- A control that prevents an error beats a control that detects one. A detective
  control that is never reviewed is not a control.
- Keep segregation of duties when combining steps. Do not let 1 person both create and approve.
- Never put patient data, account numbers, or client names in improvement documents.
  Use counts and codes.
- Record the evidence: who checked, when, and the result. An audit trail is a work product.
- A new control is a process change. Pilot it and measure its cost in time.
