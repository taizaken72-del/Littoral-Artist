---
name: Orval codegen behavior
description: Non-obvious quirks of the OpenAPI→zod/react-query codegen in this monorepo
---

# Orval codegen quirks

- Orval generates a zod schema for an operation's **request body** and for **200** responses, but **not** for `201` responses. A POST that only returns `201` yields just `CreateXBody` — no `CreateXResponse` zod. Don't import a response schema that won't exist; either return the DB row directly (Drizzle types it) or add a `200`.
- Generated array-response schemas are named `<OperationId>ResponseItem` + `<OperationId>Response` (e.g. a GET listing → `ListSubmissionsResponseItem`). Removing the GET path removes those names — update any server route that imported them.
- Run `pnpm --filter @workspace/api-spec run codegen` after any `openapi.yaml` change; it also runs `typecheck:libs`.

**Why:** Wired a server route to a non-existent `CreateSubmissionResponse` / removed-GET schemas and hit build breaks.
**How to apply:** Before importing a generated schema, grep `lib/api-zod/src/generated/api.ts` for the exact export name.
