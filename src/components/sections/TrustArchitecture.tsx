import Link from "next/link";
import Image from "next/image";
import { LinkButton } from "../Button";
import { Container } from "../Container";
import { CTA, farms, PHOTOS } from "@/lib/data";
import { MapPin, Wheat } from "lucide-react";

export function TrustArchitecture() {
  // Show 4 featured farms on homepage
  const featured = farms.slice(0, 4);

  return (
    <section className="py-32 bg-[var(--color-earth-50)]">
      <Container>
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Trust Architecture</p>
          <h2 className="font-display text-5xl md:text-6xl text-[var(--color-earth-800)] mb-6">
            Meet the families<br />who grow your food.
          </h2>
          <p className="text-lg text-[var(--color-earth-600)] leading-relaxed">
            38 farmer families. 4 microclimates. Every variety has a name, a face, and a story.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((f) => (
            <Link
              key={f.slug}
              href={`/farms/${f.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] hover:border-[var(--color-clay-300)] transition-all duration-500"
            >
              <div className="aspect-[4/5] bg-gradient-to-br from-[var(--color-earth-200)] to-[var(--color-forest-200)] relative">
                {PHOTOS.farmer[f.slug] && (
                  <Image
                    src={PHOTOS.farmer[f.slug]}
                    alt={`${f.farmerName} — ${f.location}`}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-earth-800)]/85 via-[var(--color-earth-800)]/20 to-transparent" />
                <div className="absolute bottom-0 p-6 text-[var(--color-beige-50)]">
                  <p className="font-display text-2xl mb-1">{f.farmerName}</p>
                  <p className="flex items-center gap-1.5 text-xs text-[var(--color-beige-200)]">
                    <MapPin size={12} /> {f.location}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs text-[var(--color-clay-500)] uppercase tracking-widest mb-2">
                  {f.farmingStyle.split(" · ")[0]}
                </p>
                <p className="text-sm text-[var(--color-earth-600)] mb-3 flex items-center gap-1.5">
                  <Wheat size={14} /> {f.varieties.slice(0, 2).join(" · ")}
                </p>
                <p className="text-xs text-[var(--color-earth-500)]">{f.harvestWindow}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <LinkButton href="/farms" size="lg">
            {CTA.trust}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
