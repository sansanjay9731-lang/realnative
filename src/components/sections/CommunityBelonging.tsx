import { LinkButton } from "../Button";
import { Container } from "../Container";
import { CTA } from "@/lib/data";

export function CommunityBelonging() {
  return (
    <section className="py-32 bg-[var(--color-forest-50)]">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow text-[var(--color-forest-600)] mb-4">Community Belonging</p>
            <h2 className="font-display text-5xl md:text-6xl text-[var(--color-earth-800)] mb-8">
              Food tastes better<br />in communities.
            </h2>
            <p className="text-lg text-[var(--color-earth-600)] leading-relaxed mb-8">
              Every apartment has a Real Native Captain — a resident who hosts our monthly tasting
              Saturday, coordinates the WhatsApp group, and gets first-pick on rare harvests.
            </p>
            <ul className="space-y-3 text-[var(--color-earth-700)] mb-10">
              <li className="flex gap-3"><span className="text-[var(--color-clay-500)]">→</span> Apartment captains in 24 Bangalore communities</li>
              <li className="flex gap-3"><span className="text-[var(--color-clay-500)]">→</span> Monthly tasting Saturdays at your complex</li>
              <li className="flex gap-3"><span className="text-[var(--color-clay-500)]">→</span> Captain perks: free Wellness Box + ₹500/wk per active sub</li>
              <li className="flex gap-3"><span className="text-[var(--color-clay-500)]">→</span> Quarterly farm visits for the captain network</li>
            </ul>
            <LinkButton href="/community" size="lg">
              {CTA.community}
            </LinkButton>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-[var(--color-clay-200)] via-[var(--color-beige-200)] to-[var(--color-forest-200)] rounded-3xl relative overflow-hidden grain">
              {/* abstract apartment ecosystem mock */}
              <div className="absolute inset-0 flex items-center justify-center text-center p-12">
                <div>
                  <p className="font-display text-7xl text-[var(--color-earth-700)] mb-4">24</p>
                  <p className="text-sm uppercase tracking-widest text-[var(--color-earth-600)]">
                    Communities · 1,180 active subscribers
                  </p>
                  <div className="mt-12 grid grid-cols-3 gap-3 text-xs text-[var(--color-earth-600)]">
                    <div className="bg-[var(--color-beige-50)]/70 rounded-lg p-3 backdrop-blur">Prestige Lakeside</div>
                    <div className="bg-[var(--color-beige-50)]/70 rounded-lg p-3 backdrop-blur">Sobha Dream Acres</div>
                    <div className="bg-[var(--color-beige-50)]/70 rounded-lg p-3 backdrop-blur">Brigade Utopia</div>
                    <div className="bg-[var(--color-beige-50)]/70 rounded-lg p-3 backdrop-blur">Purva Palm Beach</div>
                    <div className="bg-[var(--color-beige-50)]/70 rounded-lg p-3 backdrop-blur">Adarsh Palm</div>
                    <div className="bg-[var(--color-beige-50)]/70 rounded-lg p-3 backdrop-blur">Sattva Magnus</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
