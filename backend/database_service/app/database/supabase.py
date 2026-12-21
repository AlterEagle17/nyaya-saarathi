"""Supabase client factory for server-side Database Service operations."""

from functools import lru_cache

from supabase import Client, create_client

from app.core.config import get_settings


@lru_cache
def get_supabase_admin_client() -> Client:
    """Create and cache a privileged server-only Supabase client.

    Raises RuntimeError when SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing.
    This client bypasses RLS; authorize every caller before invoking queries.
    """
    settings = get_settings()
    if not settings.supabase_configured:
        raise RuntimeError(
            "Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
        )
    return create_client(settings.supabase_url, settings.supabase_service_role_key)
