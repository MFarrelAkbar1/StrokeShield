import type { NextRequest } from "next/server";
import { reviewAlert } from "@/lib/server/repo";
import { badRequest, UUID, withDb } from "@/lib/server/http";

/** POST → marks the alert reviewed (idempotent). */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/alerts/[id]/review">) {
  const { id } = await ctx.params;
  if (!UUID.test(id)) return badRequest("Invalid alert id");
  return withDb((db) => reviewAlert(db, id));
}
