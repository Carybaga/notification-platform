# Notification Platform

Multi-channel notification platform (course project).

## Overview

Centralized service for sending notifications via Email, SMS, and Push:
- configurable delivery strategies
- asynchronous delivery via message queue
- retries with exponential backoff
- idempotency protection (`Idempotency-Key`)
- dead-letter queue (DLQ)

## Tech Stack

- **Backend:** Python, FastAPI, SQLAlchemy, Alembic
- **Queue:** Redis + worker
- **Database:** PostgreSQL (SQLite for local demo)
- **Frontend:** React, Vite
- **Infra:** Docker Compose

## Architecture

See [docs/architecture.md](docs/architecture.md).

## Team

| Member | Role |
|---|---|
| Beisembayev Abylaikhan | Backend Core |
| Karshalova Aruzhan | Workers & Providers |
| Repetiyev Fedor | Frontend & Infra |

## How to run

Backend:
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000