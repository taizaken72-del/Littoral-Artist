import { Router, type IRouter } from "express";
import { db, submissionsTable, desc } from "@workspace/db";
import { CreateSubmissionBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/requireAdmin";
import { sendEmail } from "../lib/replitMail";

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

  let submission: SubmissionRow | undefined;
  try {
    const rows = await db
      .insert(submissionsTable)
      .values(input)
      .returning();
    submission = rows[0];
    if (submission) {
      req.log.info(
        { id: submission.id, type: submission.type },
        "Submission saved",
      );
    }
  } catch (err) {
    req.log.error({ err }, "Failed to persist submission");
  }

  if (submission) {
    // The submission is safely stored and visible on the admin page, so the
    // email is a best-effort notification — fire-and-forget to keep the
    // response fast. sendEmail retries internally on transient failures.
    void notifyByEmail({ ...submission, persisted: true }, req.log);
    res.status(201).json(submission);
    return;
  }

  // The DB write failed, so email is now the ONLY delivery path. Await it and
  // report the outcome accurately, so the client only triggers its mailto
  // fallback as a true last resort (avoiding a duplicate notification).
  const notified = await notifyByEmail(
    { ...input, createdAt: new Date(), persisted: false },
    req.log,
  );

  if (notified) {
    res.status(202).json({ persisted: false, notified: true });
    return;
  }

  res.status(500).json({ error: "Failed to save submission" });
});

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
      ? Object.entries(submission.details)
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
