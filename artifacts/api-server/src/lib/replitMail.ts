// Replit Mail — sends transactional email for free through Replit's managed
// mailer. No API key required: it authenticates with the repl/deployment
// identity token that Replit injects automatically at runtime.
// See: https://docs.replit.com (Replit Mail blueprint).

const MAILER_ENDPOINT = "https://connectors.replit.com/api/v2/mailer/send";

export interface MailMessage {
  to: string | string[];
  cc?: string | string[];
  subject: string;
  text?: string;
  html?: string;
}

function getAuthToken(): string {
  const token = process.env.REPL_IDENTITY
    ? `repl ${process.env.REPL_IDENTITY}`
    : process.env.WEB_REPL_RENEWAL
      ? `depl ${process.env.WEB_REPL_RENEWAL}`
      : null;

  if (!token) {
    throw new Error(
      "Replit Mail auth token unavailable (no REPL_IDENTITY or WEB_REPL_RENEWAL).",
    );
  }
  return token;
}

async function sendOnce(message: MailMessage): Promise<void> {
  const authToken = getAuthToken();

  const response = await fetch(MAILER_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      X_REPLIT_TOKEN: authToken,
    },
    body: JSON.stringify({
      to: message.to,
      cc: message.cc,
      subject: message.subject,
      text: message.text,
      html: message.html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Replit Mail send failed (${response.status} ${response.statusText}): ${detail}`,
    );
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Send an email, retrying on transient failures so a notification is delivered
 * whenever possible. Throws only after all attempts are exhausted.
 */
export async function sendEmail(
  message: MailMessage,
  attempts = 3,
): Promise<void> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      await sendOnce(message);
      return;
    } catch (err) {
      lastError = err;
      if (attempt < attempts) await sleep(attempt * 500);
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("Replit Mail send failed");
}
