# Signal Lab

Observability playground: run UI scenarios and see signals in **Prometheus**, **Grafana**, **Loki**, and **Sentry**.

## Prerequisites

- Docker Desktop with `docker compose`
- Node.js (only needed if you run without Docker)

## Run

```bash
docker compose up -d --build
```

UI: `http://localhost:3000`  
API (Swagger): `http://localhost:3001/api`

## Stop

```bash
docker compose down -v
```

## Ports

- **Web**: `3000`
- **API**: `3001`
- **Grafana**: `3002` (admin/admin, anonymous enabled)
- **Prometheus**: `9090`
- **Loki**: `3100` (note: `/` may return 404; use `/ready` or Grafana Explore)
- **PostgreSQL**: `5432` (signal/signal, db `signal_lab`)

## Verification walkthrough (15 minutes)

1. Open the UI at `http://localhost:3000`.
2. Click **Run** with `system_error`.
3. Verify **Prometheus metrics**:
   - open `http://localhost:3001/metrics`
   - search for `signal_lab_scenario_runs_total`
4. Verify **Grafana dashboard**:
   - open `http://localhost:3002`
   - open dashboard **Signal Lab** (folder “Signal Lab”)
5. Verify **Loki logs**:
   - in Grafana → Explore → datasource **Loki**
   - query `{job="signal-lab-api"}`
   - (optional) Loki health: `http://localhost:3100/ready`
6. Verify **Sentry** (optional but supported):
   - set `SENTRY_DSN` env (see below)
   - run `system_error` again; it will be captured via `Sentry.captureException()`

## Sentry configuration

The stack supports Sentry via `SENTRY_DSN` passed to the API container.

Example (PowerShell):

```powershell
$env:SENTRY_DSN="https://<key>@o0.ingest.sentry.io/<project>"
docker compose up -d --build
```

## Changing database credentials (local vs Docker)

- **Docker Compose** uses `.env` at repo root (see `.env.example`) to set `POSTGRES_USER/POSTGRES_PASSWORD/POSTGRES_DB`, and builds `DATABASE_URL` for the API automatically.
- **Local API run** uses `apps/api/.env` (loaded by Nest) for `DATABASE_URL`.

## Repo structure

- `apps/web`: Next.js (App Router) + shadcn/ui + Tailwind + TanStack Query + React Hook Form (FSD)
- `apps/api`: NestJS + Prisma + PostgreSQL
- `infra/`: Prometheus, Grafana provisioning + dashboards, Loki, Promtail
- `.cursor/`: rules/skills/commands/hooks (AI layer)
