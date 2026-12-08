# Backend (planned)

This directory is reserved for Phase 4. No FastAPI server, Supabase project, credentials, API endpoints, or database migrations have been created yet. The backend will be added only after the Android client foundation is verified.

Planned separation:

- `app/api/` — versioned REST routes.
- `app/core/` — settings, auth, and security.
- `app/schemas/` — Pydantic request/response models.
- `app/services/` — timetable, planner, and storage services.
- `app/scheduler/` — deterministic availability and conflict logic.
- `app/ai/` — server-side model clients and structured extraction.
- `migrations/` — SQL migrations and RLS policies.
