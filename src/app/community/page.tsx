import { Container } from "@/components/Container";
import { CaptainForm } from "@/components/CaptainForm";
import { communities, CTA } from "@/lib/data";
import { LinkButton } from "@/components/Button";
import { Sparkles, Users, Calendar, Gift } from "lucide-react";

export const metadata = {
  title: "Community Captains · REAL NATIVE",
  description:
    "Be the REAL NATIVE Captain in your Bangalore apartment community. Free Wellness Box, ₹500/week per active subscriber, quarterly farm visits.",
};

export default function CommunityPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-[var(--color-forest-50)] to-[var(--color-beige-50)]">
        <Container size="md" className="text-center">
          <p className="eyebrow text-[var(--color-forest-600)] mb-4">Community Captains</p>
          <h1 className="font-display text-6xl md:text-7xl text-[var(--color-earth-800)] leading-none mb-6">
            Food tastes better<br />in communities.
          </h1>
          <p className="text-lg text-[var(--color-earth-600)] max-w-xl mx-auto leading-relaxed">
            Every apartment has a Real Native Captain — a resident who hosts our
            monthly tasting Saturday, coordinates the WhatsApp group, and gets
            first-pick on rare harvests.
          </p>
        </Container>
      </section>

      {/* Perks grid */}
      <section className="py-20 bg-[var(--color-beige-50)]">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Perk
              icon={<Gift size={22} />}
              title="Free Wellness Box"
              text="Every week your captaincy is active. ₹2,499/wk value, on the house."
            />
            <Perk
              icon={<Sparkles size={22} />}
              title="₹500 per active sub"
              text="Every week, for every neighbour you bring in. Paid as a credit or cash."
            />
            <Perk
              icon={<Calendar size={22} />}
              title="Quarterly farm visits"
              text="The captain network heads to Devgad, Coorg, or Gir together. We cover travel."
            />
            <Perk
              icon={<Users size={22} />}
              title="First-pick on rare drops"
              text="Imam Pasand, Mallika, wild figs — captains get allocation before public release."
            />
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[var(--color-beige-100)]">
        <Container size="md">
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">How it works</p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)]">
              Three things a captain does.
            </h2>
          </div>
          <ol className="space-y-6">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-6 rounded-2xl bg-white border border-[var(--color-border)] p-6"
              >
                <span className="font-display text-5xl text-[var(--color-clay-400)] leading-none">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-[var(--color-earth-800)] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-[var(--color-earth-600)] leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Existing communities */}
      <section className="py-20 bg-[var(--color-beige-50)]">
        <Container size="md">
          <div className="text-center mb-10">
            <p className="eyebrow mb-4">Already inside</p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)]">
              24 Bangalore communities.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            {communities.map((c) => (
              <div
                key={c.name}
                className="rounded-xl bg-white border border-[var(--color-border)] p-4 text-center"
              >
                <p className="font-medium text-[var(--color-earth-800)] text-sm">
                  {c.name}
                </p>
                <p className="text-xs text-[var(--color-earth-500)] mt-1">
                  {c.area} · {c.households.toLocaleString("en-IN")} homes
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Captain application */}
      <section className="py-24 bg-[var(--color-forest-50)]">
        <Container size="sm">
          <div className="text-center mb-10">
            <p className="eyebrow text-[var(--color-forest-600)] mb-3">Apply</p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)] mb-4">
              Lead your apartment.
            </h2>
            <p className="text-[var(--color-earth-600)] max-w-md mx-auto">
              We onboard 1 captain per community. Application takes 90 seconds; we
              follow up on WhatsApp.
            </p>
          </div>
          <CaptainForm />
        </Container>
      </section>

      <section className="py-20 bg-[var(--color-earth-800)] text-[var(--color-beige-100)] text-center">
        <Container size="sm">
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Not a captain — just a subscriber?
          </h2>
          <p className="text-[var(--color-beige-200)] mb-8">
            Reserve a Thursday box and we&rsquo;ll quietly connect you with your apartment&rsquo;s captain.
          </p>
          <LinkButton href="/join" variant="secondary" size="lg">
            {CTA.subscription}
          </LinkButton>
        </Container>
      </section>
    </>
  );
}

const STEPS = [
  {
    title: "Host one tasting Saturday a month.",
    body: "We send the produce, the recipe cards, and the farmer videos. You set up at your clubhouse or rooftop and invite neighbours.",
  },
  {
    title: "Run the apartment WhatsApp group.",
    body: "Share weekly drops, pause requests, captain perks. Most groups hit 50+ engaged residents within 8 weeks.",
  },
  {
    title: "Tell us what your community wants.",
    body: "You're our ear on the ground. Captains shape the box composition, kid-friendly tweaks, and festival specials.",
  },
];

function Perk({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-[var(--color-border)] p-7">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-forest-100)] text-[var(--color-forest-600)] mb-4">
        {icon}
      </div>
      <h3 className="font-display text-2xl text-[var(--color-earth-800)] mb-2">
        {title}
      </h3>
      <p className="text-sm text-[var(--color-earth-600)] leading-relaxed">
        {text}
      </p>
    </div>
  );
}
