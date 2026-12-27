import { resetDatabase } from "@/lib/server/repo";
import { withDb } from "@/lib/server/http";

/** POST → restores the 8 sample patients. */
export async function POST() {
  return withDb((db) => resetDatabase(db));
}
