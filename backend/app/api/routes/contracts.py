from __future__ import annotations

from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter, Depends, status

from backend.app.core.security import get_current_user
from backend.app.schemas import VendorRead

router = APIRouter(tags=["contracts"])

MOCK_CONTRACTS = [
    {
        "id": "ctr-001",
        "contract_number": "MSA-2026-18",
        "name": "Microsoft Enterprise Agreement",
        "vendor_name": "Microsoft Corporation",
        "start_date": datetime(2026, 1, 1),
        "end_date": datetime(2026, 12, 31),
        "contract_value": 120000.0,
        "currency": "USD",
    }
]


@router.get("/contracts")
def list_contracts(current_user: dict = Depends(get_current_user)) -> list[dict]:
    return MOCK_CONTRACTS


@router.post("/contracts", status_code=status.HTTP_201_CREATED)
def create_contract(payload: dict, current_user: dict = Depends(get_current_user)) -> dict:
    contract = {
        "id": f"ctr-{uuid4().hex[:8]}",
        "contract_number": payload.get("contract_number", "AUTO-0001"),
        "name": payload.get("name", "New contract"),
        "vendor_name": payload.get("vendor_name", "Unknown vendor"),
        "start_date": payload.get("start_date"),
        "end_date": payload.get("end_date"),
        "contract_value": payload.get("contract_value", 0.0),
        "currency": payload.get("currency", "USD"),
    }
    MOCK_CONTRACTS.append(contract)
    return contract
