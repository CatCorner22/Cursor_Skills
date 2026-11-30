# Worked example: machining cell

A fictional cell that turns and bores a housing. Numbers are invented.

## 1. Problem

"For the last 6 weeks the cell shipped 197 good housings a shift against a demand of
300, and 6% of bores were out of tolerance (25.000 ± 0.020 mm). The customer needs 300
a shift at Cpk 1.33 or better."

## 2. Route

Capacity loss plus variation. Load `industrial-engineering.md` (OEE, constraint) and
`spc-and-capability.md`. Size: a kaizen event for changeover and small stops, then a
focused study on the bore.

## 3. Current state

Takt: 27,000 seconds ÷ 300 = **90 seconds**. The ideal cycle is 1.5 minutes, so the
cell has no slack. Any loss becomes a shortfall.

`pi_calc.py oee --planned-time 450 --downtime 72 --ideal-cycle 1.5 --total-count 210 --good-count 197`

| Factor | Value |
|---|---|
| Availability | 84% (72 minutes lost: 2 changeovers of 28 minutes, 16 minutes of breakdown) |
| Performance | 83% (small stops for chip clearing; reduced feed) |
| Quality | 94% |
| **OEE** | **66%** |

Bore diameter, 25 subgroups of 5: the R chart is stable; the X-bar chart shows a
rising trend within each tool life, then a drop at tool change. That is a special
cause with a pattern. Capability must wait until it is removed, but as a reference:
mean 25.012, sd 0.008 → Cpk **0.33**.

Gauge check: Gage R&R on the bore gauge used 18% of the tolerance. Marginal but usable.

## 4. Diagnosis

- **Bore**: the diameter grows with insert wear. Operators offset by feel, at different
  times. Verified by plotting diameter against parts since tool change: a clear
  straight-line rise. The process is also centered high (25.012 against 25.000).
- **Small stops**: 70% are chip nests at the boring bar. Cause: coolant nozzle aimed
  by hand after each changeover.
- **Changeover**: video showed 19 of 28 minutes spent on external work: fetching jaws,
  finding the program sheet, first-piece measuring at a distant bench.

Root causes: no standard for tool-wear offset; nozzle position not fixed; changeover
materials not staged.

## 5. Recommendation

1. **Bore**: automatic wear offset every 20 parts from an in-process probe; insert
   change at a fixed count; re-center on 25.000. (Mistake-proofing and jidoka: the
   machine stops if the probe reads beyond ±0.012.)
2. **Small stops**: a fixed, pinned nozzle bracket. No adjustment possible.
3. **SMED**: pre-staged jaw cart, program sheet on the machine, gauge at the cell.
   Target: 28 minutes down to 10.
4. **Daily management**: an hour-by-hour board: target 38, actual, reason for each miss.

Expected: availability 91%, performance 93%, quality 99% → OEE about 84%.
Good parts per shift: 450 × 0.91 ÷ 1.5 × 0.93 × 0.99 = about 251. To reach 300, the cycle time must also fall from 90 to about 75 seconds; that is the next cycle.

Rejected option: 100% inspection of bores. It sorts defects; it does not prevent them.

## 6. Test

Run the wear offset on 1 shift for 5 days. Prediction: no trend within tool life;
sd at or below 0.005. Result to compare: `pi_calc.py capability --mean 25.001 --sd 0.005 --lsl 24.98 --usl 25.02`
→ Cp 1.33, Cpk **1.27**. Close to the line but short of 1.33, so the next step is
variation: a 2-factor experiment on feed and insert grade.

State it plainly: the first fix moves Cpk from 0.33 to about 1.27. It does not yet
meet the customer's 1.33.

## 7. Control

| Controlled item | Limit | Method | Frequency | Who | Reaction |
|---|---|---|---|---|---|
| Bore diameter | X-bar and R limits | In-process probe | 5 in a row every hour | Operator | Signal: stop, call lead, check insert and offset |
| Insert life | Fixed count | Machine counter | Every part | Machine | Auto stop at count |
| Changeover time | 10 min | Stopwatch on board | Each changeover | Operator | Over 12: note the reason |
| OEE | XmR | Board totals | Daily | Cell lead | Signal: loss tree review |

Owner: cell lead. Standard work posted at the machine. Audit at 30, 60, 90 days.
