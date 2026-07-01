import { LinkButton } from "../Button";
import { Container } from "../Container";
import { CommunityChecker } from "../CommunityChecker";
import { CTA, NETWORK_STATS } from "@/lib/data";
import { Truck, Leaf, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative grain overflow-hidden bg-gradient-to-br from-[var(--color-beige-100)] via-[var(--color-beige-50)] to-[var(--color-forest-50)] min-h-screen flex items-center">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at top right, var(--color-clay-200) 0%, transparent 55%)," +
            "radial-gradient(ellipse at bottom left, var(--color-forest-200) 0%, transparent 60%)",
        }}
      />

      {/* subtle floating accents (decorative) */}
      <div
        aria-hidden
        className="absolute top-[18%] right-[8%] w-64 h-64 rounded-full bg-[var(--color-clay-200)]/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-[12%] left-[6%] w-72 h-72 rounded-full bg-[var(--color-forest-200)]/30 blur-3xl"
      />

      <Container className="relative pt-32 md:pt-40 pb-24 md:pb-32 w-full">
        <div className="max-w-3xl fade-up">
          {/* live availability badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-full)] bg-white/70 backdrop-blur-sm border border-[var(--color-border)] shadow-[var(--shadow-xs)] mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-forest-500)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-forest-500)]" />
            </span>
            <span className="text-xs font-medium text-[var(--color-earth-700)] tracking-wide">
              40 slots open for this Thursday · Bangalore
            </span>
          </div>

          <p className="eyebrow mb-6">India&apos;s Premium Native Farm Network</p>
          <h1 className="font-display text-[clamp(2.75rem,8vw,7rem)] text-[var(--color-earth-800)] mb-7 leading-[1.02]">
            Back To<br />
            <em className="text-[var(--color-clay-500)] not-italic">Real Food.</em>
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-earth-600)] leading-relaxed max-w-xl mb-9">
            Native heirloom fruits and vegetables, harvested before dawn and delivered
            to your kitchen every Thursday. Bangalore only.
          </p>

          {/* community checker — primary mid-funnel hook */}
          <div className="mb-7">
            <CommunityChecker />
          </div>

          {/* fallback CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <LinkButton href="/join" size="lg" className="hover-lift">
              Reserve Your Weekly Box
            </LinkButton>
            <LinkButton href="/boxes" size="lg" variant="ghost">
              {CTA.topFunnel}
            </LinkButton>
          </div>

          {/* trust strip */}
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-[var(--color-earth-600)]">
            <Trust icon={<Truck size={14} />}>Thursday deliveries</Trust>
            <Trust icon={<Leaf size={14} />}>
              {NETWORK_STATS.varieties} native varieties
            </Trust>
            <Trust icon={<ShieldCheck size={14} />}>
              {NETWORK_STATS.farmerFamilies} farmer families · QR-traceable
            </Trust>
          </div>
        </div>
      </Container>

      {/* scroll-hint chevron */}
      <div
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-9 rounded-full border border-[var(--color-earth-400)]/40 flex items-start justify-center p-1.5">
          <span className="w-1 h-2 rounded-full bg-[var(--color-earth-500)]/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

function Trust({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="text-[var(--color-clay-500)]">{icon}</span>
      {children}
    </span>
  );
}
