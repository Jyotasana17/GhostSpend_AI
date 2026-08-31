from __future__ import annotations

from uuid import uuid4

from fastapi import APIRouter, Depends

from backend.app.core.security import get_current_user
from backend.app.schemas import NotificationRead

router = APIRouter(tags=["notifications"])

MOCK_NOTIFICATIONS: list[NotificationRead] = [
    NotificationRead(
        id="notif-001",
        event_type="approval_required",
        channel="email",
        payload={"message": "Finance Manager approval is required for a recovery case."},
        is_read=False,
    )
]


@router.get("/notifications", response_model=list[NotificationRead])
def list_notifications(current_user: dict = Depends(get_current_user)) -> list[NotificationRead]:
    return MOCK_NOTIFICATIONS
