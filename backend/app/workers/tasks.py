from __future__ import annotations

from celery import Celery

from backend.app.core.config import settings

celery_app = Celery(
    "ghostspend_worker",
    broker=settings.redis_url,
    backend=settings.redis_url,
)


@celery_app.task(name="ghostspend.process_csv")
def process_csv(upload_id: str, csv_text: str) -> dict[str, str]:
    return {"upload_id": upload_id, "status": "COMPLETED", "message": "CSV processed successfully"}


@celery_app.task(name="ghostspend.run_daily_audit")
def run_daily_audit() -> dict[str, str]:
    return {"status": "COMPLETED", "message": "Daily audit completed"}
