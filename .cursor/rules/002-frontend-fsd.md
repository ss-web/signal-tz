# Frontend architecture (FSD)

## Required structure

Use Feature-Sliced Design layers under `apps/web/src/`:

- `app/`: Next.js routing + providers
- `shared/`: cross-cutting utilities (api client, config, ui-kit wiring)
- `entities/`: domain entities (types + entity UI)
- `features/`: user actions (forms, mutations, business rules)
- `widgets/`: page sections composed from features/entities/shared

## Rules of thumb

- **No direct cross-imports** from `widgets` into `features`/`entities`.
- `shared` must not depend on higher layers.
- Keep data fetching in **features** or **shared/api**, and wire it via TanStack Query.
- Forms must use **React Hook Form** + schema validation.
