"""Smoke tests for the FastAPI health endpoint and stubbed v1 routes."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert "service" in payload
    assert "version" in payload
    assert "timestamp" in payload


def test_stubbed_ai_endpoints_return_501() -> None:
    for path in (
        "/api/v1/chat",
        "/api/v1/classify",
        "/api/v1/document-analysis",
        "/api/v1/timeline",
    ):
        response = client.post(path)
        assert response.status_code == 501
