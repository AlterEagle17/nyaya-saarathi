"""Configuration and health tests for the Database & Business API Service."""

from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import app

client = TestClient(app)


def test_database_service_health_ok() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["version"] == "0.1.0"
    assert "supabase_configured" in body
    assert isinstance(body["supabase_configured"], bool)


def test_settings_supabase_configured_flag() -> None:
    empty = Settings(supabase_url="", supabase_service_role_key="")
    assert empty.supabase_configured is False

    partial = Settings(supabase_url="https://example.supabase.co", supabase_service_role_key="")
    assert partial.supabase_configured is False

    full = Settings(
        supabase_url="https://example.supabase.co",
        supabase_service_role_key="dummy-key",
    )
    assert full.supabase_configured is True


def test_database_service_stubs_return_501() -> None:
    for path in (
        "/api/v1/users",
        "/api/v1/advocates",
        "/api/v1/requests",
        "/api/v1/cases",
        "/api/v1/documents",
        "/api/v1/notifications",
    ):
        assert client.get(path).status_code == 501
