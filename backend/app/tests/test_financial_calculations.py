from __future__ import annotations

from backend.app.services.financial_calculations import (
    annualize_monthly_savings,
    calculate_penalty,
    calculate_recovery_rate,
    calculate_roi,
    calculate_savings,
)


def test_savings_calculation() -> None:
    assert calculate_savings("1200", "900") == 300.00


def test_penalty_calculation() -> None:
    assert calculate_penalty("5000", "5") == 250.00


def test_recovery_rate() -> None:
    assert calculate_recovery_rate("1000", "800") == 80.00


def test_annualized_savings() -> None:
    assert annualize_monthly_savings("125") == 1500.00


def test_roi() -> None:
    assert calculate_roi("1000", "250") == 25.00
