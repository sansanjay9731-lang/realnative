"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "./Button";
import { whatsappLink } from "@/lib/utils";

const WHATSAPP_NUMBER = "+919000000000";

export function CaptainForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [apartment, setApartment] = useState("");
  const [area, setArea] = useState("");
  const [whyMe, setWhyMe] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/captains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, apartment, area, whyMe }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data?.error ?? "Something went wrong");
        return;
      }
      setDone(true);

      const msg = `Hi REAL NATIVE — I'd like to apply as a Community Captain.
Name: ${name}
Apartment: ${apartment}, ${area}
${whyMe ? `Why me: ${whyMe}` : ""}`.trim();
      window.open(whatsappLink(WHATSAPP_NUMBER, msg), "_blank", "noopener");
      toast.success("Application sent. WhatsApp opening…");
    } catch {
      toast.error("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl bg-[var(--color-forest-50)] border border-[var(--color-forest-200)] p-10 text-center">
        <p className="eyebrow text-[var(--color-forest-600)] mb-3">Application received</p>
        <h2 className="font-display text-4xl text-[var(--color-earth-800)] mb-4">
          Thanks, captain.
        </h2>
        <p className="text-[var(--color-earth-700)] max-w-md mx-auto">
          A founder will WhatsApp you in 48 hours with the captain onboarding pack
          and the next tasting Saturday calendar.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-[var(--color-card)] border border-[var(--color-border)] p-8 md:p-10 space-y-5"
    >
      <Field label="Your name">
        <input
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
          placeholder="Vikrant Mehta"
        />
      </Field>
      <Field label="WhatsApp number">
        <input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="input"
          placeholder="+91 98765 43210"
        />
      </Field>
      <Field label="Apartment / community name">
        <input
          required
          value={apartment}
          onChange={(e) => setApartment(e.target.value)}
          className="input"
          placeholder="Brigade Cornerstone Utopia"
        />
      </Field>
      <Field label="Area">
        <input
          required
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="input"
          placeholder="Whitefield"
        />
      </Field>
      <Field label="Why you'd be a great captain (optional)">
        <textarea
          rows={4}
          maxLength={800}
          value={whyMe}
          onChange={(e) => setWhyMe(e.target.value)}
          className="input resize-none"
          placeholder="You host the apartment's potluck, run the WhatsApp group, know everyone…"
        />
      </Field>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Sending application…" : "Apply via WhatsApp"}
      </Button>

      <style>{`
        .input {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid var(--color-border);
          background: white;
          outline: none;
        }
        .input:focus {
          box-shadow: 0 0 0 2px var(--color-clay-400);
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-earth-700)] mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}
