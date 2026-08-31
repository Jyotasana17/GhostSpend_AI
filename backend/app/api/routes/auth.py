from __future__ import annotations

from datetime import timedelta
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials

from backend.app.core.config import settings
from backend.app.core.security import create_access_token, create_refresh_token, decode_token, get_current_user
from backend.app.schemas import AuthPayload, Token, UserRead

router = APIRouter(prefix="/auth", tags=["auth"])

MOCK_USERS = {
    "demo@ghostspend.ai": {
        "id": "user-demo-001",
        "email": "demo@ghostspend.ai",
        "full_name": "Demo Finance Lead",
        "password_hash": "$2b$12$gdabUifkqzP50O239zxE7uIn3uS1pFLyOCj3bcIshYbA6LXBIPiMi",
        "role": "Finance Manager",
        "permissions": ["view_spend", "run_audits", "approve_recovery", "manage_users"],
        "organization_id": "org-demo-001",
    }
}


@router.post("/login", response_model=Token)
def login(payload: AuthPayload) -> Token:
    user = MOCK_USERS.get(payload.email)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    from backend.app.core.security import verify_password

    if not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    access = create_access_token(
        user["id"],
        role=user["role"],
        permissions=user["permissions"],
        organization_id=user["organization_id"],
    )
    refresh = create_refresh_token(
        user["id"],
        role=user["role"],
        permissions=user["permissions"],
        organization_id=user["organization_id"],
    )
    return Token(access_token=access, refresh_token=refresh)


@router.post("/refresh", response_model=Token)
def refresh_token(payload: dict) -> Token:
    refresh = payload.get("refresh_token")
    if not refresh:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="refresh_token is required")
    token_data = decode_token(refresh)
    if token_data.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token required")
    user_id = token_data.get("sub")
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")
    for user in MOCK_USERS.values():
        if user["id"] == user_id:
            return Token(
                access_token=create_access_token(user["id"], role=user["role"], permissions=user["permissions"], organization_id=user["organization_id"]),
                refresh_token=create_refresh_token(user["id"], role=user["role"], permissions=user["permissions"], organization_id=user["organization_id"]),
            )
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unknown user for refresh token")


@router.get("/me", response_model=UserRead)
def get_current_user_profile(current_user: dict = Depends(get_current_user)) -> UserRead:
    user = next((value for value in MOCK_USERS.values() if value["id"] == current_user["id"]), None)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return UserRead(
        id=user["id"],
        email=user["email"],
        full_name=user["full_name"],
        role=user["role"],
        organization_id=user["organization_id"],
        is_active=True,
    )
