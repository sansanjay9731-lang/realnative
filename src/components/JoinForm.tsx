"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "./Button";
import { whatsappLink } from "@/lib/utils";
import { boxes } from "@/lib/data";

const WHATSAPP_NUMBER = "+919000000000"; // placeholder ops line

type Tier = "family" | "wellness" | "discovery" | "unsure";

export function JoinForm() {
  const search = useSearchParams();
  const initialTier = (search.get("tier") as Tier) ?? "wellness";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [apartment, setApartment] = useState("");
  const [tier, setTier] = useState<Tier>(
    ["family", "wellness", "discovery", "unsure"].includes(initialTier)
      ? initialTier
      : "wellness",
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, apartment, tier, notes }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.error ?? "Something went wrong");
        return;
      }

      setDone(true);

      const tierLabel =
        tier === "unsure"
          ? "not sure yet"
          : boxes.find((b) => b.slug === tier)?.name ?? tier;
      const msg = `Hi REAL NATIVE — I'd like to join the waitlist.
Name: ${name}
Apartment: ${apartment}
Tier: ${tierLabel}
${notes ? `Notes: ${notes}` : ""}`.trim();

      // open WhatsApp in a new tab
      window.open(whatsappLink(WHATSAPP_NUMBER, msg), "_blank", "noopener");
      toast.success("You're on the list. WhatsApp opening…");
    } catch {
      toast.error("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl bg-[var(--color-forest-50)] border border-[var(--color-forest-200)] p-10 text-center">
        <p className="eyebrow text-[var(--color-forest-600)] mb-3">You&rsquo;re in</p>
        <h2 className="font-display text-4xl text-[var(--color-earth-800)] mb-4">
          Welcome to REAL NATIVE.
        </h2>
        <p className="text-[var(--color-earth-700)] max-w-md mx-auto mb-6">
          We&rsquo;ve got your details. A founder will WhatsApp you within 24 hours to
          confirm your Thursday delivery slot.
        </p>
        <p className="text-sm text-[var(--color-earth-500)]">
          If WhatsApp didn&rsquo;t open, message us at{" "}
          <a
            href={whatsappLink(WHATSAPP_NUMBER, "Hi REAL NATIVE")}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            +91 90000 00000
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-[var(--color-card)] border border-[var(--color-border)] p-8 md:p-10 space-y-5"
    >
      <div>
        <label className="block text-sm font-medium text-[var(--color-earth-700)] mb-2">
          Your name
        </label>
        <input
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-clay-400)]"
          placeholder="Anjali Rao"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-earth-700)] mb-2">
          WhatsApp number
        </label>
        <input
          required
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-clay-400)]"
          placeholder="+91 98765 43210"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-earth-700)] mb-2">
          Apartment / community
        </label>
        <input
          required
          minLength={2}
          value={apartment}
          onChange={(e) => setApartment(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-clay-400)]"
          placeholder="Prestige Lakeside Habitat · Varthur"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-earth-700)] mb-3">
          Box preference
        </label>
        <div className="grid sm:grid-cols-2 gap-3">
          {boxes.map((b) => (
            <label
              key={b.slug}
              className={`cursor-pointer rounded-xl border p-4 transition ${
                tier === b.slug
                  ? "border-[var(--color-clay-400)] bg-[var(--color-clay-100)]/40"
                  : "border-[var(--color-border)] bg-white hover:border-[var(--color-earth-300)]"
              }`}
            >
              <input
                type="radio"
                name="tier"
                value={b.slug}
                checked={tier === b.slug}
                onChange={() => setTier(b.slug)}
                className="sr-only"
              />
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-display text-xl text-[var(--color-earth-800)]">
                  {b.name}
                </span>
                <span className="text-sm text-[var(--color-earth-500)]">
                  ₹{b.weeklyPrice}/wk
                </span>
              </div>
              <p className="text-xs text-[var(--color-earth-600)]">{b.tagline}</p>
            </label>
          ))}
          <label
            className={`cursor-pointer rounded-xl border p-4 transition ${
              tier === "unsure"
                ? "border-[var(--color-clay-400)] bg-[var(--color-clay-100)]/40"
                : "border-[var(--color-border)] bg-white hover:border-[var(--color-earth-300)]"
            }`}
          >
            <input
              type="radio"
              name="tier"
              value="unsure"
              checked={tier === "unsure"}
              onChange={() => setTier("unsure")}
              className="sr-only"
            />
            <div className="font-display text-xl text-[var(--color-earth-800)] mb-1">
              Not sure yet
            </div>
            <p className="text-xs text-[var(--color-earth-600)]">
              Let&rsquo;s talk on WhatsApp first.
            </p>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-earth-700)] mb-2">
          Anything else? <span className="text-[var(--color-earth-400)]">(optional)</span>
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          maxLength={500}
          className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-clay-400)] resize-none"
          placeholder="Allergies, gifting, captain interest…"
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Reserving your slot…" : "Reserve via WhatsApp"}
      </Button>

      <p className="text-xs text-[var(--color-earth-500)] text-center">
        We&rsquo;ll WhatsApp you to confirm. No card details. Pause anytime.
      </p>
    </form>
  );
}
