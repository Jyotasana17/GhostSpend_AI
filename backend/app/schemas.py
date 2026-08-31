from __future__ import annotations

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class AuthPayload(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)


class UserRead(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    organization_id: str | None = None
    is_active: bool = True

    model_config = ConfigDict(from_attributes=True)


class OrganizationRead(BaseModel):
    id: str
    name: str
    domain: str | None = None
    status: str = "active"

    model_config = ConfigDict(from_attributes=True)


class VendorCreate(BaseModel):
    name: str
    normalized_name: str | None = None
    category: str | None = None
    vendor_identifier: str | None = None


class VendorRead(BaseModel):
    id: str
    name: str
    normalized_name: str | None = None
    category: str | None = None
    vendor_identifier: str | None = None
    status: str = "active"

    model_config = ConfigDict(from_attributes=True)


class FindingEvidenceRead(BaseModel):
    id: str
    source: str
    reference: str
    calculation: str | None = None
    contract_clause: str | None = None
    agent_reasoning: str | None = None
    confidence: float = 0.0
    created_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)


class FindingRead(BaseModel):
    id: str
    title: str
    category: str
    severity: str = "medium"
    status: str = "DETECTED"
    expected_recovery: float = 0.0
    confidence: float = 0.0
    agent_name: str | None = None
    description: str | None = None
    evidence: list[FindingEvidenceRead] = []

    model_config = ConfigDict(from_attributes=True)


class RecoveryCaseCreate(BaseModel):
    vendor_name: str
    finding_id: str | None = None
    expected_recovery: float = 0.0
    claimed_amount: float = 0.0
    approved_amount: float = 0.0
    recovered_amount: float = 0.0
    outstanding_amount: float = 0.0


class RecoveryCaseRead(BaseModel):
    id: str
    vendor_name: str
    status: str = "DRAFT"
    expected_recovery: float = 0.0
    claimed_amount: float = 0.0
    approved_amount: float = 0.0
    recovered_amount: float = 0.0
    outstanding_amount: float = 0.0

    model_config = ConfigDict(from_attributes=True)


class AuditRunCreate(BaseModel):
    name: str
    run_type: str = "daily"
    status: str = "QUEUED"


class AuditRunRead(BaseModel):
    id: str
    name: str
    run_type: str
    status: str = "QUEUED"
    result_summary: str | None = None
    started_at: datetime | None = None
    completed_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)


class UploadRequest(BaseModel):
    file_name: str
    file_size_bytes: int = 0
    csv_text: str | None = None


class UploadResponse(BaseModel):
    upload_id: str
    status: Literal["QUEUED", "RUNNING", "COMPLETED", "FAILED"] = "QUEUED"
    message: str = "File accepted for processing"


class AuditResponse(BaseModel):
    audit_id: str
    status: Literal["QUEUED", "RUNNING", "COMPLETED", "FAILED"] = "QUEUED"
    findings: list[FindingRead] = []
    total_savings_opportunity: float = 0.0
    message: str = "Audit started"


class NotificationRead(BaseModel):
    id: str
    event_type: str
    channel: str
    payload: dict[str, Any] | None = None
    is_read: bool = False

    model_config = ConfigDict(from_attributes=True)


class IntegrationConnectionRead(BaseModel):
    id: str
    provider: str
    account_name: str | None = None
    status: str = "disconnected"

    model_config = ConfigDict(from_attributes=True)
