import Image from "next/image";
import { Container } from "../Container";
import { Clock, Sparkles } from "lucide-react";
import { PHOTOS } from "@/lib/data";

const drops = [
  {
    title: "Imam Pasand",
    farmer: "Reddy Co-op · Nandyal",
    note: "100 boxes only · pre-order now",
    season: "Available 28 May – 14 June 2026",
    accent: "from-clay-300 to-clay-500",
    photo: PHOTOS.variety["imam-pasand"],
  },
  {
    title: "Wild Jamun",
    farmer: "Thimmaiah Estate · Coorg",
    note: "Hand-foraged · 40 boxes / week",
    season: "First monsoon batch · 8 June onwards",
    accent: "from-forest-400 to-earth-700",
    photo: PHOTOS.variety["wild-jamun"],
  },
  {
    title: "Limited Mallika",
    farmer: "Bhise Family · Devgad",
    note: "Tree-ripened · 12 days of glory",
    season: "Mid June only",
    accent: "from-clay-400 to-earth-500",
    photo: PHOTOS.variety["limited-mallika"],
  },
];

export function FOMOSeasonality() {
  return (
    <section className="py-32 bg-[var(--color-beige-100)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8 mb-16">
          <div>
            <p className="eyebrow mb-4">This Week&rsquo;s Harvest</p>
            <h2 className="font-display text-5xl md:text-6xl text-[var(--color-earth-800)] leading-none">
              Harvested<br />this morning.
            </h2>
          </div>
          <p className="text-[var(--color-earth-600)] max-w-md">
            Rare native varieties drop a few times a season. Native Club members get first
            allocation. Public release is small, fast, and final.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {drops.map((d) => (
            <article
              key={d.title}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--color-earth-700)] grain"
            >
              {d.photo && (
                <Image
                  src={d.photo}
                  alt={`${d.title} — ${d.farmer}`}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className={`absolute inset-0 bg-gradient-to-br mix-blend-multiply opacity-70 ${d.accent.includes("forest")
                ? "from-[var(--color-forest-400)] to-[var(--color-earth-700)]"
                : d.accent.includes("clay-400")
                  ? "from-[var(--color-clay-400)] to-[var(--color-earth-500)]"
                  : "from-[var(--color-clay-300)] to-[var(--color-clay-500)]"
                }`} />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-earth-900)]/80 via-transparent to-[var(--color-earth-900)]/20" />
              <div className="relative h-full p-8 flex flex-col justify-between text-[var(--color-beige-50)]">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
                  <Sparkles size={14} /> Limited Drop
                </div>
                <div>
                  <h3 className="font-display text-4xl mb-2 leading-none">{d.title}</h3>
                  <p className="text-sm text-[var(--color-beige-200)] mb-4">{d.farmer}</p>
                  <p className="text-sm font-medium mb-3">{d.note}</p>
                  <p className="text-xs flex items-center gap-1.5 text-[var(--color-beige-200)]">
                    <Clock size={12} /> {d.season}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
