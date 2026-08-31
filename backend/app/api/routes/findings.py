from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status

from backend.app.core.security import get_current_user
from backend.app.schemas import FindingEvidenceRead, FindingRead

router = APIRouter(tags=["findings"])

MOCK_FINDINGS = [
    FindingRead(
        id="find-001",
        title="Duplicate SaaS subscription discovered",
        category="duplicate_subscription",
        severity="high",
        status="DETECTED",
        expected_recovery=12500.0,
        confidence=0.94,
        agent_name="Spend Intelligence Agent",
        description="Two overlapping productivity subscriptions were identified with low adoption.",
        evidence=[
            FindingEvidenceRead(
                id="evi-001",
                source="ingestion",
                reference="subscription:license_usage",
                calculation="active_seats=18; purchased_seats=28; monthly_cost=1250",
                contract_clause="subscription_governance_3.2",
                agent_reasoning="The majority of licenses are inactive and can be reduced safely.",
                confidence=0.94,
            )
        ],
    )
]


@router.get("/findings", response_model=list[FindingRead])
def list_findings(current_user: dict = Depends(get_current_user)) -> list[FindingRead]:
    return MOCK_FINDINGS


@router.get("/findings/{finding_id}", response_model=FindingRead)
def get_finding(finding_id: str, current_user: dict = Depends(get_current_user)) -> FindingRead:
    for finding in MOCK_FINDINGS:
        if finding.id == finding_id:
            return finding
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Finding not found")


@router.post("/findings/{finding_id}/approve")
def approve_finding(finding_id: str, current_user: dict = Depends(get_current_user)) -> dict:
    return {"status": "APPROVED", "finding_id": finding_id}


@router.post("/findings/{finding_id}/reject")
def reject_finding(finding_id: str, current_user: dict = Depends(get_current_user)) -> dict:
    return {"status": "REJECTED", "finding_id": finding_id}
