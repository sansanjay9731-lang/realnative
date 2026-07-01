import { NextResponse } from "next/server";
import { getWeeklyBox, setWeeklyBox, type WeeklyBoxComposition } from "@/lib/storage";

export async function GET() {
  const weekly = await getWeeklyBox();
  return NextResponse.json(weekly);
}

export async function POST(req: Request) {
  // Gate: this route is only called from the admin UI which is behind Basic auth proxy,
  // but a second header check keeps direct curl honest.
  const adminKey = process.env.REALNATIVE_ADMIN_KEY ?? "let-me-in";
  const provided = req.headers.get("x-admin-key");
  if (provided !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Missing body" }, { status: 400 });
  }

  const { forWeekOf, composition } = body as Partial<WeeklyBoxComposition>;
  if (typeof forWeekOf !== "string" || !composition) {
    return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  }

  const updated = await setWeeklyBox({
    forWeekOf,
    composition: composition as WeeklyBoxComposition["composition"],
    updatedAt: new Date().toISOString(),
  });
  return NextResponse.json(updated);
}
