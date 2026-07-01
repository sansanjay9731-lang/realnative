import { NextResponse } from "next/server";
import { addWaitlist, listWaitlist } from "@/lib/storage";

const VALID_TIERS = ["family", "wellness", "discovery", "unsure"] as const;
type Tier = (typeof VALID_TIERS)[number];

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

  const { name, phone, apartment, tier, notes } = body as Record<string, unknown>;

  if (typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ error: "Name required" }, { status: 400 });
  }
  if (typeof phone !== "string" || phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Valid phone required" }, { status: 400 });
  }
  if (typeof apartment !== "string" || apartment.trim().length < 2) {
    return NextResponse.json({ error: "Apartment required" }, { status: 400 });
  }

  const safeTier: Tier = VALID_TIERS.includes(tier as Tier)
    ? (tier as Tier)
    : "unsure";

  const entry = await addWaitlist({
    name: name.trim(),
    phone: phone.trim(),
    apartment: apartment.trim(),
    tier: safeTier,
    notes: typeof notes === "string" ? notes.trim().slice(0, 500) : undefined,
  });

  return NextResponse.json({ ok: true, id: entry.id });
}

// admin-only-ish; gate with header for v1
export async function GET(req: Request) {
  const adminKey = process.env.REALNATIVE_ADMIN_KEY ?? "let-me-in";
  const provided = req.headers.get("x-admin-key");
  if (provided !== adminKey) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = await listWaitlist();
  return NextResponse.json({ entries: list, count: list.length });
}
