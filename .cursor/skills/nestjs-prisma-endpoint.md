---
name: nestjs-prisma-endpoint
description: Add a new NestJS endpoint backed by Prisma with validation + Swagger.
when_to_use:
  - You need to add a new REST endpoint to apps/api.
inputs:
  - route: string
  - method: GET|POST|PUT|DELETE
  - dtoFields: object
  - prismaModel: string
---

## Steps

1. Add/extend DTO under `apps/api/src/<module>/dto/` using `class-validator`.
2. Implement service method (no controller logic).
3. Controller: minimal glue, annotate with `@ApiTags`.
4. Add metrics/logging tags where useful.
5. Ensure Swagger updates at `/api`.
