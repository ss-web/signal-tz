# Stack guardrails

## Non-negotiable stack

- **Frontend**: Next.js (App Router), shadcn/ui, Tailwind CSS, TanStack Query, React Hook Form
- **Backend**: NestJS
- **Data**: PostgreSQL + Prisma
- **Observability**: Prometheus + Grafana + Loki + Sentry
- **Infra**: Docker Compose (one command to run everything)

## Constraints

- Do not replace technologies above unless there is a documented, strong reason.
- Prefer small, composable modules over “one big file”.
- Keep DX “demo-able in 15 minutes”: sensible defaults, clear ports, stable URLs.
