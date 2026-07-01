import { NextResponse } from "next/server";
import { addCaptain, listCaptains } from "@/lib/storage";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Missing body" }, { status: 400 });
  }

  const { name, phone, apartment, area, whyMe } = body as Record<string, unknown>;

  if (typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ error: "Name required" }, { status: 400 });
  }
  if (typeof phone !== "string" || phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Valid phone required" }, { status: 400 });
  }
  if (typeof apartment !== "string" || apartment.trim().length < 2) {
    return NextResponse.json({ error: "Apartment required" }, { status: 400 });
  }
  if (typeof area !== "string" || area.trim().length < 2) {
    return NextResponse.json({ error: "Area required" }, { status: 400 });
  }

  const entry = await addCaptain({
    name: name.trim(),
    phone: phone.trim(),
    apartment: apartment.trim(),
    area: area.trim(),
    whyMe: typeof whyMe === "string" ? whyMe.trim().slice(0, 800) : undefined,
  });

  return NextResponse.json({ ok: true, id: entry.id });
}

export async function GET(req: Request) {
  const adminKey = process.env.REALNATIVE_ADMIN_KEY ?? "let-me-in";
  const provided = req.headers.get("x-admin-key");
  if (provided !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = await listCaptains();
  return NextResponse.json({ entries: list, count: list.length });
}
