---
name: Replit Mail for free transactional email
description: How to send notification emails for free via Replit's managed mailer, no API key or connector.
---

# Replit Mail

For "email myself / notify the owner" features, prefer Replit Mail over Resend/SendGrid/etc. It is free and needs **no API key or connector** — it authenticates with the repl/deployment identity token Replit injects at runtime.

**Why:** A user explicitly asked for notifications to go "through Replit" not Resend. Replit Mail is the built-in path; connector-based mailers add setup, cost, and (for Resend's test sender) deliverability limits.

**How to apply:**
- POST to `https://connectors.replit.com/api/v2/mailer/send` with header `X_REPLIT_TOKEN`.
- Token = `` `repl ${process.env.REPL_IDENTITY}` `` in dev, else `` `depl ${process.env.WEB_REPL_RENEWAL}` `` in deploy. Throw if neither present.
- Body: `{ to, cc, subject, text, html }`. `to` accepts any recipient address (string or array).
- It is **not** discoverable via `searchIntegrations` — it's not a connector. Don't waste time searching the integrations catalog for it.
- The code_execution sandbox cannot read `REPL_IDENTITY`/`WEB_REPL_RENEWAL` (returns undefined); they only exist in the workflow runtime. Verify mail works by checking server logs after a real request, not from the sandbox.
- For best-effort notifications: insert to DB first, then fire the send without awaiting in the request path (`void notify(...)`), and catch+log failures so a mail error never breaks the success response.
