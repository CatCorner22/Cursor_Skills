# Statistical process control and capability

Tell signal from noise, then judge whether the process can meet the requirement.

## Contents

1. Two kinds of variation
2. Run charts
3. Choosing a control chart
4. Limits and formulas
5. Signal rules
6. How to react
7. Capability
8. Sigma level and DPMO
9. Common traps

## 1. Two kinds of variation

| | Common cause | Special cause |
|---|---|---|
| What it is | Noise built into the system | A signal: something changed |
| Looks like | Random scatter inside the limits | A point outside, a shift, a trend |
| Right response | Leave single points alone. To improve, change the system | Find what changed. Remove it if bad. Keep it if good |
| Wrong response | Explaining or adjusting each point (**tampering**) | Ignoring it as "just variation" |

Tampering adds variation. Reacting to a noise point as if it were a signal makes the
process worse. A process with only common cause is **stable** and predictable, which
does not mean good. It may be stably bad.

## 2. Run charts

A run chart is the data in time order with a center line (median or mean). Use it when
there are few points or no time for limits.

Signals of a special cause:

- **Shift**: 8 or more points in a row on 1 side of the center line.
- **Trend**: 6 or more points in a row all rising or all falling. (Some texts use 7.)
- **Pattern**: a cycle that repeats, such as every Monday.
- **Astronomical point**: 1 value plainly unlike the rest.

State which rule set you use. Texts differ by a point or two; consistency matters more.

## 3. Choosing a control chart

```
Is the data measured (continuous) or counted (discrete)?
├─ Continuous
│   ├─ 1 value per period ................ XmR (individuals and moving range)
│   ├─ Subgroups of 2 to 9 ............... X-bar and R
│   └─ Subgroups of 10 or more ........... X-bar and S
└─ Discrete
    ├─ Counting defective units (pass/fail per unit)
    │   ├─ Subgroup size constant ........ np
    │   └─ Subgroup size varies .......... p
    └─ Counting defects (many possible per unit)
        ├─ Same area of opportunity ...... c
        └─ Area of opportunity varies .... u
```

When in doubt, use **XmR**. It works on almost any time-ordered number, including
rates, costs, and counts, and makes few assumptions.

A **rational subgroup** holds units made under the same conditions, close in time.
Variation inside a subgroup should be noise only. Do not mix shifts or machines in 1 subgroup.
Aim for 20 to 25 subgroups before fixing limits. With fewer, call the limits provisional.

Examples: call answer time sampled once an hour → XmR. 5 work orders timed each day →
X-bar and R. Share of claims rejected, volume varies → p. Errors per chart audited,
charts vary in length → u.

## 4. Limits and formulas

Control limits come from the process data, at ±3 sigma. They are not specification
limits and not targets. Never draw a spec limit on a chart of averages.

**XmR**

- Center = mean of the values (X̄). mR̄ = mean of the moving ranges |xᵢ − xᵢ₋₁|.
- Limits for X = X̄ ± 2.66 × mR̄. Upper limit for mR = 3.267 × mR̄.
- Sigma estimate = mR̄ ÷ 1.128.

**X-bar and R** (subgroup size n)

- Limits for X̄ = grand mean ± A2 × R̄. Limits for R = D3 × R̄ to D4 × R̄.
- Sigma within = R̄ ÷ d2.

| n | A2 | D3 | D4 | d2 |
|---|---|---|---|---|
| 2 | 1.880 | 0 | 3.267 | 1.128 |
| 3 | 1.023 | 0 | 2.574 | 1.693 |
| 4 | 0.729 | 0 | 2.282 | 2.059 |
| 5 | 0.577 | 0 | 2.114 | 2.326 |
| 6 | 0.483 | 0 | 2.004 | 2.534 |
| 7 | 0.419 | 0.076 | 1.924 | 2.704 |
| 8 | 0.373 | 0.136 | 1.864 | 2.847 |
| 9 | 0.337 | 0.184 | 1.816 | 2.970 |
| 10 | 0.308 | 0.223 | 1.777 | 3.078 |

Read the R chart first. If the within-subgroup spread is unstable, the X̄ limits are not valid.

**Attribute charts**

| Chart | Center | Limits |
|---|---|---|
| p | p̄ = total defectives ÷ total inspected | p̄ ± 3√(p̄(1 − p̄) ÷ nᵢ), per subgroup |
| np | n p̄ | n p̄ ± 3√(n p̄(1 − p̄)) |
| c | c̄ | c̄ ± 3√c̄ |
| u | ū = total defects ÷ total units | ū ± 3√(ū ÷ nᵢ), per subgroup |

Floor a negative lower limit at 0. With very large subgroups, p and u limits become too
tight and everything signals; chart the rate on an XmR instead.

Use `pi_calc.py xmr`, `xbar-r`, or `pchart`. They return limits and signals. When you add
new points to an established chart, pass `--baseline N` so the limits stay fixed at the
first N points and the new points are judged against them.

## 5. Signal rules

| # | Rule | Meaning |
|---|---|---|
| 1 | 1 point beyond 3 sigma | A large, sudden change |
| 2 | 8 in a row on 1 side of center | A sustained shift |
| 3 | 6 in a row rising or falling | A trend: wear, drift, learning |
| 4 | 2 of 3 beyond 2 sigma, same side | A moderate shift |
| 5 | 4 of 5 beyond 1 sigma, same side | A small shift |
| 6 | 15 in a row within 1 sigma | Too little variation: mixed streams or edited data |
| 7 | A repeating cycle | A time-linked cause |

Use rules 1 and 2 always. Add the others when small shifts matter; each added rule
raises the false-alarm rate. Rule variants (7 vs 8 in a row, 6 vs 7 for a trend) differ
between texts; pick 1 set and state it.

## 6. How to react

- **Signal, harmful**: find what changed at that time. Contain, fix the cause, prevent return.
- **Signal, helpful**: find what changed and make it standard.
- **No signal, performance acceptable**: leave it alone. Keep charting.
- **No signal, performance not acceptable**: the system itself must change. Study all
  the data, not the worst point. This is a DMAIC project, not a reaction.

After a proven improvement, recompute the limits from the new data. Do not recompute
merely because time has passed.

## 7. Capability

Capability compares the process spread with the customer's limits. **Check stability
first.** Capability of an unstable process is meaningless.

- **Cp** = (USL − LSL) ÷ 6σ. Could it fit if centered?
- **Cpk** = the smaller of (USL − mean) ÷ 3σ and (mean − LSL) ÷ 3σ. Does it fit as centered now?
- **Pp, Ppk**: same formulas using the overall (long-term) standard deviation. Cpk uses
  within-subgroup sigma (R̄ ÷ d2). A Ppk well below Cpk means the process shifts over time.

| Cpk | Reading | Expected out of spec (centered, normal) |
|---|---|---|
| Below 1.0 | Not capable | More than 2,700 ppm |
| 1.0 | Barely capable | 2,700 ppm |
| 1.33 | Capable; the usual minimum | 63 ppm |
| 1.67 | Good; common for critical features | 0.6 ppm |
| 2.0 | Six Sigma short-term | 0.002 ppm (3.4 ppm with a 1.5 sigma shift) |

If Cp is good and Cpk is poor, **center** the process. That is usually cheap. If Cp is
poor, **reduce variation**. That is usually hard.

Needs: stable process, roughly normal data, 30+ points (100+ is better), a trusted
gauge. For skewed data such as times, transform or use percentiles: report the 95th
percentile against the limit. For 1-sided limits, Cpk uses only that side and Cp is undefined.

## 8. Sigma level and DPMO

- **DPU** = defects ÷ units. **DPO** = defects ÷ (units × opportunities per unit).
- **DPMO** = DPO × 1,000,000.
- **Sigma level** = the normal z-value for the yield, plus 1.5 by convention.

| Sigma level | DPMO | Yield |
|---|---|---|
| 2 | 308,538 | 69.1% |
| 3 | 66,807 | 93.3% |
| 4 | 6,210 | 99.38% |
| 5 | 233 | 99.977% |
| 6 | 3.4 | 99.99966% |

The 1.5 shift is a convention for long-term drift, not a law. Say that you applied it.
Count opportunities honestly: only things the customer cares about that can truly go
wrong. Inflating opportunities inflates the sigma level. With zero defects in n
opportunities, report an upper bound: about 3 ÷ n at 95% confidence.

**Rolled throughput yield** = the product of first-pass yields of every step. Five
steps at 95% each give 77%, not 95%. It exposes the rework that final yield hides.

## 9. Common traps

- Limits set from a target or a spec instead of from the data.
- Recalculating limits every month, so shifts vanish.
- Charting an average of averages and losing the signal.
- Calling a process "in control" because it meets spec, or "out of control" because it does not.
- Using standard deviation of all the data for XmR limits. Use the moving range.
- Capability on 10 points.
- Data in sorted order instead of time order.
- Monthly red/green tables that trigger an explanation for every red. That is tampering at scale.
