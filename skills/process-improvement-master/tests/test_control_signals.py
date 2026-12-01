"""Locks two calculator fixes: a sigma of 0 is a real estimate, and a gauge needs both rates."""
import importlib.util
import pathlib

import pytest

P = pathlib.Path(__file__).parents[1] / "process-improvement-master" / "scripts" / "pi_calc.py"
spec = importlib.util.spec_from_file_location("pi_calc", P)
c = importlib.util.module_from_spec(spec)
spec.loader.exec_module(c)


def test_zero_variation_baseline_flags_a_mean_shift():
    r = c.xbar_r([10, 10] * 25 + [12, 12], n=2, baseline=25)
    assert r["center"] == 10
    assert r["ucl"] == 10 and r["lcl"] == 10
    assert r["sigma_within"] == 0
    assert not r["stable"]
    assert any(s["rule"] == "1 point beyond 3 sigma" and s["at"] == 26 for s in r["signals"])


def test_zero_variation_with_no_shift_stays_stable():
    r = c.xbar_r([10, 10] * 4, n=2)
    assert r["sigma_within"] == 0 and r["stable"]


def test_xmr_zero_variation_baseline_flags_a_jump():
    r = c.xmr([10] * 8 + [12], baseline=8)
    assert r["sigma_est"] == 0
    assert r["ucl"] == 10 and r["lcl"] == 10
    assert not r["stable"]
    assert any(s["at"] == 9 for s in r["signals"])


def test_omitted_sigma_skips_limit_rules():
    assert c.run_rules([0.05, 0.05, 0.2], 0.05) == []


def test_gage_requires_both_agreement_rates():
    fail_repeat = c.gage_attribute(43, 46, 50)
    assert fail_repeat["repeatability"] == pytest.approx(0.86)
    assert fail_repeat["accuracy_vs_standard"] == pytest.approx(0.92)
    assert fail_repeat["acceptable"] is False

    assert c.gage_attribute(46, 43, 50)["acceptable"] is False

    ok = c.gage_attribute(46, 45, 50)
    assert ok["repeatability"] == pytest.approx(0.92)
    assert ok["accuracy_vs_standard"] == pytest.approx(0.9)
    assert ok["acceptable"] is True
