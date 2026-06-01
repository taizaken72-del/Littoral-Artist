// Disk-first backup for submissions.
//
// Every incoming submission is written to its own JSON file under
// data/pending/ *before* we touch the database or send email.
// Once the DB write succeeds the file is deleted.
// On server startup, recoverPendingSubmissions() reads any leftover files
// and replays them into the DB — closing the gap where the server restarted
// mid-flight or the DB was temporarily unavailable.

import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

const PENDING_DIR = path.resolve(
  import.meta.dirname,
  "../../data/pending",
);

export interface PendingSubmission {
  backupId: string;
  receivedAt: string;
  type: string;
  name: string;
  email: string;
  message?: string | null;
  details?: unknown;
}

function ensureDir(): void {
  fs.mkdirSync(PENDING_DIR, { recursive: true });
}

function filePath(backupId: string): string {
  return path.join(PENDING_DIR, `${backupId}.json`);
}

/**
 * Write submission to disk immediately.
 * Returns a backupId you pass to markSynced() once the DB write succeeds.
 * Throws only if the filesystem itself is unusable (extreme edge case).
 */
export function writeBackup(
  data: Omit<PendingSubmission, "backupId" | "receivedAt">,
): string {
  ensureDir();
  const backupId = `${Date.now()}-${randomUUID()}`;
  const record: PendingSubmission = {
    backupId,
    receivedAt: new Date().toISOString(),
    ...data,
  };
  fs.writeFileSync(filePath(backupId), JSON.stringify(record, null, 2), "utf8");
  return backupId;
}

/**
 * Delete the backup file once the submission is confirmed in the DB.
 * Safe to call multiple times (no-op if already deleted).
 */
export function markSynced(backupId: string): void {
  try {
    fs.unlinkSync(filePath(backupId));
  } catch {
    // Already gone — that's fine.
  }
}

/**
 * Return all submissions that are still on disk (i.e. never confirmed in DB).
 * Call this on server startup to replay missed writes.
 */
export function loadPending(): PendingSubmission[] {
  ensureDir();
  const files = fs.readdirSync(PENDING_DIR).filter((f) => f.endsWith(".json"));
  const results: PendingSubmission[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(PENDING_DIR, file), "utf8");
      results.push(JSON.parse(raw) as PendingSubmission);
    } catch {
      // Corrupted file — skip.
    }
  }
  return results.sort((a, b) => a.receivedAt.localeCompare(b.receivedAt));
}
