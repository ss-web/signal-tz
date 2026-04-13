---
name: fsd-slice-generator
description: Create a new FSD slice (feature/widget/entity) in apps/web with correct imports.
when_to_use:
  - You need to add a new UI block or capability to the Signal Lab frontend.
inputs:
  - layer: shared|entities|features|widgets
  - sliceName: string
  - purpose: string
---

## Output checklist

- Create directories under `apps/web/src/<layer>/<sliceName>/`.
- Add `ui/` and (if needed) `model/` and `api/` folders.
- Export a single main component from `ui/`.
- Use shadcn/ui primitives (`src/components/ui/*`) for base UI.
- Data fetching must use TanStack Query; forms must use RHF (+ schema).
