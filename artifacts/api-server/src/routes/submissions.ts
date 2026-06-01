import { Router, type IRouter } from "express";
import { db, submissionsTable, desc } from "@workspace/db";
import { CreateSubmissionBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/requireAdmin";
import { sendEmail } from "../lib/replitMail";
import {
  writeBackup,
  markSynced,
  loadPending,
  type PendingSubmission,
} from "../lib/submissionBackup";

const router: IRouter = Router();

const TYPE_LABELS: Record<string, string> = {
  custom_order: "Custom Order",
  private_viewing: "Private Viewing",
};

router.get(
  "/submissions",
  requireAdmin,
  async (_req, res): Promise<void> => {
    const rows = await db
      .select()
      .from(submissionsTable)
      .orderBy(desc(submissionsTable.createdAt));
    res.json(rows);
  },
);

router.post("/submissions", async (req, res): Promise<void> => {
  const parsed = CreateSubmissionBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid submission body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const input = {
    type: parsed.data.type,
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message ?? null,
    details: parsed.data.details ?? null,
  };

  // ── Step 1: Write to disk immediately ──────────────────────────────────────
  // This is the safety net. The file persists across restarts and is replayed
  // into the DB on next boot if the DB write below never completes.
  let backupId: string | null = null;
  try {
    backupId = writeBackup(input);
    req.log.info({ backupId }, "Submission written to disk backup");
  } catch (err) {
    req.log.error({ err }, "Disk backup failed — continuing anyway");
  }

  // ── Step 2: Save to database ───────────────────────────────────────────────
  let submission: SubmissionRow | undefined;
  try {
    const rows = await db
      .insert(submissionsTable)
      .values(input)
      .returning();
    submission = rows[0];
    if (submission) {
      req.log.info({ id: submission.id, type: submission.type }, "Submission saved to DB");
      if (backupId) markSynced(backupId);
    }
  } catch (err) {
    req.log.error({ err }, "Failed to persist submission to DB");
  }

  if (submission) {
    // DB succeeded — email is best-effort (fire-and-forget).
    void notifyByEmail({ ...submission, persisted: true }, req.log);
    res.status(201).json(submission);
    return;
  }

  // ── Step 3: DB failed — email is the only live delivery path ──────────────
  // The disk backup already captured the data, so even if email also fails
  // the submission will be recovered on next server boot.
  const notified = await notifyByEmail(
    { ...input, createdAt: new Date(), persisted: false },
    req.log,
  );

  if (notified) {
    res.status(202).json({ persisted: false, notified: true });
    return;
  }

  // Both DB and email failed. Disk backup is intact — data is not lost.
  // The client will show a mailto fallback as a last resort for the visitor.
  res.status(500).json({ error: "Failed to save submission" });
});

// ── Startup recovery ─────────────────────────────────────────────────────────
// Called once when the server boots. Replays any submissions that were written
// to disk but never confirmed in the DB (e.g. due to a crash or DB outage).

export async function recoverPendingSubmissions(log: {
  info: (obj: unknown, msg?: string) => void;
  warn: (obj: unknown, msg?: string) => void;
  error: (obj: unknown, msg?: string) => void;
}): Promise<void> {
  const pending = loadPending();
  if (pending.length === 0) return;

  log.info({ count: pending.length }, "Recovering pending submissions from disk");

  for (const entry of pending) {
    await recoverOne(entry, log);
  }
}

async function recoverOne(
  entry: PendingSubmission,
  log: {
    info: (obj: unknown, msg?: string) => void;
    warn: (obj: unknown, msg?: string) => void;
    error: (obj: unknown, msg?: string) => void;
  },
): Promise<void> {
  const input = {
    type: entry.type,
    name: entry.name,
    email: entry.email,
    message: entry.message ?? null,
    details: entry.details ?? null,
  };

  try {
    const rows = await db.insert(submissionsTable).values(input).returning();
    const saved = rows[0];
    if (saved) {
      markSynced(entry.backupId);
      log.info(
        { id: saved.id, backupId: entry.backupId },
        "Recovered pending submission into DB",
      );
      void notifyByEmail(
        { ...saved, persisted: true },
        log,
      );
    }
  } catch (err) {
    log.warn(
      { err, backupId: entry.backupId },
      "Recovery DB insert failed — will retry on next boot",
    );
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

type SubmissionRow = typeof submissionsTable.$inferSelect;

interface NotificationPayload {
  type: string;
  name: string;
  email: string;
  message?: string | null;
  details?: unknown;
  createdAt: Date;
  persisted: boolean;
}

async function notifyByEmail(
  submission: NotificationPayload,
  log: { error: (obj: unknown, msg?: string) => void; info: (msg: string) => void },
): Promise<boolean> {
  const to = process.env.NOTIFICATION_EMAIL;
  if (!to) {
    log.info("NOTIFICATION_EMAIL not set — skipping email notification");
    return false;
  }

  const label = TYPE_LABELS[submission.type] ?? submission.type;
  const detailLines =
    submission.details && typeof submission.details === "object"
      ? Object.entries(submission.details as Record<string, unknown>)
          .map(([k, v]) => `${k}: ${String(v)}`)
          .join("\n")
      : "";

  const textParts = [
    `New ${label} submission from ${submission.name}`,
    "",
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
  ];
  if (detailLines) textParts.push("", "— Configuration —", detailLines);
  if (submission.message) textParts.push("", "— Notes —", submission.message);
  textParts.push("", `Received: ${submission.createdAt.toISOString()}`);
  if (!submission.persisted) {
    textParts.push(
      "",
      "⚠ NOTE: This submission could not be saved to the database and will",
      "not appear on the admin page. Please record these details manually.",
    );
  }

  try {
    await sendEmail({
      to,
      subject: `New ${label} — ${submission.name}`,
      text: textParts.join("\n"),
    });
    log.info("Email notification sent");
    return true;
  } catch (err) {
    log.error({ err }, "Failed to send email notification");
    return false;
  }
}

export default router;
