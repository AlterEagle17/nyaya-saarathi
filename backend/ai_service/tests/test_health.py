"""Health and foundation route tests for the AI Service."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_ai_service_health_ok() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["version"] == "0.1.0"
    assert "timestamp" in body


def test_ai_service_root_ok() -> None:
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["health"] == "/api/v1/health"


def test_ai_service_stubs_return_501() -> None:
    for path in (
        "/api/v1/chat",
        "/api/v1/classify",
        "/api/v1/document-analysis",
        "/api/v1/timeline",
    ):
        assert client.post(path).status_code == 501
