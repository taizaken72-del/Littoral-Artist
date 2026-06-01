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

  let submission;
  try {
    [submission] = await db
      .insert(submissionsTable)
      .values({
        type: parsed.data.type,
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message ?? null,
        details: parsed.data.details ?? null,
      })
      .returning();

    req.log.info(
      { id: submission.id, type: submission.type },
      "Submission saved",
    );
  } catch (err) {
    req.log.error({ err }, "Failed to persist submission");
    res.status(500).json({ error: "Failed to save submission" });
    return;
  }

  // Best-effort email notification. A failure here must never affect the
  // submission, which is already safely persisted in the database.
  void notifyByEmail(submission, req.log);

  res.status(201).json(submission);
});

type SubmissionRow = typeof submissionsTable.$inferSelect;

async function notifyByEmail(
  submission: SubmissionRow,
  log: { error: (obj: unknown, msg?: string) => void; info: (msg: string) => void },
): Promise<void> {
  const to = process.env.NOTIFICATION_EMAIL;
  if (!to) {
    log.info("NOTIFICATION_EMAIL not set — skipping email notification");
    return;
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

  try {
    await sendEmail({
      to,
      subject: `New ${label} — ${submission.name}`,
      text: textParts.join("\n"),
    });
    log.info("Email notification sent");
  } catch (err) {
    log.error({ err }, "Failed to send email notification");
  }
}

export default router;
