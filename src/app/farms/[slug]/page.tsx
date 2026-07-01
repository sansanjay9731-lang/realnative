import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { farms, varieties, CTA, PHOTOS } from "@/lib/data";
import { MapPin, Calendar, Sprout, Award, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return farms.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata(props: PageProps<"/farms/[slug]">) {
  const { slug } = await props.params;
  const farm = farms.find((f) => f.slug === slug);
  if (!farm) return { title: "Farm not found · REAL NATIVE" };
  return {
    title: `${farm.farmerName} · ${farm.name} · REAL NATIVE`,
    description: `${farm.story} — ${farm.location}.`,
  };
}

export default async function FarmPage(props: PageProps<"/farms/[slug]">) {
  const { slug } = await props.params;
  const farm = farms.find((f) => f.slug === slug);
  if (!farm) notFound();

  const grownHere = varieties.filter((v) => v.farmSlug === slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="aspect-[5/3] md:aspect-[16/7] bg-gradient-to-br from-[var(--color-earth-400)] via-[var(--color-clay-400)] to-[var(--color-forest-500)] grain relative">
          {PHOTOS.farmer[farm.slug] && (
            <Image
              src={PHOTOS.farmer[farm.slug]}
              alt={`${farm.farmerName} at ${farm.name}`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-earth-900)]/85 via-[var(--color-earth-800)]/30 to-[var(--color-earth-800)]/40" />
          <Container className="absolute inset-0 flex flex-col justify-end pb-12">
            <Link
              href="/farms"
              className="inline-flex items-center gap-2 text-[var(--color-beige-100)] mb-6 text-sm hover:underline w-fit"
            >
              <ArrowLeft size={14} /> Back to farms
            </Link>
            <p className="eyebrow text-[var(--color-beige-100)] mb-4">
              {farm.region}
            </p>
            <h1 className="font-display text-6xl md:text-8xl text-[var(--color-beige-50)] leading-none mb-4">
              {farm.farmerName}
            </h1>
            <p className="text-2xl text-[var(--color-beige-100)] font-display italic">
              {farm.name}
            </p>
          </Container>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-[var(--color-beige-50)]">
        <Container size="md">
          <div className="grid md:grid-cols-3 gap-12">
            <aside className="md:col-span-1">
              <dl className="space-y-5 text-sm">
                <Pair icon={<MapPin size={14} />} label="Location" value={farm.location} />
                <Pair icon={<Sprout size={14} />} label="Acres" value={`${farm.acres} acres`} />
                <Pair icon={<Award size={14} />} label="Style" value={farm.farmingStyle} />
                <Pair icon={<Calendar size={14} />} label="Harvest" value={farm.harvestWindow} />
                <Pair label="Experience" value={`${farm.yearsExperience} years`} />
                <Pair label="Microclimate" value={farm.microclimate} />
              </dl>
            </aside>

            <article className="md:col-span-2 space-y-6">
              <p className="font-display text-3xl text-[var(--color-earth-800)] leading-snug">
                {farm.story}
              </p>
              <p className="text-[var(--color-earth-600)] leading-relaxed">
                Every harvest at {farm.name.split(" ").slice(0, 2).join(" ")} starts
                before sunrise. The cold-chain truck pulls in by 9 AM, and your box
                lands in Bangalore by the next morning — never older than 36 hours
                between tree and table.
              </p>
              <p className="text-[var(--color-earth-600)] leading-relaxed">
                {farm.farmerName} is one of 38 farmer families in the REAL NATIVE
                network. We pay a 30–40% premium over the mandi rate, settle every
                Friday, and don&rsquo;t middleman a single rupee through aggregators.
              </p>
              <blockquote className="border-l-4 border-[var(--color-clay-400)] pl-6 text-xl text-[var(--color-earth-700)] italic font-display">
                &ldquo;You can&rsquo;t hurry a mango. The tree knows when it&rsquo;s ready.
                The supermarket doesn&rsquo;t.&rdquo;
                <footer className="not-italic text-sm text-[var(--color-earth-500)] mt-3 font-sans">
                  — {farm.farmerName}
                </footer>
              </blockquote>
            </article>
          </div>
        </Container>
      </section>

      {/* Varieties from this farm */}
      {grownHere.length > 0 && (
        <section className="py-20 bg-[var(--color-beige-100)]">
          <Container size="md">
            <p className="eyebrow mb-3">What grows here</p>
            <h2 className="font-display text-4xl text-[var(--color-earth-800)] mb-10">
              From {farm.location.split(",")[0]} to your kitchen.
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {grownHere.map((v) => (
                <div
                  key={v.slug}
                  className="rounded-2xl bg-white border border-[var(--color-border)] overflow-hidden flex flex-col"
                >
                  {PHOTOS.variety[v.slug] && (
                    <div className="relative aspect-[3/2] bg-[var(--color-beige-100)]">
                      <Image
                        src={PHOTOS.variety[v.slug]}
                        alt={v.name}
                        fill
                        sizes="(min-width:640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-2xl text-[var(--color-earth-800)]">
                        {v.name}
                      </h3>
                      {v.giStatus && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-clay-100)] text-[var(--color-clay-600)]">
                          {v.giStatus}
                        </span>
                      )}
                    </div>
                    <p className="text-xs uppercase tracking-widest text-[var(--color-earth-500)] mb-3">
                      {v.season}
                    </p>
                    <p className="text-sm text-[var(--color-earth-600)] leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-20 bg-[var(--color-earth-800)] text-[var(--color-beige-100)] text-center">
        <Container size="sm">
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Taste {farm.farmerName.split(" ")[0]}&rsquo;s harvest.
          </h2>
          <p className="text-[var(--color-beige-200)] mb-8">
            Reserve a weekly box and we&rsquo;ll route {farm.farmerName.split(" ")[0]}&rsquo;s
            picks straight to your door.
          </p>
          <LinkButton href="/join" variant="secondary" size="lg">
            {CTA.subscription}
          </LinkButton>
        </Container>
      </section>
    </>
  );
}

function Pair({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[var(--color-earth-500)] mb-1">
        {icon}
        {label}
      </dt>
      <dd className="text-[var(--color-earth-800)]">{value}</dd>
    </div>
  );
}
