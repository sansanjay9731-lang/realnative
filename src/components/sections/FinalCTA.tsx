import { LinkButton } from "../Button";
import { Container } from "../Container";
import { CTA } from "@/lib/data";

export function FinalCTA() {
  return (
    <section className="relative py-40 bg-gradient-to-b from-[var(--color-earth-700)] to-[var(--color-earth-900)] text-[var(--color-beige-50)] overflow-hidden">
      <div className="absolute inset-0 grain opacity-50" />
      <Container className="relative text-center">
        <p className="eyebrow text-[var(--color-clay-300)] mb-6">The Subscription</p>
        <h2 className="font-display text-6xl md:text-8xl mb-8 leading-none">
          Bring Real Food<br />back home.
        </h2>
        <p className="text-xl text-[var(--color-beige-200)] max-w-2xl mx-auto mb-12 leading-relaxed">
          Join Bangalore families choosing transparency, native produce, and premium freshness.
        </p>
        <LinkButton href="/join" size="lg" variant="secondary">
          {CTA.final}
        </LinkButton>
        <p className="mt-12 text-sm text-[var(--color-beige-300)]">
          Bangalore only · Thursday deliveries · pause anytime
        </p>
      </Container>
    </section>
  );
}
