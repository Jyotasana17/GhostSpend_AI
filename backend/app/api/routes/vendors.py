from __future__ import annotations

from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status

from backend.app.core.security import get_current_user
from backend.app.schemas import VendorCreate, VendorRead

router = APIRouter(tags=["vendors"])

MOCK_VENDORS: list[VendorRead] = [
    VendorRead(id="ven-001", name="Microsoft Corporation", normalized_name="microsoft", category="SaaS", vendor_identifier="MSFT"),
    VendorRead(id="ven-002", name="Amazon Web Services", normalized_name="amazon web services", category="Cloud", vendor_identifier="AWS"),
]


@router.get("/vendors", response_model=list[VendorRead])
def list_vendors(current_user: dict = Depends(get_current_user)) -> list[VendorRead]:
    return MOCK_VENDORS


@router.post("/vendors", response_model=VendorRead, status_code=status.HTTP_201_CREATED)
def create_vendor(payload: VendorCreate, current_user: dict = Depends(get_current_user)) -> VendorRead:
    vendor = VendorRead(
        id=f"ven-{uuid4().hex[:8]}",
        name=payload.name,
        normalized_name=payload.normalized_name or payload.name.lower(),
        category=payload.category,
        vendor_identifier=payload.vendor_identifier,
        status="active",
    )
    MOCK_VENDORS.append(vendor)
    return vendor
