# Common Response & Error Envelopes

## Health Response (Implemented in Both Services)

```json
{
  "status": "ok",
  "service": "Nyaya Saarathi AI Service",
  "environment": "development",
  "version": "0.1.0",
  "timestamp": "2026-12-21T00:00:00+00:00"
}
```

For `database_service`, the health response also includes a non-fabricating `supabase_configured` boolean indicating whether `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are present in the environment (it does **not** claim an active database connection has been verified).

## Stubbed Endpoint Response (`501 Not Implemented`)

```json
{
  "detail": "<Endpoint name> is not implemented in this repository foundation."
}
```

## Planned Standard Error Envelope

When feature implementation begins, both services should converge on a consistent error payload:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable summary.",
    "details": {}
  },
  "request_id": "optional-correlation-id"
}
```
