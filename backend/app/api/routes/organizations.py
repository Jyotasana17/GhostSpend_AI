from __future__ import annotations

from fastapi import APIRouter, Depends

from backend.app.core.security import get_current_user
from backend.app.schemas import OrganizationRead

router = APIRouter(tags=["organizations"])

MOCK_ORGANIZATIONS = [
    OrganizationRead(id="org-demo-001", name="Northstar Global", domain="northstar.example.com", status="active"),
    OrganizationRead(id="org-demo-002", name="Apex Retail Group", domain="apex.example.com", status="active"),
]


@router.get("/organizations", response_model=list[OrganizationRead])
def list_organizations(current_user: dict = Depends(get_current_user)) -> list[OrganizationRead]:
    return MOCK_ORGANIZATIONS
