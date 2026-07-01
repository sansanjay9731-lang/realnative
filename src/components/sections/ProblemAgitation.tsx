import { LinkButton } from "../Button";
import { Container } from "../Container";
import { CTA } from "@/lib/data";

export function ProblemAgitation() {
  return (
    <section className="py-32 bg-[var(--color-beige-50)]">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          {/* LEFT — industrial */}
          <div className="bg-[var(--color-earth-800)] text-[var(--color-beige-200)] p-12 rounded-2xl">
            <p className="eyebrow text-[var(--color-clay-300)] mb-6">Industrial Food</p>
            <ul className="space-y-5 text-lg font-display">
              <li>&ldquo;You don&rsquo;t know where your food comes from.&rdquo;</li>
              <li>&ldquo;Most fruits are harvested weeks before reaching you.&rdquo;</li>
              <li>&ldquo;Freshness has become industrial.&rdquo;</li>
              <li className="text-sm font-sans text-[var(--color-beige-300)] pt-4 border-t border-[var(--color-earth-700)]">
                Plastic packaging · cold storage chains · carbide ripening · 6-week-old produce
              </li>
            </ul>
          </div>

          {/* RIGHT — real native */}
          <div className="bg-[var(--color-forest-50)] p-12 rounded-2xl border border-[var(--color-forest-200)]">
            <p className="eyebrow text-[var(--color-forest-600)] mb-6">The Real Native Way</p>
            <h2 className="font-display text-4xl text-[var(--color-earth-800)] leading-tight mb-6">
              Food should come from people,<br />
              <span className="text-[var(--color-forest-600)]">not warehouses.</span>
            </h2>
            <p className="text-[var(--color-earth-600)] leading-relaxed">
              We work with 38 farmer families across the Konkan coast, the Western Ghats, the Gir
              dryland, and the Tumkur belt. Every box is curated by harvest — not by SKU.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <LinkButton href="/farms" size="lg" variant="outline">
            {CTA.midFunnel}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
