#!/usr/bin/env python3
"""Process-improvement calculators. Standard library only.

Usage: python3 pi_calc.py <command> [options]   (add --json for machine output)
Run `python3 pi_calc.py -h` for the command list.
"""
import argparse
import json
import math
import sys
from statistics import NormalDist, mean, stdev

N = NormalDist()
# Shewhart constants by subgroup size n: (A2, D3, D4, d2)
XBAR_R = {2: (1.880, 0, 3.267, 1.128), 3: (1.023, 0, 2.574, 1.693), 4: (0.729, 0, 2.282, 2.059),
          5: (0.577, 0, 2.114, 2.326), 6: (0.483, 0, 2.004, 2.534), 7: (0.419, 0.076, 1.924, 2.704),
          8: (0.373, 0.136, 1.864, 2.847), 9: (0.337, 0.184, 1.816, 2.970), 10: (0.308, 0.223, 1.777, 3.078)}


def nums(text):
    return [float(x) for x in text.replace(";", ",").replace(" ", ",").split(",") if x != ""]


def takt(available_time, demand):
    """Takt = net available time / customer demand, same period."""
    if demand <= 0:
        raise ValueError("demand must be > 0")
    return {"takt_time": available_time / demand}


def dpmo(defects, units, opportunities=1, shift=1.5):
    total = units * opportunities
    if total <= 0 or defects < 0 or defects > total:
        raise ValueError("need 0 <= defects <= units*opportunities")
    d = defects / total
    out = {"dpu": defects / units, "dpo": d, "dpmo": d * 1e6, "yield": 1 - d}
    if 0 < d < 1:
        z = N.inv_cdf(1 - d)
        out.update(z_long_term=z, sigma_level=z + shift, shift_used=shift)
    else:
        out.update(z_long_term=None, sigma_level=None, shift_used=shift,
                   note="0 defects observed: report an upper bound, not a sigma level" if d == 0 else "all defective")
        if d == 0:
            out["dpmo_upper_95"] = (1 - 0.05 ** (1 / total)) * 1e6
    return out


def rty(yields):
    """Rolled throughput yield: product of first-pass yields of steps in series."""
    if not yields or any(not 0 <= y <= 1 for y in yields):
        raise ValueError("yields must be fractions between 0 and 1")
    r = math.prod(yields)
    return {"rty": r, "steps": len(yields), "normalized_yield": r ** (1 / len(yields)),
            "hidden_factory_fraction": 1 - r, "weakest_step": yields.index(min(yields)) + 1}


def capability(data=None, mu=None, sigma=None, lsl=None, usl=None, target=None):
    if data:
        mu, sigma = mean(data), stdev(data)
    if mu is None or sigma is None or sigma <= 0:
        raise ValueError("give --data (2+ values) or --mean and --sd (>0)")
    if lsl is None and usl is None:
        raise ValueError("give at least one of --lsl / --usl")
    out = {"mean": mu, "sd": sigma, "n": len(data) if data else None}
    cpu = (usl - mu) / (3 * sigma) if usl is not None else None
    cpl = (mu - lsl) / (3 * sigma) if lsl is not None else None
    out["cpk"] = min(x for x in (cpu, cpl) if x is not None)
    out["cp"] = (usl - lsl) / (6 * sigma) if None not in (usl, lsl) else None
    p = (1 - N.cdf((usl - mu) / sigma) if usl is not None else 0) + (N.cdf((lsl - mu) / sigma) if lsl is not None else 0)
    out["expected_ppm_out"] = p * 1e6
    if target is not None and out["cp"] is not None:
        out["cpm"] = (usl - lsl) / (6 * math.sqrt(sigma ** 2 + (mu - target) ** 2))
    out["note"] = ("sd is the overall sample sd, so this is Pp/Ppk-style (long-term) if data spans shifts; "
                   "valid only for a stable, roughly normal process")
    if data and len(data) < 30:
        out["warning"] = "fewer than 30 points: the index is a rough estimate"
    return out


def run_rules(data, center, sd=None):
    """Signals: beyond 3 sd; 8 in a row one side; 6 in a row trending; 2 of 3 beyond 2 sd; 4 of 5 beyond 1 sd."""
    sig = []
    n = len(data)
    side = [0 if x == center else (1 if x > center else -1) for x in data]
    for i in range(n):
        # sd of 0 is a real estimate (no variation), not an omitted one. Any departure is a signal.
        if sd is not None and abs(data[i] - center) > 3 * sd:
            sig.append({"rule": "1 point beyond 3 sigma", "at": i + 1})
        if i >= 7 and side[i] != 0 and all(s == side[i] for s in side[i - 7:i + 1]):
            sig.append({"rule": "8 in a row on one side (shift)", "at": i + 1})
        if i >= 5:
            w = data[i - 5:i + 1]
            if all(b > a for a, b in zip(w, w[1:])) or all(b < a for a, b in zip(w, w[1:])):
                sig.append({"rule": "6 in a row rising or falling (trend)", "at": i + 1})
        if sd is not None and i >= 2:
            for s in (1, -1):
                if sum(1 for x in data[i - 2:i + 1] if s * (x - center) > 2 * sd) >= 2 and s * (data[i] - center) > 2 * sd:
                    sig.append({"rule": "2 of 3 beyond 2 sigma", "at": i + 1})
        if sd is not None and i >= 4:
            for s in (1, -1):
                if sum(1 for x in data[i - 4:i + 1] if s * (x - center) > sd) >= 4 and s * (data[i] - center) > sd:
                    sig.append({"rule": "4 of 5 beyond 1 sigma", "at": i + 1})
    return sig


def _base(count, baseline, least):
    """Number of leading points that set the limits. Later points are judged against them."""
    if baseline is None:
        return count
    if not least <= baseline <= count:
        raise ValueError(f"baseline must be between {least} and the number of points")
    return baseline


def xmr(data, baseline=None):
    if len(data) < 2:
        raise ValueError("need 2+ values")
    b = _base(len(data), baseline, 2)
    mr = [abs(y - x) for x, y in zip(data, data[1:])]
    xbar, mrbar = mean(data[:b]), mean(mr[:b - 1])
    sd = mrbar / 1.128
    out = {"n": len(data), "center": xbar, "ucl": xbar + 2.66 * mrbar, "lcl": xbar - 2.66 * mrbar,
           "mr_center": mrbar, "mr_ucl": 3.267 * mrbar, "sigma_est": sd,
           "signals": run_rules(data, xbar, sd) + [{"rule": "moving range above its limit", "at": i + 2}
                                                     for i, r in enumerate(mr) if r > 3.267 * mrbar]}
    out["stable"] = not out["signals"]
    if b < 20:
        out["warning"] = "limits come from fewer than 20 points: treat them as provisional"
    return out


def pchart(defectives, sizes, baseline=None):
    if len(sizes) == 1:
        sizes = sizes * len(defectives)
    if len(defectives) != len(sizes) or any(n <= 0 for n in sizes) or any(d < 0 or d > n for d, n in zip(defectives, sizes)):
        raise ValueError("need one size per subgroup and 0 <= defectives <= size")
    b = _base(len(sizes), baseline, 1)
    pbar = sum(defectives[:b]) / sum(sizes[:b])
    pts, sig = [], []
    for i, (d, n) in enumerate(zip(defectives, sizes)):
        s = math.sqrt(pbar * (1 - pbar) / n)
        ucl, lcl, p = min(1, pbar + 3 * s), max(0, pbar - 3 * s), d / n
        pts.append({"p": p, "ucl": ucl, "lcl": lcl})
        if p > ucl or p < lcl:
            sig.append({"rule": "1 point beyond 3 sigma", "at": i + 1})
    sig += run_rules([x["p"] for x in pts], pbar)
    return {"center": pbar, "points": pts, "signals": sig, "stable": not sig}


def xbar_r(data, n, baseline=None):
    if n not in XBAR_R or len(data) % n or len(data) < 2 * n:
        raise ValueError("subgroup size must be 2-10 and the data must fill 2+ whole subgroups")
    groups = [data[i:i + n] for i in range(0, len(data), n)]
    xb, r = [mean(g) for g in groups], [max(g) - min(g) for g in groups]
    b = _base(len(groups), baseline, 2)
    xbb, rbar = mean(xb[:b]), mean(r[:b])
    a2, d3, d4, d2 = XBAR_R[n]
    sig = [{"rule": "range beyond its limits (fix this first)", "at": i + 1} for i, v in enumerate(r) if v > d4 * rbar or v < d3 * rbar]
    sig += run_rules(xb, xbb, a2 * rbar / 3)
    return {"subgroups": len(groups), "center": xbb, "ucl": xbb + a2 * rbar, "lcl": xbb - a2 * rbar,
            "r_center": rbar, "r_ucl": d4 * rbar, "r_lcl": d3 * rbar, "sigma_within": rbar / d2,
            "signals": sig, "stable": not sig}


def oee(planned_time, downtime, ideal_cycle, total_count, good_count):
    run = planned_time - downtime
    if planned_time <= 0 or run <= 0 or total_count <= 0 or not 0 <= good_count <= total_count:
        raise ValueError("check inputs: run time and counts must be positive, good <= total")
    a, p, q = run / planned_time, ideal_cycle * total_count / run, good_count / total_count
    out = {"availability": a, "performance": p, "quality": q, "oee": a * p * q,
           "biggest_loss": min((a, "availability"), (p, "performance"), (q, "quality"))[1]}
    if p > 1:
        out["warning"] = "performance > 100%: the ideal cycle time is set too slow"
    return out


def queue(arrival_rate, service_rate, servers=1):
    """M/M/c steady state (Erlang C). Rates share one time unit."""
    lam, mu, c = arrival_rate, service_rate, servers
    if lam <= 0 or mu <= 0 or c < 1:
        raise ValueError("rates must be > 0 and servers >= 1")
    a, rho = lam / mu, lam / (c * mu)
    if rho >= 1:
        return {"utilization": rho, "stable": False, "min_servers": math.floor(a) + 1,
                "note": "arrivals meet or exceed capacity: the queue grows without limit"}
    eb = 1.0  # Erlang B by recursion: no large powers or factorials
    for k in range(1, c + 1):
        eb = a * eb / (k + a * eb)
    pw = eb / (1 - rho * (1 - eb))
    lq = pw * rho / (1 - rho)
    wq = lq / lam
    return {"utilization": rho, "stable": True, "prob_wait": pw, "avg_in_queue": lq, "avg_wait": wq,
            "avg_in_system": lq + a, "avg_time_in_system": wq + 1 / mu,
            "note": "assumes random arrivals and exponential service; real waits are longer when variation is higher"}


def sample_size_mean(sd, margin, confidence=0.95, population=None):
    z = N.inv_cdf(0.5 + confidence / 2)
    n0 = (z * sd / margin) ** 2
    return _fpc(n0, population, z)


def sample_size_proportion(margin, p=0.5, confidence=0.95, population=None):
    z = N.inv_cdf(0.5 + confidence / 2)
    n0 = z * z * p * (1 - p) / margin ** 2
    return _fpc(n0, population, z)


def _fpc(n0, population, z):
    n = n0 / (1 + (n0 - 1) / population) if population else n0
    return {"n": math.ceil(n - 1e-9), "n_unrounded": n, "z": z, "finite_population_correction": bool(population)}


def flow(wip=None, throughput=None, lead_time=None, value_add_time=None):
    """Little's law (lead time = WIP / throughput) and process cycle efficiency."""
    if [wip, throughput, lead_time].count(None) > 1:
        raise ValueError("give two of --wip, --throughput, --lead-time")
    if lead_time is None:
        lead_time = wip / throughput
    elif wip is None:
        wip = lead_time * throughput
    elif throughput is None:
        throughput = wip / lead_time
    out = {"wip": wip, "throughput": throughput, "lead_time": lead_time}
    if value_add_time is not None:
        out["process_cycle_efficiency"] = value_add_time / lead_time
    return out


def line_balance(task_times, takt_time):
    total = sum(task_times)
    if takt_time <= 0 or max(task_times) > takt_time:
        raise ValueError("takt must be > 0 and no single task may exceed takt (split it or add a parallel station)")
    n = math.ceil(total / takt_time - 1e-9)
    return {"total_work_content": total, "theoretical_min_stations": n, "balance_efficiency_at_min": total / (n * takt_time),
            "note": "theoretical minimum; precedence rules can require more stations"}


def eoq(annual_demand, order_cost, holding_cost, lead_time_days=None, daily_sd=None, service_level=0.95, days_per_year=365):
    q = math.sqrt(2 * annual_demand * order_cost / holding_cost)
    out = {"eoq": q, "orders_per_year": annual_demand / q, "annual_order_plus_holding_cost": math.sqrt(2 * annual_demand * order_cost * holding_cost)}
    if lead_time_days is not None:
        d = annual_demand / days_per_year
        ss = N.inv_cdf(service_level) * daily_sd * math.sqrt(lead_time_days) if daily_sd else 0
        out.update(safety_stock=ss, reorder_point=d * lead_time_days + ss)
    return out


def kanban(daily_demand, lead_time_days, container_size, safety=0.1):
    return {"kanbans": math.ceil(daily_demand * lead_time_days * (1 + safety) / container_size - 1e-9),
            "max_inventory": math.ceil(daily_demand * lead_time_days * (1 + safety) / container_size - 1e-9) * container_size}


def npv(rate, investment, cashflows):
    pv = sum(cf / (1 + rate) ** (t + 1) for t, cf in enumerate(cashflows))
    cum, payback = 0, None
    for t, cf in enumerate(cashflows):
        if cum + cf >= investment and cf > 0:
            payback = t + (investment - cum) / cf
            break
        cum += cf
    return {"npv": pv - investment, "roi": (sum(cashflows) - investment) / investment if investment else None,
            "payback_periods": payback, "accept": pv - investment > 0}


def gage_attribute(agree_within, agree_with_standard, total):
    repeatability, accuracy = agree_within / total, agree_with_standard / total
    return {"repeatability": repeatability, "accuracy_vs_standard": accuracy,
            "acceptable": repeatability >= 0.9 and accuracy >= 0.9,
            "note": "rule of thumb: both within-appraiser agreement and agreement with the standard must be 90% or better; below that, fix the operational definition before collecting data"}


def build():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--json", action="store_true")
    s = p.add_subparsers(dest="cmd", required=True)

    def add(name, fn, *args, help=""):
        sp = s.add_parser(name, help=help)
        sp.add_argument("--json", action="store_true", default=argparse.SUPPRESS)
        for flags, kw in args:
            sp.add_argument(*flags, **kw)
        sp.set_defaults(fn=fn)

    f, i, L = dict(type=float), dict(type=int), dict(type=nums)
    req = lambda d: dict(d, required=True)
    BL = (["--baseline"], dict(i, help="set limits from the first N points or subgroups only"))
    add("takt", takt, (["--available-time"], req(f)), (["--demand"], req(f)), help="takt time")
    add("dpmo", dpmo, (["--defects"], req(f)), (["--units"], req(f)), (["--opportunities"], dict(f, default=1)),
        (["--shift"], dict(f, default=1.5)), help="DPMO, yield, sigma level")
    add("rty", rty, (["--yields"], req(L)), help="rolled throughput yield")
    add("capability", capability, (["--data"], L), (["--mean"], dict(f, dest="mu")), (["--sd"], dict(f, dest="sigma")),
        (["--lsl"], f), (["--usl"], f), (["--target"], f), help="Cp, Cpk, expected ppm")
    add("xmr", xmr, (["--data"], req(L)), BL, help="individuals chart limits and signals")
    add("pchart", pchart, (["--defectives"], req(L)), (["--sizes"], req(L)), BL, help="p chart limits and signals")
    add("xbar-r", xbar_r, (["--data"], req(L)), (["--n"], req(i)), BL, help="X-bar and R chart")
    add("oee", oee, (["--planned-time"], req(f)), (["--downtime"], req(f)), (["--ideal-cycle"], req(f)),
        (["--total-count"], req(f)), (["--good-count"], req(f)), help="OEE")
    add("queue", queue, (["--arrival-rate"], req(f)), (["--service-rate"], req(f)), (["--servers"], dict(i, default=1)), help="M/M/c wait")
    add("sample-mean", sample_size_mean, (["--sd"], req(f)), (["--margin"], req(f)), (["--confidence"], dict(f, default=0.95)),
        (["--population"], f), help="sample size, continuous data")
    add("sample-proportion", sample_size_proportion, (["--margin"], req(f)), (["--p"], dict(f, default=0.5)),
        (["--confidence"], dict(f, default=0.95)), (["--population"], f), help="sample size, pass/fail data")
    add("flow", flow, (["--wip"], f), (["--throughput"], f), (["--lead-time"], f), (["--value-add-time"], f), help="Little's law, PCE")
    add("line-balance", line_balance, (["--task-times"], req(L)), (["--takt-time"], req(f)), help="minimum stations")
    add("eoq", eoq, (["--annual-demand"], req(f)), (["--order-cost"], req(f)), (["--holding-cost"], req(f)),
        (["--lead-time-days"], f), (["--daily-sd"], f), (["--service-level"], dict(f, default=0.95)), help="EOQ, reorder point")
    add("kanban", kanban, (["--daily-demand"], req(f)), (["--lead-time-days"], req(f)), (["--container-size"], req(f)),
        (["--safety"], dict(f, default=0.1)), help="number of kanban cards")
    add("npv", npv, (["--rate"], req(f)), (["--investment"], req(f)), (["--cashflows"], req(L)), help="NPV, ROI, payback")
    add("gage-attribute", gage_attribute, (["--agree-within"], req(f)), (["--agree-with-standard"], req(f)), (["--total"], req(f)),
        help="attribute agreement check")
    return p


def fmt(v):
    if isinstance(v, float):
        return f"{v:.6g}"
    return str(v)


def main(argv=None):
    a = vars(build().parse_args(argv))
    fn, as_json = a.pop("fn"), a.pop("json", False)
    a.pop("cmd")
    try:
        out = fn(**a)
    except (ValueError, ZeroDivisionError, TypeError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 2
    if as_json:
        print(json.dumps(out, indent=2))
    else:
        for k, v in out.items():
            if isinstance(v, list):
                print(f"{k}:")
                for x in v:
                    print("  " + (", ".join(f"{a}={fmt(b)}" for a, b in x.items()) if isinstance(x, dict) else fmt(x)))
                if not v:
                    print("  (none)")
            else:
                print(f"{k}: {fmt(v)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
