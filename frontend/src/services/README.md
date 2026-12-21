# Services (`src/services`)

Reserved for typed API and service communication modules (for example: server-only client for the FastAPI AI service, Supabase data access wrappers, and notification dispatchers).

Security note: Any client calling the FastAPI service with `AI_SERVICE_SECRET_KEY` must remain server-only.
