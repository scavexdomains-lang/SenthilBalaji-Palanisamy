import { NextRequest, NextResponse } from "next/server";
import { isIndexingAuthorized, runRevalidateAndIndexPing } from "@/lib/indexing";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isIndexingAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { paths?: string[] } = {};
  try {
    body = (await req.json()) as { paths?: string[] };
  } catch {
    body = {};
  }

  const result = await runRevalidateAndIndexPing(body.paths);
  return NextResponse.json(result);
}
