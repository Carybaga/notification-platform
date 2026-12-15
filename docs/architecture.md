# Architecture Overview

## Components
- API Gateway
- Notification Service (core)
- Message Queue (Redis + Celery)
- Worker Pool (Email/SMS/Push providers)
- PostgreSQL (templates, logs, statuses)
- Redis (idempotency, rate limiting, cache)

## Flows
1. Success: POST /notifications → queue → worker → provider → status SENT
2. Retry: provider error → attempts++ → retry with backoff → DLQ after max retries
3. Fallback: failed channel → fallback channel from delivery policies