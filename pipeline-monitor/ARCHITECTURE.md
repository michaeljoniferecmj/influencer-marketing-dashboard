# CI/CD Pipeline Monitoring Dashboard - Architecture Document

**Target Repository**: `shuakipie87/inventory-flying`
**Date**: 2026-02-12

---

## System Overview

```
+-------------------+        +---------------------+        +------------------+
|                   |        |                     |        |                  |
|  GitHub Actions   |------->|  Pipeline Dashboard |------->|  Notification    |
|  (Workflows)      | webhook|  (Next.js App)      |  push  |  Targets         |
|                   |        |                     |        |  (Slack/Discord) |
+-------------------+        +----------+----------+        +------------------+
                                        |
        +---------------+---------------+
        |               |               |
   +----v----+   +------v------+  +-----v-----+
   | GitHub  |   |   SQLite    |  |   Vercel   |
   | REST    |   |   (Prisma)  |  |   Edge     |
   | API     |   |   History   |  |   Deploy   |
   +---------+   +-------------+  +-----------+
```

## Design Constraints

| Constraint              | Rationale                                               |
|-------------------------|---------------------------------------------------------|
| SQLite for persistence  | Zero-ops database, perfect for Vercel/single-node       |
| SSE over WebSocket      | Simpler on serverless, no persistent socket needed      |
| GitHub API as source    | Webhook for push, polling as fallback, API for backfill |
| Next.js App Router      | Server Components reduce client bundle, streaming SSR   |

## Data Flow

```
INGESTION:
  GitHub Webhook --> POST /api/webhooks/github
    --> Verify HMAC-SHA256 signature
    --> Parse event (workflow_run, workflow_job)
    --> Upsert to SQLite (Prisma)
    --> Broadcast via SSE to connected clients

QUERY:
  GET /api/pipelines --> SQLite query --> JSON response
  GET /api/metrics   --> Aggregation --> DORA metrics
  GET /api/events    --> SSE stream  --> Real-time updates
```

## Entity Relationships

```
PipelineRun 1--* Stage 1--* Step
Metric (standalone daily aggregates)
WebhookLog (audit trail)
```

## DORA Metrics Calculation

| Metric                   | Elite       | High          | Medium         | Low            |
|--------------------------|-------------|---------------|----------------|----------------|
| Deployment Frequency     | >= 1/day    | >= 1/week     | >= 1/month     | < 1/month      |
| Lead Time for Changes    | < 1 hour    | < 1 day       | < 1 week       | > 1 week       |
| Mean Time to Recovery    | < 1 hour    | < 1 day       | < 1 week       | > 1 week       |
| Change Failure Rate      | 0-5%        | 5-10%         | 10-15%         | > 15%          |

## API Routes

| Method | Endpoint | Runtime | Auth | Description |
|--------|----------|---------|------|-------------|
| GET | `/api/pipelines` | Node | Yes | List runs (paginated, filterable) |
| GET | `/api/pipelines/[id]` | Node | Yes | Run detail with stages/steps |
| POST | `/api/webhooks/github` | Edge | HMAC | Receive GitHub webhook events |
| GET | `/api/metrics` | Node | Yes | DORA metrics + daily stats |
| GET | `/api/events` | Edge | Token | SSE real-time event stream |
| GET | `/api/health` | Edge | No | System health check |

## Security

| Threat | Mitigation |
|--------|-----------|
| Fake webhook | HMAC-SHA256 verification with timing-safe compare |
| Token leakage | Tokens in env vars only, never sent to client |
| DDoS on webhook | Rate limiting (100 req/min per IP) |
| Excessive SSE | Max 50 concurrent SSE connections |

## Deployment

**Recommended**: Vercel with SQLite (dev) / Turso (production)

```
Vercel Edge Network (CDN)
  |-- Edge Functions: webhooks, SSE, badges, health
  |-- Node Functions: API routes, cron jobs
  |-- Static: JS/CSS/images
  |-- Database: Turso (libSQL edge DB)
```
