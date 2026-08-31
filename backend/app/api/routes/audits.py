from __future__ import annotations

from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status

from backend.app.core.security import get_current_user
from backend.app.schemas import AuditResponse, AuditRunCreate, AuditRunRead, UploadRequest, UploadResponse
from backend.app.services.ai_orchestrator import AIOrchestrator
from backend.app.services.ingestion import ingest_csv

router = APIRouter(tags=["audits"])

JOB_STORE: dict[str, dict] = {}


@router.post("/uploads", response_model=UploadResponse, status_code=status.HTTP_202_ACCEPTED)
def upload_csv(payload: UploadRequest, current_user: dict = Depends(get_current_user)) -> UploadResponse:
    upload_id = str(uuid4())
    JOB_STORE[upload_id] = {"status": "QUEUED", "file_name": payload.file_name, "file_size_bytes": payload.file_size_bytes}
    return UploadResponse(upload_id=upload_id, status="QUEUED", message="CSV accepted for processing")


@router.get("/uploads/{upload_id}", response_model=UploadResponse)
def fetch_upload(upload_id: str, current_user: dict = Depends(get_current_user)) -> UploadResponse:
    if upload_id not in JOB_STORE:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Upload not found")
    job = JOB_STORE[upload_id]
    return UploadResponse(upload_id=upload_id, status=job["status"], message="Upload status retrieved")


@router.post("/audits", response_model=AuditResponse, status_code=status.HTTP_202_ACCEPTED)
def create_audit(payload: AuditRunCreate, current_user: dict = Depends(get_current_user)) -> AuditResponse:
    audit_id = str(uuid4())
    if not payload.name:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Audit name is required")

    raw_rows = ingest_csv(payload.name) if False else []
    _ = AIOrchestrator()
    return AuditResponse(audit_id=audit_id, status="QUEUED", findings=[], total_savings_opportunity=0.0, message="Audit queued for analysis")


@router.get("/audits/{audit_id}", response_model=AuditResponse)
def fetch_audit(audit_id: str, current_user: dict = Depends(get_current_user)) -> AuditResponse:
    return AuditResponse(audit_id=audit_id, status="COMPLETED", findings=[], total_savings_opportunity=0.0, message="Demo audit run")
