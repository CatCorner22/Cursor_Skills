# Lean

Lean gives the customer exactly what they value, with the least waste, and keeps improving.

## Contents

1. Five principles
2. Value and the 8 wastes
3. Value stream mapping
4. Flow
5. Pull and kanban
6. 5S and visual management
7. Standard work
8. SMED: quick changeover
9. Mistake-proofing
10. Kaizen events
11. PDCA
12. Lean metrics

## 1. Five principles

1. **Value**: define it from the customer's view.
2. **Value stream**: map every step that delivers it; remove steps that add nothing.
3. **Flow**: make the remaining steps run without stops, batches, or backflow.
4. **Pull**: produce only when the next step asks.
5. **Perfection**: repeat. There is always a next waste.

## 2. Value and the 8 wastes

A step **adds value** only if all 3 are true: the customer would pay for it, it changes
the product or service, and it is done right the first time. Everything else is either
**necessary non-value-add** (required by law or by today's system; shrink it) or **pure
waste** (remove it).

| Waste (DOWNTIME) | Factory | Office and service | Software and AI agents |
|---|---|---|---|
| Defects | Scrap, rework | Wrong codes, missing fields | Bugs, wrong agent output |
| Overproduction | Making ahead of demand | Reports nobody reads | Features nobody uses |
| Waiting | Idle parts, idle people | Approvals, callbacks | Review queues, slow CI |
| Non-used talent | Operators not asked | Experts doing data entry | Seniors doing toil |
| Transportation | Moving material | Handoffs between desks | Handoffs between teams |
| Inventory | WIP, finished stock | Inbox backlog, open claims | Open branches, backlog |
| Motion | Reaching, walking | Clicking through 6 screens | Context switching |
| Extra processing | Tighter than needed | Double entry, triple approval | Gold-plating, re-prompting |

Two more to watch: **mura** (unevenness: the Monday spike) and **muri** (overburden:
people or machines pushed past a sustainable pace). Unevenness creates overburden, and
overburden creates waste. Level the load before chasing the waste.

## 3. Value stream mapping

Use it when the complaint is "too slow" or nobody can see the whole flow.

**Draw the current state**

1. Pick 1 product or service family and 1 customer. State the demand per day.
2. Start at the customer end and walk upstream. Follow 1 real item.
3. For each step, record: cycle time (C/T), changeover (C/O), uptime, first-pass yield,
   people, batch size, and the queue waiting in front of it.
4. Draw the information flow: who tells each step what to do next, and how.
5. Draw a timeline under the map. Top line: waiting. Bottom line: working.
6. Compute: total lead time, total value-add time, and process cycle efficiency
   (value-add time ÷ lead time). Office flows often score under 5%.

**Read it**

- The biggest wait is the first target, not the slowest worker.
- Convert a queue to days: queue ÷ daily demand.
- Rework loops multiply everything upstream of them.
- Push arrows (work sent whether or not the next step is ready) are where piles form.

**Design the future state** by asking, in order:

1. What is takt time? (available time ÷ demand)
2. Where can steps join into continuous flow?
3. Where flow is impossible, where does a pull signal go?
4. Which single point sets the pace?
5. How is the mix leveled there?
6. What must improve (uptime, changeover, yield) to make this work?

Then write a plan with owners and dates. A map without a plan is wallpaper.

## 4. Flow

- **One-piece flow** beats batches. A batch of 10 makes the first piece wait for the last.
- **Takt time** is the customer's beat. Cycle time above takt means you cannot meet
  demand. Far below takt means overproduction or idle capacity.
- **Cut batch size** before adding capacity. Halving the batch roughly halves the wait.
- **Limit WIP**. By Little's law, lead time = WIP ÷ throughput. With steady throughput,
  less work in process is the only way to a shorter lead time.
- **Cells**: put the steps for 1 family side by side, in sequence, with cross-trained people.
- Stop starting, start finishing.

## 5. Pull and kanban

Push schedules to a forecast. Pull replaces what was just used.

- **Supermarket**: a small, fixed stock between 2 steps. Taking from it signals refill.
- **Kanban count** = daily demand × replenishment lead time × (1 + safety) ÷ container size.
- **FIFO lane**: a capped queue between steps. When full, the upstream step stops.
- **CONWIP**: a single cap on total work in the system. Simple and strong for knowledge work.

Rules: never pass defects on; take only what is needed; make only what was taken; lower
the kanban count over time to expose the next problem.

## 6. 5S and visual management

Set a measured goal first, such as "find any chart in 30 seconds". 5S with no goal is cleaning.

| Step | Do | Test |
|---|---|---|
| Sort | Remove what is not needed. Red-tag doubtful items. | Nothing unused in 30 days is in the area |
| Set in order | A marked place for each item, by frequency of use | Anyone finds anything in 30 seconds |
| Shine | Clean, and inspect while cleaning | Leaks, wear, and errors are visible |
| Standardize | Photos, labels, checklists for the first 3 | A new person can restore the area |
| Sustain | Short audits, posted scores, leaders who look | The score holds for 3 months |

**Visual management** makes normal and abnormal obvious in 5 seconds: a line on the
floor, a red bin, a board with today's target and actual, an aging color on a ticket.

## 7. Standard work

Standard work is the best known method today. It is the baseline for improvement, not a cage.

Three elements: **takt time**, **work sequence**, and **standard in-process stock**.
Write it with the people who do the work. Keep it to 1 page with photos, at the point of use.
For each step give: what, how (key points), and why. Audit by watching, not by asking.

For knowledge work, standardize the checkpoints and the outputs, not every keystroke:
entry criteria, required fields, definition of done, and the review checklist.

## 8. SMED: quick changeover

Changeover time runs from the last good piece of the old job to the first good piece of the new.

1. Record the changeover on video. List each step and its time.
2. Split **internal** steps (machine stopped) from **external** (can be done while running).
3. Move external work out: stage tools, forms, and materials before stopping.
4. Shorten internal work: quick clamps, fixed positions, no adjustments, parallel hands.
5. Standardize and practice.

It applies outside factories: operatory turnover between patients, month-end cutover,
environment setup for a deploy, context loading for an AI agent.

## 9. Mistake-proofing

Ranked by strength:

1. **Prevention**: the error cannot be made (a plug that fits one way, a required field).
2. **Detection at source**: the error stops the work at once (a check digit, a schema check).
3. **Detection downstream**: the next step catches it before the customer.

Good devices are cheap, automatic, and placed where the error occurs. Inspection by a
person catches about 80 to 90% at best; do not rely on it for critical defects.

## 10. Kaizen events

Use for a visible problem in 1 area that a team can change within a week.

| When | Do |
|---|---|
| 2 to 4 weeks before | Charter, baseline data, team of 6 to 8 (half from the area), sponsor clears obstacles |
| Day 1 | Train briefly, walk the process, map the current state, measure |
| Day 2 | Find causes, design the future state |
| Day 3 | Make the changes. Move things. Try it. |
| Day 4 | Test, adjust, write standard work, train |
| Day 5 | Report results against the baseline; 30-day action list |
| 30, 60, 90 days | Audit. Is the gain held? |

Events fail when the baseline is missing, the sponsor is absent, or nobody follows up.

## 11. PDCA

- **Plan**: state the problem, the cause, the change, and the predicted result.
- **Do**: try it small.
- **Check**: compare the result with the prediction. A miss is information.
- **Act**: adopt and standardize, adapt and retry, or abandon.

The prediction is the point. Without it there is no learning, only trying.

## 12. Lean metrics

| Metric | Formula | Use |
|---|---|---|
| Takt time | Available time ÷ demand | The required pace |
| Lead time | Clock time from request to delivery | What the customer feels |
| Cycle time | Time to complete 1 unit at a step | Compare with takt |
| Process cycle efficiency | Value-add time ÷ lead time | Size of the waste |
| First-pass yield | Units right first time ÷ units started | Quality at a step |
| Rolled throughput yield | Product of first-pass yields | Quality of the whole flow |
| WIP | Count of items started, not finished | Leading sign of lead time |
| Inventory turns | Annual cost of goods ÷ average inventory | Flow of material |
| OEE | Availability × performance × quality | Equipment loss |
