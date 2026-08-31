from __future__ import annotations

from fastapi.testclient import TestClient

from backend.app.main import app

client = TestClient(app)


def test_health_check() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_login_success() -> None:
    response = client.post("/api/v1/auth/login", json={"email": "demo@ghostspend.ai", "password": "Password1!"})
    assert response.status_code == 200
    payload = response.json()
    assert payload["access_token"]
    assert payload["refresh_token"]


def test_vendor_list_requires_auth() -> None:
    response = client.get("/api/v1/vendors")
    assert response.status_code == 401


def test_vendor_list_with_auth() -> None:
    login = client.post("/api/v1/auth/login", json={"email": "demo@ghostspend.ai", "password": "Password1!"})
    token = login.json()["access_token"]
    response = client.get("/api/v1/vendors", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    assert len(response.json()) >= 1
