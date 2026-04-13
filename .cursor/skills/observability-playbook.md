---
name: observability-playbook
description: Add/verify metrics, logs, Grafana panels, and Sentry capture for a scenario.
when_to_use:
  - You added a new scenario type and need it visible in Grafana/Loki/Prometheus.
  - You need a concrete verification walkthrough for observability.
inputs:
  - scenarioType: string
  - expectedSignal: metrics|logs|sentry|all
---

## Steps

1. Ensure the backend scenario emits:
   - Prometheus counter increment with labels `type` and `status`
   - at least one structured log line containing `scenarioType`
   - `Sentry.captureException()` on failures (if `SENTRY_DSN` configured)
2. Add/adjust Prometheus scrape config if the metrics path/port changed.
3. Update `infra/grafana/dashboards/signal-lab.json`:
   - add one panel for the new `scenarioType` (rate + p95 duration if relevant)
   - add (or keep) a Loki logs panel with `{job="signal-lab-api"}`
4. Run verification:
   - call `POST /api/scenarios` with the scenarioType
   - open `/metrics` and confirm the counter changed
   - open Grafana dashboard and confirm panels update
   - open Explore → Loki and filter by `scenarioType`
