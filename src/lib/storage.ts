/**
 * Tiny JSON-file storage layer. v1 only.
 * Move to SQLite/Postgres before scale.
 *
 * Files live under /data:
 *   /data/waitlist.json    — array of WaitlistEntry
 *   /data/captains.json    — array of CaptainEntry
 *   /data/weekly-box.json  — composition for the current Thursday
 */

import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

export type WaitlistEntry = {
  id: string;
  name: string;
  phone: string;
  apartment: string;
  tier: "family" | "wellness" | "discovery" | "unsure";
  notes?: string;
  createdAt: string;
};

export type CaptainEntry = {
  id: string;
  name: string;
  phone: string;
  apartment: string;
  area: string;
  whyMe?: string;
  createdAt: string;
};

export type WeeklyBoxComposition = {
  forWeekOf: string; // ISO date of next Thursday
  composition: Record<"family" | "wellness" | "discovery", string[]>;
  updatedAt: string;
};

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  await ensureDir();
  const p = path.join(DATA_DIR, file);
  try {
    const raw = await fs.readFile(p, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, data: T): Promise<void> {
  await ensureDir();
  const p = path.join(DATA_DIR, file);
  await fs.writeFile(p, JSON.stringify(data, null, 2), "utf8");
}

// ─── waitlist ───────────────────────────────────────────────────────

export async function listWaitlist(): Promise<WaitlistEntry[]> {
  return readJson<WaitlistEntry[]>("waitlist.json", []);
}

export async function addWaitlist(
  entry: Omit<WaitlistEntry, "id" | "createdAt">,
): Promise<WaitlistEntry> {
  const list = await listWaitlist();
  const created: WaitlistEntry = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  list.push(created);
  await writeJson("waitlist.json", list);
  return created;
}

// ─── captains ───────────────────────────────────────────────────────

export async function listCaptains(): Promise<CaptainEntry[]> {
  return readJson<CaptainEntry[]>("captains.json", []);
}

export async function addCaptain(
  entry: Omit<CaptainEntry, "id" | "createdAt">,
): Promise<CaptainEntry> {
  const list = await listCaptains();
  const created: CaptainEntry = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  list.push(created);
  await writeJson("captains.json", list);
  return created;
}

// ─── weekly box ─────────────────────────────────────────────────────

const DEFAULT_WEEKLY: WeeklyBoxComposition = {
  forWeekOf: nextThursdayISO(),
  composition: {
    family: [
      "Drumstick · Kavitha · Tumkur",
      "Native curry leaves · Kavitha · Tumkur",
      "Yelakki bananas · Mohan · Wayanad",
      "Native amaranth · Kavitha · Tumkur",
    ],
    wellness: [
      "Drumstick · Kavitha · Tumkur",
      "Native curry leaves · Kavitha · Tumkur",
      "Yelakki bananas · Mohan · Wayanad",
      "Wild jamun · Thimmaiah · Coorg",
      "Native kokum sherbet · Coorg",
      "Banana flower · Tumkur",
    ],
    discovery: [
      "Imam Pasand mango · Reddy Co-op · Nandyal",
      "Wild jamun · Thimmaiah · Coorg",
      "Yelakki bananas · Mohan · Wayanad",
      "Native kokum sherbet · Coorg",
      "Native amaranth (3 varieties) · Kavitha · Tumkur",
      "Banana flower · Tumkur",
      "Farmer card: Bharat Sodha · Gir Kesar",
    ],
  },
  updatedAt: new Date().toISOString(),
};

function nextThursdayISO(): string {
  const d = new Date();
  const dayOfWeek = d.getDay();
  const delta = (4 - dayOfWeek + 7) % 7 || 7; // next Thursday (4)
  d.setDate(d.getDate() + delta);
  return d.toISOString().slice(0, 10);
}

export async function getWeeklyBox(): Promise<WeeklyBoxComposition> {
  return readJson<WeeklyBoxComposition>("weekly-box.json", DEFAULT_WEEKLY);
}

export async function setWeeklyBox(
  comp: WeeklyBoxComposition,
): Promise<WeeklyBoxComposition> {
  const updated: WeeklyBoxComposition = {
    ...comp,
    updatedAt: new Date().toISOString(),
  };
  await writeJson("weekly-box.json", updated);
  return updated;
}
