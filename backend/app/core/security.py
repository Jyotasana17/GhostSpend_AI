from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Any, Dict

from fastapi import HTTPException, Security, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError, jwt
from passlib.context import CryptContext

from backend.app.core.config import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(password: str, hashed_password: str) -> bool:
    return pwd_context.verify(password, hashed_password)


def create_token(subject: str, *, expires_delta: timedelta, token_type: str, **extra_claims: Any) -> str:
    claims: Dict[str, Any] = {"sub": subject, "type": token_type}
    claims.update(extra_claims)
    now = datetime.now(timezone.utc)
    expire = now + expires_delta
    claims["exp"] = expire
    claims["iat"] = now
    return jwt.encode(claims, settings.jwt_secret, algorithm=settings.algorithm)


def create_access_token(user_id: str, **extra_claims: Any) -> str:
    return create_token(
        user_id,
        expires_delta=timedelta(minutes=settings.access_token_expire_minutes),
        token_type="access",
        **extra_claims,
    )


def create_refresh_token(user_id: str, **extra_claims: Any) -> str:
    return create_token(
        user_id,
        expires_delta=timedelta(days=settings.refresh_token_expire_days),
        token_type="refresh",
        **extra_claims,
    )


def decode_token(token: str) -> Dict[str, Any]:
    try:
        return jwt.decode(token, settings.jwt_secret, algorithms=[settings.algorithm])
    except JWTError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token") from exc


def get_current_user(credentials: HTTPAuthorizationCredentials = Security(security)) -> Dict[str, Any]:
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")

    token = credentials.credentials
    payload = decode_token(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token payload")
    return {
        "id": user_id,
        "token_type": payload.get("type", "access"),
        "role": payload.get("role"),
        "permissions": payload.get("permissions", []),
        "organization_id": payload.get("organization_id"),
    }


def require_roles(*roles: str):
    def dependency(current_user: Dict[str, Any] = Security(get_current_user)) -> Dict[str, Any]:
        user_role = current_user.get("role")
        if user_role not in roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="User role missing required authorization")
        return current_user

    return dependency


def require_permission(permission_name: str):
    def dependency(current_user: Dict[str, Any] = Security(get_current_user)) -> Dict[str, Any]:
        permissions = current_user.get("permissions", [])
        if permission_name not in permissions:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Permission denied")
        return current_user

    return dependency
