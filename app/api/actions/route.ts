import { isActionKey } from "@/lib/domain";
import { logAction } from "@/lib/server/repo";
import { badRequest, PATIENT_ID, readJson, withDb } from "@/lib/server/http";

/** POST { patientId, action: "book_inr" | "nurse_call" | "refer" } */
export async function POST(req: Request) {
  const body = (await readJson(req)) as { patientId?: unknown; action?: unknown } | undefined;
  const patientId = body?.patientId;
  if (typeof patientId !== "string" || !PATIENT_ID.test(patientId)) return badRequest("Invalid patientId");
  if (!isActionKey(body?.action)) return badRequest("Invalid action");
  const action = body.action;
  return withDb((db) => logAction(db, patientId, action));
}
