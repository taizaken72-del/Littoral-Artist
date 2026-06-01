---
name: Submission delivery semantics
description: How POST /submissions guarantees the artist is notified "no matter what" without duplicate notifications.
---

# Submission "no matter what" delivery

The form submission flow must always reach the artist even if the DB write fails,
while never sending a duplicate notification.

## Rule
`POST /submissions` branches on durability, not on a single try/catch:

- **DB insert succeeds** → return `201` with the row; email is **fire-and-forget**
  (`void notifyByEmail`). The row is durable and visible on the admin page, so a
  dropped email is recoverable — no need to block the response.
- **DB insert fails** → email is now the *only* delivery path, so **await** it.
  - email sent → `202 { persisted:false, notified:true }`
  - email failed → `500`
- `notifyByEmail` returns a boolean so the handler can choose 202 vs 500.

## Why
- The frontend forms (custom-order.tsx, viewing.tsx) only fire their `mailto:`
  fallback when the API call **throws** (non-2xx). Returning `202` (a success)
  on the DB-fail-but-emailed path stops the client from opening a second
  notification — this was the duplicate-notification bug an earlier 500-on-fail
  version caused.
- Returning `500` only when *both* DB and email fail makes the mailto a true
  last resort and keeps status codes honest.

## How to apply
- Keep 201/202/500 all documented in `lib/api-spec/openapi.yaml` (202 →
  `SubmissionAccepted` schema) and regenerate codegen after any change.
- A durable outbox/queue was deliberately rejected as over-engineering for this
  small site; the DB row + awaited-email + client mailto fallback is the agreed
  reliability ceiling.
