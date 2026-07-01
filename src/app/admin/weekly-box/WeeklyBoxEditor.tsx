"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { toast } from "sonner";
import type { WeeklyBoxComposition } from "@/lib/storage";

const ADMIN_KEY = "let-me-in"; // dev fallback; in prod load from window-served setting

export function WeeklyBoxEditor({ initial }: { initial: WeeklyBoxComposition }) {
  const [forWeekOf, setForWeekOf] = useState(initial.forWeekOf);
  const [family, setFamily] = useState(initial.composition.family.join("\n"));
  const [wellness, setWellness] = useState(initial.composition.wellness.join("\n"));
  const [discovery, setDiscovery] = useState(initial.composition.discovery.join("\n"));
  const [saving, setSaving] = useState(false);

  async function onSave() {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/weekly-box", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": ADMIN_KEY,
        },
        body: JSON.stringify({
          forWeekOf,
          composition: {
            family: toLines(family),
            wellness: toLines(wellness),
            discovery: toLines(discovery),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data?.error ?? "Save failed");
        return;
      }
      toast.success("Saved · ships " + data.forWeekOf);
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-[var(--color-border)] p-6">
        <label className="block text-xs uppercase tracking-widest text-[var(--color-earth-500)] mb-2">
          For week of
        </label>
        <input
          type="date"
          value={forWeekOf}
          onChange={(e) => setForWeekOf(e.target.value)}
          className="px-4 py-2 rounded-lg border border-[var(--color-border)] bg-white"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Tier label="Family" value={family} onChange={setFamily} />
        <Tier label="Wellness" value={wellness} onChange={setWellness} />
        <Tier label="Discovery" value={discovery} onChange={setDiscovery} />
      </div>

      <div className="flex justify-end">
        <Button onClick={onSave} disabled={saving} size="lg">
          {saving ? "Saving…" : "Save composition"}
        </Button>
      </div>
    </div>
  );
}

function Tier({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="rounded-2xl bg-white border border-[var(--color-border)] p-5">
      <h3 className="font-display text-2xl text-[var(--color-earth-800)] mb-3">
        {label}
      </h3>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={10}
        className="w-full text-sm font-mono px-3 py-2 rounded-lg border border-[var(--color-border)] resize-none"
        placeholder="Variety · Farmer · Region"
      />
      <p className="text-xs text-[var(--color-earth-500)] mt-2">
        {toLines(value).length} items
      </p>
    </div>
  );
}

function toLines(s: string): string[] {
  return s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}
