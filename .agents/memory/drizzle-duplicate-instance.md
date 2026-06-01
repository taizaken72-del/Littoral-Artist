---
name: Drizzle duplicate-instance type clash in pnpm monorepo
description: Why importing drizzle query helpers in an artifact can break typecheck, and the fix.
---

# Drizzle duplicate-instance type clash

In this pnpm monorepo, `drizzle-orm` resolves to two distinct pnpm instances (e.g. plain `drizzle-orm@x` vs `drizzle-orm@x_@types+pg+pg`). If an artifact/server imports a query helper (`desc`, `eq`, `and`, `sql`, …) directly from `drizzle-orm` and passes it columns/tables coming from `@workspace/db`, typecheck fails with errors like `SQL<unknown> not assignable` / `private property 'shouldInlineParams'` / `Column<...> config is protected`.

**Why:** the two instances have separate (incompatible) type declarations for the same classes.

**How to apply:** re-export the helpers from `@workspace/db` (`export { eq, desc, asc, and, or, sql } from "drizzle-orm";`) and import them from `@workspace/db` in consumers, so everything uses the **same** drizzle instance that defines the column/table types. Don't import drizzle helpers straight from `drizzle-orm` in artifact/server code.
