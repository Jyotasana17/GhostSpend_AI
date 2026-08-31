from __future__ import annotations

from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status

from backend.app.core.security import get_current_user
from backend.app.schemas import RecoveryCaseCreate, RecoveryCaseRead

router = APIRouter(tags=["recovery"])

MOCK_RECOVERY_CASES: list[RecoveryCaseRead] = [
    RecoveryCaseRead(
        id="rc-001",
        vendor_name="Microsoft",
        status="ACTION_PENDING",
        expected_recovery=12500.0,
        claimed_amount=12500.0,
        approved_amount=10000.0,
        recovered_amount=8000.0,
        outstanding_amount=2000.0,
    )
]


@router.get("/recovery-cases", response_model=list[RecoveryCaseRead])
def list_recovery_cases(current_user: dict = Depends(get_current_user)) -> list[RecoveryCaseRead]:
    return MOCK_RECOVERY_CASES


@router.post("/recovery-cases", response_model=RecoveryCaseRead, status_code=status.HTTP_201_CREATED)
def create_recovery_case(payload: RecoveryCaseCreate, current_user: dict = Depends(get_current_user)) -> RecoveryCaseRead:
    recovery = RecoveryCaseRead(
        id=f"rc-{uuid4().hex[:8]}",
        vendor_name=payload.vendor_name,
        status="DRAFT",
        expected_recovery=payload.expected_recovery,
        claimed_amount=payload.claimed_amount,
        approved_amount=payload.approved_amount,
        recovered_amount=payload.recovered_amount,
        outstanding_amount=payload.outstanding_amount,
    )
    MOCK_RECOVERY_CASES.append(recovery)
    return recovery


@router.post("/recovery-cases/{recovery_id}/approve")
def approve_recovery_case(recovery_id: str, current_user: dict = Depends(get_current_user)) -> dict:
    return {"status": "APPROVED", "recovery_id": recovery_id}


@router.post("/recovery-cases/{recovery_id}/execute")
def execute_recovery_case(recovery_id: str, current_user: dict = Depends(get_current_user)) -> dict:
    return {"status": "ACTION_SENT", "recovery_id": recovery_id}
