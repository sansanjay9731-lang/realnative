import { LinkButton } from "../Button";
import { Container } from "../Container";
import { boxes, CTA } from "@/lib/data";
import { rupees } from "@/lib/utils";
import { Check } from "lucide-react";

export function SubscriptionFunnel() {
  return (
    <section id="boxes" className="py-32 bg-[var(--color-beige-50)]">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="eyebrow mb-4">The Subscription</p>
          <h2 className="font-display text-5xl md:text-6xl text-[var(--color-earth-800)] mb-6">
            Three boxes. One ritual.<br />Every Thursday.
          </h2>
          <p className="text-lg text-[var(--color-earth-600)] leading-relaxed">
            Curated by harvest, not SKU. Pause, skip, or change tiers anytime. Annual prepay gets
            you priority on rare-variety drops.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {boxes.map((b) => {
            const featured = b.slug === "wellness";
            return (
              <article
                key={b.slug}
                className={`relative p-10 rounded-3xl flex flex-col ${
                  featured
                    ? "bg-[var(--color-earth-800)] text-[var(--color-beige-100)] scale-[1.02] shadow-2xl"
                    : "bg-[var(--color-card)] border border-[var(--color-border)]"
                }`}
              >
                {b.badge && (
                  <span
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium tracking-wider uppercase ${
                      featured
                        ? "bg-[var(--color-clay-400)] text-white"
                        : "bg-[var(--color-clay-100)] text-[var(--color-clay-600)]"
                    }`}
                  >
                    {b.badge}
                  </span>
                )}

                <h3 className="font-display text-3xl mb-2">{b.name}</h3>
                <p className={`italic mb-6 ${featured ? "text-[var(--color-clay-300)]" : "text-[var(--color-clay-500)]"}`}>
                  {b.tagline}
                </p>

                <div className="mb-2">
                  <span className="font-display text-5xl">{rupees(b.weeklyPrice)}</span>
                  <span className={`text-sm ${featured ? "text-[var(--color-beige-300)]" : "text-[var(--color-earth-500)]"}`}>
                    {" "}/ week
                  </span>
                </div>
                <p className={`text-xs mb-8 ${featured ? "text-[var(--color-beige-300)]" : "text-[var(--color-earth-500)]"}`}>
                  or {rupees(b.monthlyPrice)} / month
                </p>

                <p className={`text-sm mb-6 ${featured ? "text-[var(--color-beige-200)]" : "text-[var(--color-earth-600)]"}`}>
                  {b.weight}
                </p>

                <ul className="space-y-3 mb-10 flex-1">
                  {b.composition.map((line) => (
                    <li key={line} className="flex gap-2 text-sm leading-relaxed">
                      <Check size={16} className={featured ? "text-[var(--color-clay-300)] shrink-0 mt-1" : "text-[var(--color-forest-500)] shrink-0 mt-1"} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[var(--color-earth-700)]/20">
                  <p className={`text-xs mb-4 ${featured ? "text-[var(--color-beige-300)]" : "text-[var(--color-earth-500)]"}`}>
                    {b.rhythm} · {b.bestFor}
                  </p>
                  <LinkButton
                    href={`/join?tier=${b.slug}`}
                    variant={featured ? "secondary" : "primary"}
                    className="w-full"
                  >
                    {CTA.subscription}
                  </LinkButton>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center mt-12 text-sm text-[var(--color-earth-500)]">
          All boxes can be paused, skipped, or switched. Annual prepay unlocks Native Club benefits.
        </p>
      </Container>
    </section>
  );
}
