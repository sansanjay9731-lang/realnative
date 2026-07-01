import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { boxes, varieties, CTA } from "@/lib/data";
import { rupees } from "@/lib/utils";
import { Check, Calendar, Pause, Truck, Package, Sparkles } from "lucide-react";

export const metadata = {
  title: "The Boxes · REAL NATIVE",
  description:
    "Three weekly boxes — Family, Wellness, Discovery. Native heirloom fruits & vegetables, delivered every Thursday across Bangalore.",
};

export default function BoxesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-[var(--color-beige-50)] to-[var(--color-beige-100)]">
        <Container size="md" className="text-center">
          <p className="eyebrow mb-4">The Subscription</p>
          <h1 className="font-display text-6xl md:text-7xl text-[var(--color-earth-800)] leading-none mb-6">
            Three boxes.<br />One ritual.<br />Every Thursday.
          </h1>
          <p className="text-lg text-[var(--color-earth-600)] max-w-xl mx-auto leading-relaxed">
            Curated by harvest, not SKU. Cancel, pause, or switch tiers anytime.
            Annual prepay unlocks first-pick on rare drops.
          </p>
        </Container>
      </section>

      {/* Tier cards */}
      <section className="py-20 bg-[var(--color-beige-50)]">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {boxes.map((b) => {
              const featured = b.slug === "wellness";
              return (
                <article
                  key={b.slug}
                  className={`relative p-10 rounded-3xl flex flex-col ${
                    featured
                      ? "bg-[var(--color-earth-800)] text-[var(--color-beige-100)] shadow-2xl scale-[1.02]"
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

                  <h2 className="font-display text-3xl mb-2">{b.name}</h2>
                  <p
                    className={`italic mb-6 ${
                      featured
                        ? "text-[var(--color-clay-300)]"
                        : "text-[var(--color-clay-500)]"
                    }`}
                  >
                    {b.tagline}
                  </p>

                  <div className="mb-2">
                    <span className="font-display text-5xl">
                      {rupees(b.weeklyPrice)}
                    </span>
                    <span
                      className={`text-sm ${
                        featured
                          ? "text-[var(--color-beige-300)]"
                          : "text-[var(--color-earth-500)]"
                      }`}
                    >
                      {" "}
                      / week
                    </span>
                  </div>
                  <p
                    className={`text-xs mb-8 ${
                      featured
                        ? "text-[var(--color-beige-300)]"
                        : "text-[var(--color-earth-500)]"
                    }`}
                  >
                    or {rupees(b.monthlyPrice)} / month · save{" "}
                    {Math.round((1 - b.monthlyPrice / (b.weeklyPrice * 4)) * 100)}%
                  </p>

                  <p
                    className={`text-sm mb-6 ${
                      featured
                        ? "text-[var(--color-beige-200)]"
                        : "text-[var(--color-earth-600)]"
                    }`}
                  >
                    {b.weight}
                  </p>

                  <ul className="space-y-3 mb-10 flex-1">
                    {b.composition.map((line) => (
                      <li
                        key={line}
                        className="flex gap-2 text-sm leading-relaxed"
                      >
                        <Check
                          size={16}
                          className={
                            featured
                              ? "text-[var(--color-clay-300)] shrink-0 mt-1"
                              : "text-[var(--color-forest-500)] shrink-0 mt-1"
                          }
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6 border-t border-[var(--color-earth-700)]/20">
                    <p
                      className={`text-xs mb-4 ${
                        featured
                          ? "text-[var(--color-beige-300)]"
                          : "text-[var(--color-earth-500)]"
                      }`}
                    >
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
        </Container>
      </section>

      {/* Comparison table */}
      <section className="py-24 bg-[var(--color-beige-100)]">
        <Container size="md">
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">Side by side</p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)] mb-3">
              Pick the rhythm that fits.
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl bg-white border border-[var(--color-border)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-beige-200)] text-left">
                  <th className="p-5 font-medium text-[var(--color-earth-700)]"></th>
                  {boxes.map((b) => (
                    <th
                      key={b.slug}
                      className="p-5 font-display text-xl text-[var(--color-earth-800)]"
                    >
                      {b.name.replace("The ", "")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                <Row label="Weekly price" cells={boxes.map((b) => rupees(b.weeklyPrice))} />
                <Row label="Volume" cells={boxes.map((b) => b.weight)} />
                <Row
                  label="Native fruits"
                  cells={["1", "2", "3+ rare picks"]}
                />
                <Row label="Ferments" cells={["–", "1 / wk", "1 / wk + sherbets"]} />
                <Row
                  label="Founder's letter"
                  cells={["–", "✓", "✓"]}
                />
                <Row
                  label="Farmer story cards"
                  cells={["–", "–", "Every variety"]}
                />
                <Row
                  label="First-pick on rare drops"
                  cells={["–", "–", "✓"]}
                />
                <Row
                  label="Annual farm visit invite"
                  cells={["–", "–", "Quarterly"]}
                />
                <Row label="Pause / skip" cells={["✓", "✓", "✓"]} />
                <Row label="Delivery day" cells={["Thursday", "Thursday", "Thursday"]} />
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* What's in the basket */}
      <section className="py-24 bg-[var(--color-beige-50)]">
        <Container>
          <div className="text-center mb-16">
            <p className="eyebrow mb-4">The Native Catalogue</p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)] mb-4">
              What ships across the year.
            </h2>
            <p className="text-[var(--color-earth-600)] max-w-2xl mx-auto">
              12 native varieties on rotation. Mango anchors summer, jamun anchors
              monsoon, native greens anchor every single week.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {varieties.map((v) => (
              <article
                key={v.slug}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-xl text-[var(--color-earth-800)]">
                    {v.name}
                  </h3>
                  {v.giStatus && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-clay-100)] text-[var(--color-clay-600)] whitespace-nowrap">
                      {v.giStatus}
                    </span>
                  )}
                </div>
                <p className="text-xs uppercase tracking-widest text-[var(--color-earth-500)] mb-3">
                  {v.origin} · {v.season}
                </p>
                <p className="text-sm text-[var(--color-earth-600)] leading-relaxed">
                  {v.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[var(--color-beige-100)]">
        <Container size="md">
          <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)] text-center mb-12">
            Questions, answered.
          </h2>
          <dl className="space-y-6">
            {FAQS.map((f) => (
              <div
                key={f.q}
                className="rounded-2xl bg-white border border-[var(--color-border)] p-6"
              >
                <dt className="font-display text-xl text-[var(--color-earth-800)] mb-2">
                  {f.q}
                </dt>
                <dd className="text-[var(--color-earth-600)] leading-relaxed">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Promises */}
      <section className="py-20 bg-[var(--color-earth-800)] text-[var(--color-beige-100)]">
        <Container>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <Promise
              icon={<Calendar size={22} />}
              title="Every Thursday"
              text="Cold-chain, dawn-harvested, 6 PM delivery window."
            />
            <Promise
              icon={<Pause size={22} />}
              title="Pause anytime"
              text="One tap on WhatsApp. No card. No friction."
            />
            <Promise
              icon={<Sparkles size={22} />}
              title="Native only"
              text="Heirloom varieties only. No hybrid imports."
            />
            <Promise
              icon={<Package size={22} />}
              title="Plastic-free"
              text="Returnable jute totes. Composting starter at signup."
            />
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[var(--color-beige-50)] text-center">
        <Container size="sm">
          <h2 className="font-display text-4xl md:text-5xl text-[var(--color-earth-800)] mb-6">
            Reserve this Thursday.
          </h2>
          <p className="text-[var(--color-earth-600)] mb-8">
            We onboard 40 families per week. Bangalore only.
          </p>
          <LinkButton href="/join" size="lg">
            <Truck size={18} /> {CTA.subscription}
          </LinkButton>
        </Container>
      </section>
    </>
  );
}

function Row({ label, cells }: { label: string; cells: string[] }) {
  return (
    <tr>
      <th className="p-5 text-left font-medium text-[var(--color-earth-700)]">
        {label}
      </th>
      {cells.map((c, i) => (
        <td key={i} className="p-5 text-[var(--color-earth-600)]">
          {c}
        </td>
      ))}
    </tr>
  );
}

function Promise({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div>
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-earth-700)] text-[var(--color-clay-300)] mb-4">
        {icon}
      </div>
      <h3 className="font-display text-xl mb-2">{title}</h3>
      <p className="text-sm text-[var(--color-beige-200)]">{text}</p>
    </div>
  );
}

const FAQS = [
  {
    q: "When and where do you deliver?",
    a: "Every Thursday between 4 PM and 9 PM, anywhere in Bangalore. We start with 24 anchor apartment communities; if yours isn't on the list yet, tell us at signup — we cluster as more neighbours join.",
  },
  {
    q: "What if I'm travelling or don't need it some weeks?",
    a: "One WhatsApp message and we pause that week. Pause forever, skip a week, or switch tiers with zero penalty. No cards on file means no awkward cancellation flows.",
  },
  {
    q: "How is this different from FirstAgro or DeepRooted?",
    a: "We don't run a marketplace. We curate 12 native heirloom varieties from 38 farmer families across 4 microclimates. No exotics, no imports, no SKU bloat. Editorial-first, q-commerce-resistant.",
  },
  {
    q: "Do you accept payments online?",
    a: "Not in v1. Reserve your box via WhatsApp and pay on first delivery (UPI or cash). Card subscriptions launch in v2, alongside annual prepay perks.",
  },
  {
    q: "Are the mangoes really tree-ripened, not carbide-ripened?",
    a: "Yes. Every Devgad Alphonso, Kesar, and Banganapalli ships within 36 hours of being plucked, with the farmer's name and harvest date stamped on the box. Scan the QR to watch the harvest video.",
  },
];
