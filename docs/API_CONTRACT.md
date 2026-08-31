# GhostSpend API Contract

## Overview

GhostSpend exposes a backend API that the frontend consumes at `http://localhost:8000/api/v1` in local development. All requests containing sensitive financial payloads should be sent through the GhostSpend backend, not directly to browser-exposed AI providers.

## Authentication

Use a bearer token in the `Authorization` header.

```http
Authorization: Bearer <token>
```

### Login

`POST /api/v1/auth/login`

Request:

```json
{
  "email": "demo@ghostspend.ai",
  "password": "Password1!"
}
```

Response:

```json
{
  "access_token": "<jwt>",
  "refresh_token": "<jwt>",
  "token_type": "bearer"
}
```

## Core endpoints

### Organizations
- `GET /api/v1/organizations`
- `GET /api/v1/users`
- `POST /api/v1/users`

### Vendors
- `GET /api/v1/vendors`
- `POST /api/v1/vendors`

### Contracts
- `GET /api/v1/contracts`
- `POST /api/v1/contracts`

### Uploads
- `POST /api/v1/uploads`
- `GET /api/v1/uploads/{id}`

### Audits
- `POST /api/v1/audits`
- `GET /api/v1/audits/{id}`

### Findings
- `GET /api/v1/findings`
- `GET /api/v1/findings/{id}`
- `POST /api/v1/findings/{id}/approve`
- `POST /api/v1/findings/{id}/reject`

### Recovery
- `GET /api/v1/recovery-cases`
- `POST /api/v1/recovery-cases`
- `POST /api/v1/recovery-cases/{id}/approve`
- `POST /api/v1/recovery-cases/{id}/execute`

### Notifications
- `GET /api/v1/notifications`

### Integrations
- `GET /api/v1/integrations`
- `POST /api/v1/integrations/{provider}/connect`

## Error format

```json
{
  "detail": "Authentication required"
}
```

## Pagination

The backend is structured for paginated responses in production. Current demo routes return simple arrays for the initial backend scaffold.

## OpenAPI

FastAPI auto-generates OpenAPI docs at:

- `http://localhost:8000/docs`
- `http://localhost:8000/redoc`

## Security notes

- Server-side secrets stay in environment variables or secret managers.
- Browser code never emits provider keys directly.
- Tenant isolation and RBAC checks are enforced server-side.
- Financial calculations use decimal-safe logic in backend services.
