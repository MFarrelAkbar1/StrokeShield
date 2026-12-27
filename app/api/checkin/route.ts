import { submitCheckin } from "@/lib/server/repo";
import { badRequest, PATIENT_ID, readJson, withDb } from "@/lib/server/http";
import { parseCheckin } from "@/lib/validate";

/** POST { patientId, dose, bleed, fast, drug, diet, inr } → { level, hard } */
export async function POST(req: Request) {
  const body = await readJson(req);
  const patientId = (body as { patientId?: unknown } | undefined)?.patientId;
  if (typeof patientId !== "string" || !PATIENT_ID.test(patientId)) return badRequest("Invalid patientId");
  const parsed = parseCheckin(body);
  if (!parsed.ok) return badRequest(parsed.error);
  return withDb((db) => submitCheckin(db, patientId, parsed.value));
}
