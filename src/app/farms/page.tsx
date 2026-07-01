import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { farms, NETWORK_STATS, CTA, PHOTOS } from "@/lib/data";
import { MapPin, Sprout, Award, Users } from "lucide-react";

export const metadata = {
  title: "The Farms · REAL NATIVE",
  description:
    "38 farmer families across 4 Indian microclimates. Meet the people who grow your weekly box of native heirloom produce.",
};

export default function FarmsPage() {
  return (
    <>
      <section className="py-24 md:py-32 bg-gradient-to-b from-[var(--color-forest-50)] to-[var(--color-beige-50)]">
        <Container size="md" className="text-center">
          <p className="eyebrow text-[var(--color-forest-600)] mb-4">The Network</p>
          <h1 className="font-display text-6xl md:text-7xl text-[var(--color-earth-800)] leading-none mb-8">
            38 farmer families.<br />4 microclimates.<br />One Thursday box.
          </h1>
          <p className="text-lg text-[var(--color-earth-600)] max-w-2xl mx-auto leading-relaxed">
            Every variety we ship traces back to a farmer we&rsquo;ve eaten meals with.
            No middlemen, no anonymous aggregator depots — just direct relationships
            built over harvest seasons.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-[var(--color-beige-50)] border-y border-[var(--color-border)]">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat label="Native varieties" value={NETWORK_STATS.varieties} icon={<Sprout size={20} />} />
            <Stat label="Farmer families" value={NETWORK_STATS.farmerFamilies} icon={<Users size={20} />} />
            <Stat label="Microclimates" value={NETWORK_STATS.microclimates} icon={<MapPin size={20} />} />
            <Stat label="GI-certified zones" value={3} icon={<Award size={20} />} />
          </div>
        </Container>
      </section>

      <section className="py-24 bg-[var(--color-beige-50)]">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            {farms.map((f) => (
              <Link
                key={f.slug}
                href={`/farms/${f.slug}`}
                className="group block rounded-3xl overflow-hidden bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-earth-400)] transition"
              >
                <div className="aspect-[3/2] bg-gradient-to-br from-[var(--color-earth-300)] via-[var(--color-clay-300)] to-[var(--color-forest-300)] relative grain">
                  {PHOTOS.farmer[f.slug] && (
                    <Image
                      src={PHOTOS.farmer[f.slug]}
                      alt={`${f.name} — ${f.region}`}
                      fill
                      sizes="(min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-earth-900)]/85 via-[var(--color-earth-800)]/20 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-8">
                    <div className="text-white">
                      <p className="text-xs uppercase tracking-widest opacity-90 mb-1">
                        {f.region}
                      </p>
                      <h2 className="font-display text-3xl leading-none">
                        {f.name}
                      </h2>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-sm text-[var(--color-earth-500)] mb-1">
                    {f.farmerName} · {f.yearsExperience} years
                  </p>
                  <p className="text-[var(--color-earth-700)] mb-4 leading-relaxed">
                    {f.story}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {f.varieties.slice(0, 4).map((v) => (
                      <span
                        key={v}
                        className="text-xs px-3 py-1 rounded-full bg-[var(--color-beige-200)] text-[var(--color-earth-700)]"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-[var(--color-clay-500)] group-hover:text-[var(--color-clay-600)] font-medium">
                    Read full story →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 bg-[var(--color-earth-800)] text-[var(--color-beige-100)] text-center">
        <Container size="sm">
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Eat with the farmer&rsquo;s name on the box.
          </h2>
          <p className="text-[var(--color-beige-200)] mb-8">
            Every Thursday box ships with a farmer card. Scan the QR for the harvest
            video.
          </p>
          <LinkButton href="/join" variant="secondary" size="lg">
            {CTA.subscription}
          </LinkButton>
        </Container>
      </section>
    </>
  );
}

function Stat({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div>
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-forest-100)] text-[var(--color-forest-600)] mb-3">
        {icon}
      </div>
      <p className="font-display text-5xl text-[var(--color-earth-800)] mb-1">
        {value}
      </p>
      <p className="text-xs uppercase tracking-widest text-[var(--color-earth-500)]">
        {label}
      </p>
    </div>
  );
}
