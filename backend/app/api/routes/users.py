from __future__ import annotations

from uuid import uuid4

from fastapi import APIRouter, Depends, status

from backend.app.core.security import get_current_user
from backend.app.schemas import UserRead

router = APIRouter(tags=["users"])

MOCK_USERS = [
    UserRead(id="user-demo-001", email="demo@ghostspend.ai", full_name="Demo Finance Lead", role="Finance Manager", organization_id="org-demo-001", is_active=True),
    UserRead(id="user-002", email="analyst@ghostspend.ai", full_name="Ops Analyst", role="Analyst", organization_id="org-demo-001", is_active=True),
]


@router.get("/users", response_model=list[UserRead])
def list_users(current_user: dict = Depends(get_current_user)) -> list[UserRead]:
    return MOCK_USERS


@router.post("/users", response_model=UserRead, status_code=status.HTTP_201_CREATED)
def create_user(payload: dict, current_user: dict = Depends(get_current_user)) -> UserRead:
    user = UserRead(
        id=f"user-{uuid4().hex[:8]}",
        email=str(payload.get("email", "new-user@example.com")),
        full_name=str(payload.get("full_name", "New User")),
        role=str(payload.get("role", "Analyst")),
        organization_id=str(payload.get("organization_id", "org-demo-001")),
        is_active=True,
    )
    MOCK_USERS.append(user)
    return user
