# Toyota Production System

TPS is the system Lean was copied from. Its aim: best quality, lowest cost, shortest
lead time, by removing waste and by respecting the people who do the work.

## Contents

1. The house
2. Just-in-time
3. Jidoka
4. Heijunka
5. Standardized work and kaizen
6. Respect for people
7. Gemba, genchi genbutsu
8. A3 thinking
9. The 8-step practical problem solving
10. Improvement kata and coaching kata
11. Daily management
12. Hoshin kanri
13. The 14 principles in brief
14. TPS outside the factory

## 1. The house

- **Roof**: quality, cost, delivery, safety, morale.
- **Pillar 1, just-in-time**: the right item, in the right amount, at the right time.
- **Pillar 2, jidoka**: stop at the first defect; never pass it on.
- **Foundation**: leveled work (heijunka), standardized work, and kaizen, on stable
  people, machines, materials, and methods.
- **Center**: people who see problems and solve them.

The pillars need each other. With no buffer stock, a defect stops the line, so quality
must be built in. The stop makes the problem visible, so it gets solved for good.

## 2. Just-in-time

Three parts:

- **Takt time**: pace production to customer demand.
- **Continuous flow**: move 1 piece at a time with no waiting between steps.
- **Pull**: where flow breaks, the downstream step signals the upstream one (kanban).

Low inventory is a result, not the goal. Lower the water slowly and fix each rock that
appears. Cutting stock without fixing causes just starves the customer.

## 3. Jidoka

"Automation with a human touch": the process detects its own abnormality and stops.

1. **Detect** the abnormality.
2. **Stop**.
3. **Fix** the immediate condition.
4. **Find the root cause** and install a countermeasure.

Tools: **andon** (a signal anyone can pull; a leader responds within a set time),
**poka-yoke** (devices that prevent or catch errors), and separating human work from
machine work so 1 person can tend several machines.

The culture matters more than the cord. If pulling the andon earns blame, people stop
pulling, and defects flow downstream. Thank the person who stops the line.

## 4. Heijunka

Level both **volume** and **mix**. Customers order in lumps; the system should not
pass the lumps upstream.

- Instead of all A on Monday and all B on Tuesday, run A-B-A-B in small lots every day.
- This needs quick changeovers (SMED). It repays with shorter lead time, less stock,
  and steady work for people and suppliers.
- A heijunka box or schedule releases work in small, fixed intervals (pitch).

In offices: cap daily intake per type, spread the month-end spike across the month,
book appointment types in a repeating pattern.

## 5. Standardized work and kaizen

"Where there is no standard, there can be no kaizen." The standard is the current best
method. Improve it, then the improvement becomes the new standard. The people doing the
work write it and change it. Leaders check that it is followed and ask why when it is not.

## 6. Respect for people

- Do not waste people's time or ability.
- Give them the means to do the job right and to signal trouble.
- Develop them by letting them solve problems, with coaching.
- Improvement must not cost jobs. People will not improve themselves out of work.

## 7. Gemba, genchi genbutsu

Go to the real place, see the real thing, get the real facts. Reports and dashboards
lag and filter. On a gemba walk: pick a purpose, watch the work, ask what and why (not
who), show respect, and follow up on what you learned.

Ohno's circle: stand in 1 spot and watch for an hour. List what you see.

## 8. A3 thinking

One sheet, one story, one owner. The paper forces clear thought. The dialogue around it
(coaching, and gaining agreement, called nemawashi) matters as much as the sheet.

| Left side: understand | Right side: act |
|---|---|
| 1. Background: why this matters now | 5. Countermeasures: each tied to a root cause |
| 2. Current condition: facts, numbers, a sketch | 6. Plan: who, what, when |
| 3. Goal: measurable, with a date | 7. Follow-up: how results are checked, what was learned |
| 4. Analysis: root cause, shown with data | |

Tests of a good A3: the left side is done before the right; every countermeasure
traces to a cause; the goal has a number; a stranger can follow it in 5 minutes.

## 9. The 8-step practical problem solving

1. Clarify the problem against the ideal.
2. Break it down; pick the piece to attack; go to the point of occurrence.
3. Set a target.
4. Analyze the root cause (5 whys with facts at each step).
5. Develop countermeasures.
6. See them through.
7. Check both results and process.
8. Standardize what worked; share it.

Steps 1 to 4 take most of the time. That is correct.

## 10. Improvement kata and coaching kata

A routine for improving toward a goal when the path is unclear.

1. Understand the direction or challenge.
2. Grasp the current condition (measured).
3. Set the next target condition (a describable state, with a date).
4. Experiment toward it, 1 obstacle at a time, with PDCA.

The 5 coaching questions, asked daily at the process:

1. What is the target condition?
2. What is the actual condition now?
3. What obstacles stand in the way? Which one are you working on?
4. What is your next step, and what do you expect?
5. When can we go and see what was learned?

## 11. Daily management

- **Tiered huddles**: 10 minutes at a board, each level feeding the next.
- **Board**: safety, quality, delivery, cost, people. Target vs actual, today.
- **Leader standard work**: a checklist of what each leader verifies each day.
- **Reaction rules**: red means a named person acts by a named time.
- **Help chain**: who responds to an andon, and how fast.

Daily management is what makes gains stick. Projects create a step change; daily
management prevents the slide back.

## 12. Hoshin kanri

Strategy deployment. Pick the few breakthrough goals, turn each into measurable targets
at every level through back-and-forth talks ("catchball"), then review monthly with PDCA.
The test: any team can say how its top metric ties to a company goal.

## 13. The 14 principles in brief

Decide for the long term. Create flow to surface problems. Use pull. Level the workload.
Stop to fix problems. Standardize tasks. Use visual control. Use only proven technology
that serves people. Grow leaders who live the system. Develop people and teams. Help
partners and suppliers improve. Go and see. Decide slowly by consensus and implement
fast. Become a learning organization through reflection (hansei) and kaizen.

## 14. TPS outside the factory

| TPS idea | Clinic or office | Software and AI agents |
|---|---|---|
| Andon | Any staff member may halt a claim batch on a wrong code | A failing test blocks the merge; an agent halts and asks |
| Jidoka | The form rejects a missing field at entry | Schema checks, type checks, guardrails at each step |
| Heijunka | Level appointment types across the week | Cap intake per sprint; small, steady releases |
| Kanban | 2-bin supply restock | WIP limits on the board |
| Standard work | Room turnover checklist | Runbooks, templates, definition of done |
| Gemba | Sit at the front desk for an hour | Read the raw traces and logs, not the summary |
| A3 | 1-page case for a schedule change | Design doc and post-incident review |
