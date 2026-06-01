import { Router, type IRouter } from "express";
import { db, submissionsTable } from "@workspace/db";
import { CreateSubmissionBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/submissions", async (req, res): Promise<void> => {
  const parsed = CreateSubmissionBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid submission body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const [submission] = await db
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
      "Submission saved"
    );
    res.status(201).json(submission);
  } catch (err) {
    req.log.error({ err }, "Failed to persist submission");
    res.status(500).json({ error: "Failed to save submission" });
  }
});

export default router;
