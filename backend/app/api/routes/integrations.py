from __future__ import annotations

from fastapi import APIRouter, Depends

from backend.app.core.security import get_current_user
from backend.app.schemas import IntegrationConnectionRead

router = APIRouter(tags=["integrations"])

MOCK_CONNECTIONS: list[IntegrationConnectionRead] = [
    IntegrationConnectionRead(id="int-001", provider="aws", account_name="Prod Billing", status="connected"),
    IntegrationConnectionRead(id="int-002", provider="slack", account_name="Spend Ops", status="disconnected"),
]


@router.get("/integrations", response_model=list[IntegrationConnectionRead])
def list_integrations(current_user: dict = Depends(get_current_user)) -> list[IntegrationConnectionRead]:
    return MOCK_CONNECTIONS


@router.post("/integrations/{provider}/connect", response_model=IntegrationConnectionRead)
def connect_integration(provider: str, current_user: dict = Depends(get_current_user)) -> IntegrationConnectionRead:
    connection = IntegrationConnectionRead(id=f"int-{provider}", provider=provider, account_name=f"{provider.upper()} account", status="connected")
    MOCK_CONNECTIONS.append(connection)
    return connection
