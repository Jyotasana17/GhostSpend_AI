from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.routes.auth import router as auth_router
from backend.app.api.routes.organizations import router as organization_router
from backend.app.api.routes.users import router as users_router
from backend.app.api.routes.vendors import router as vendor_router
from backend.app.api.routes.contracts import router as contract_router
from backend.app.api.routes.audits import router as audits_router
from backend.app.api.routes.findings import router as findings_router
from backend.app.api.routes.recovery import router as recovery_router
from backend.app.api.routes.notifications import router as notifications_router
from backend.app.api.routes.integrations import router as integrations_router
from backend.app.core.config import settings
from backend.app.db import create_db_and_tables

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description=(
        "GhostSpend AI production backend for enterprise spend intelligence, SLA analysis, "
        "RBAC, recovery workflows, and background processing."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)


@app.on_event("startup")
def on_startup() -> None:
    create_db_and_tables()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": settings.app_name}


@app.get("/ready")
def readiness() -> dict[str, str]:
    return {"status": "ready", "database": "configured", "redis": "configured"}


app.include_router(auth_router, prefix="/api/v1")
app.include_router(organization_router, prefix="/api/v1")
app.include_router(users_router, prefix="/api/v1")
app.include_router(vendor_router, prefix="/api/v1")
app.include_router(contract_router, prefix="/api/v1")
app.include_router(audits_router, prefix="/api/v1")
app.include_router(findings_router, prefix="/api/v1")
app.include_router(recovery_router, prefix="/api/v1")
app.include_router(notifications_router, prefix="/api/v1")
app.include_router(integrations_router, prefix="/api/v1")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.app.main:app", reload=settings.debug, host="0.0.0.0", port=8000)
