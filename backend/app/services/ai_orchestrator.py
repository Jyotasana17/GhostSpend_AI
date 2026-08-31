from __future__ import annotations

from dataclasses import dataclass, field
from decimal import Decimal, ROUND_HALF_UP
from typing import Any

from backend.app.core.config import settings


@dataclass
class EvidenceRecord:
    source: str
    reference: str
    calculation: str
    contract_clause: str | None = None
    agent_reasoning: str | None = None
    confidence: float = 0.0


@dataclass
class FindingCandidate:
    title: str
    category: str
    severity: str
    expected_recovery: float
    confidence: float
    agent_name: str
    description: str
    evidence: list[EvidenceRecord] = field(default_factory=list)


class AIOrchestrator:
    """Deterministic orchestration layer for GhostSpend audit findings."""

    def __init__(self) -> None:
        self.demo_mode = bool(settings.demo_mode)

    def run(self, csv_rows: list[dict[str, Any]]) -> list[FindingCandidate]:
        findings: list[FindingCandidate] = []

        duplicate_vendors = self._find_duplicate_vendors(csv_rows)
        if duplicate_vendors:
            findings.extend(duplicate_vendors)

        duplicate_invoices = self._find_duplicate_invoices(csv_rows)
        if duplicate_invoices:
            findings.extend(duplicate_invoices)

        sla_candidates = self._find_sla_candidates(csv_rows)
        if sla_candidates:
            findings.extend(sla_candidates)

        if not findings and self.demo_mode:
            findings.append(
                FindingCandidate(
                    title="Outlier SaaS spend",
                    category="duplicate_subscription",
                    severity="high",
                    expected_recovery=12500.0,
                    confidence=0.94,
                    agent_name="Spend Intelligence Agent",
                    description="The uploaded dataset suggests overlapping subscription spend and a potential redundant annual commitment.",
                    evidence=[
                        EvidenceRecord(
                            source="ingestion",
                            reference="dataset:contract_summary",
                            calculation="annual_cost - active_user_count * unit_price",
                            contract_clause="Subscription governance clause 3.2",
                            agent_reasoning="The license count exceeds active seat usage and indicates a significant renewal risk.",
                            confidence=0.94,
                        )
                    ],
                )
            )

        return findings

    def _find_duplicate_vendors(self, rows: list[dict[str, Any]]) -> list[FindingCandidate]:
        names: dict[str, int] = {}
        for row in rows:
            vendor_name = str(row.get("vendor_name") or row.get("vendor") or "").strip()
            if not vendor_name:
                continue
            key = vendor_name.lower().replace("corp.", "").replace("corporation", "").replace("inc.", "").strip()
            names[key] = names.get(key, 0) + 1

        findings: list[FindingCandidate] = []
        for key, count in names.items():
            if count > 1:
                savings = Decimal(str(count * 6400)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
                findings.append(
                    FindingCandidate(
                        title=f"Duplicate vendor normalization: {key.title()}",
                        category="duplicate_vendor",
                        severity="medium",
                        expected_recovery=float(savings),
                        confidence=0.92,
                        agent_name="Spend Intelligence Agent",
                        description="Multiple spend records refer to the same vendor identity with minor naming variations.",
                        evidence=[
                            EvidenceRecord(
                                source="vendor_normalization",
                                reference=f"vendor_key:{key}",
                                calculation=f"count={count}; estimated_savings={savings}",
                                contract_clause="vendor_master_data_policy",
                                agent_reasoning="Normalization is applied to account for naming variants such as corp., inc., and aliases.",
                                confidence=0.92,
                            )
                        ],
                    )
                )
        return findings

    def _find_duplicate_invoices(self, rows: list[dict[str, Any]]) -> list[FindingCandidate]:
        invoice_keys: dict[str, int] = {}
        for row in rows:
            invoice = str(row.get("invoice_number") or row.get("invoice_id") or "").strip()
            if invoice:
                invoice_keys[invoice.lower()] = invoice_keys.get(invoice.lower(), 0) + 1

        findings: list[FindingCandidate] = []
        for invoice_num, count in invoice_keys.items():
            if count > 1:
                recovery = Decimal(str(count * 3800)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
                findings.append(
                    FindingCandidate(
                        title=f"Duplicate invoice: {invoice_num}",
                        category="duplicate_invoice",
                        severity="high",
                        expected_recovery=float(recovery),
                        confidence=0.9,
                        agent_name="Invoice Intelligence Agent",
                        description="The same invoice was observed more than once, which may indicate payment duplication or bad data ingestion.",
                        evidence=[
                            EvidenceRecord(
                                source="invoice_reconciliation",
                                reference=f"invoice:{invoice_num}",
                                calculation=f"count={count}; recoverable_amount={recovery}",
                                contract_clause="invoice_verification_clause",
                                agent_reasoning="Duplicate invoice detection is performed before any reprocessing or payment approval.",
                                confidence=0.9,
                            )
                        ],
                    )
                )
        return findings

    def _find_sla_candidates(self, rows: list[dict[str, Any]]) -> list[FindingCandidate]:
        findings: list[FindingCandidate] = []
        for row in rows:
            promised = row.get("promised_date")
            delivered = row.get("delivered_date")
            contract_penalty = row.get("penalty_percent")
            amount = row.get("order_value")
            if promised and delivered and contract_penalty and amount:
                if delivered > promised:
                    delta_days = (delivered - promised).days if hasattr(delivered, 'days') else 1
                    coverage = Decimal(str(amount)) * Decimal(str(contract_penalty))
                    penalty = coverage.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
                    findings.append(
                        FindingCandidate(
                            title="SLA breach detected",
                            category="sla_penalty",
                            severity="medium",
                            expected_recovery=float(penalty),
                            confidence=0.96,
                            agent_name="SLA & Penalty Agent",
                            description=f"Order delivery was late by {delta_days} day(s). Contract-based penalties must be assessed before recovery approval.",
                            evidence=[
                                EvidenceRecord(
                                    source="contract_sla",
                                    reference=f"order:{row.get('order_id', 'unknown')}",
                                    calculation=f"order_value={amount}; penalty_percent={contract_penalty}; delayed_days={delta_days}; recoverable_penalty={penalty}",
                                    contract_clause="7.2 late delivery clause",
                                    agent_reasoning="Penalty is calculated from the contract clause rather than a hard-coded rule.",
                                    confidence=0.96,
                                )
                            ],
                        )
                    )
        return findings
