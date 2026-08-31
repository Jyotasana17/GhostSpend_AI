from __future__ import annotations

from decimal import Decimal, ROUND_HALF_UP


def money(value: str | int | float | Decimal) -> Decimal:
    return Decimal(str(value)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def calculate_savings(current_cost: str | int | float | Decimal, alternative_cost: str | int | float | Decimal) -> Decimal:
    return (money(current_cost) - money(alternative_cost)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def calculate_penalty(order_value: str | int | float | Decimal, penalty_percent: str | int | float | Decimal) -> Decimal:
    return (money(order_value) * (Decimal(str(penalty_percent)) / Decimal("100")).quantize(Decimal("0.0001"))).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def annualize_monthly_savings(monthly_savings: str | int | float | Decimal) -> Decimal:
    return (money(monthly_savings) * Decimal("12")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def calculate_roi(investment: str | int | float | Decimal, annual_savings: str | int | float | Decimal) -> Decimal:
    investment_value = money(investment)
    if investment_value == 0:
        return Decimal("0.00")
    return ((money(annual_savings) / investment_value) * Decimal("100")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def calculate_recovery_rate(expected: str | int | float | Decimal, recovered: str | int | float | Decimal) -> Decimal:
    expected_value = money(expected)
    if expected_value == 0:
        return Decimal("0.00")
    return ((money(recovered) / expected_value) * Decimal("100")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
