import { Container } from "../Container";
import { communities, testimonials } from "@/lib/data";

export function SocialProof() {
  return (
    <section className="py-32 bg-[var(--color-beige-100)]">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="eyebrow mb-4">Community Adoption</p>
          <h2 className="font-display text-5xl md:text-6xl text-[var(--color-earth-800)]">
            Trusted by premium communities<br />across Bangalore.
          </h2>
        </div>

        {/* Community logo strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 mb-24">
          {communities.map((c) => (
            <div key={c.name} className="text-center">
              <p className="font-display text-xl text-[var(--color-earth-700)] leading-tight">
                {c.name}
              </p>
              <p className="text-xs text-[var(--color-earth-500)] mt-1">{c.area}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <figure key={t.name} className="bg-[var(--color-card)] p-8 rounded-2xl border border-[var(--color-border)]">
              <blockquote className="font-display text-xl text-[var(--color-earth-800)] leading-snug mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="text-sm">
                <p className="font-medium text-[var(--color-earth-700)]">{t.name}</p>
                <p className="text-[var(--color-earth-500)]">{t.community} · {t.tier}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
