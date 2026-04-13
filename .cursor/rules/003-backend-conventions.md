# Backend conventions (NestJS + Prisma)

## API shape

- REST under `/api/*`
- Health / readiness: add `/health` when relevant
- Metrics: expose Prometheus at `/metrics`

## Data access

- Use `PrismaService` as the only DB entry point.
- Keep services thin and deterministic; controllers should be minimal glue.

## Observability

- Every scenario run should:
  - increment a Prometheus metric with `type` + `status`
  - emit structured logs including `scenarioType`
  - capture exception in Sentry for error scenarios (when DSN configured)
