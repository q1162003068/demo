# Distributed Project Structure

## Directory layout

```text
.
├── apps/
│   └── api-gateway/          # Unified entry for clients
├── services/
│   ├── user-service/         # User domain
│   ├── order-service/        # Order domain
│   └── inventory-service/    # Inventory domain
├── packages/
│   └── shared/               # Shared HTTP helpers
├── scripts/                  # Local orchestration scripts
├── deploy/                   # Container deployment files
└── docs/                     # Architecture documentation
```

## Service responsibilities

- `api-gateway`: exposes a single access layer and forwards requests to backend services.
- `user-service`: manages user data and provides a sample write API.
- `order-service`: manages order queries.
- `inventory-service`: manages stock queries.
- `packages/shared`: stores common response and request helpers to reduce duplication.

## Suggested evolution path

1. Add a dedicated config center or service registry.
2. Replace in-memory sample data with actual databases per service.
3. Introduce asynchronous communication through a message broker.
4. Add tracing, metrics, and centralized logging.
5. Split deployment into Kubernetes manifests or Helm charts when needed.
