import { LinkButton } from "../Button";
import { Container } from "../Container";
import { QrCode, MapPin, Calendar, Sprout } from "lucide-react";

export function QRTraceability() {
  return (
    <section className="py-32 bg-[var(--color-earth-900)] text-[var(--color-beige-100)] overflow-hidden">
      <Container>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Phone mockup */}
          <div className="relative order-2 md:order-1">
            <div className="mx-auto w-72 h-[560px] bg-[var(--color-earth-800)] rounded-[3rem] border-4 border-[var(--color-earth-700)] p-3 shadow-2xl">
              <div className="w-full h-full bg-[var(--color-beige-50)] rounded-[2.4rem] p-6 text-[var(--color-earth-800)] overflow-hidden">
                <div className="flex justify-between items-center mb-6 text-xs text-[var(--color-earth-500)]">
                  <span>realnative.in/trace</span>
                  <QrCode size={14} />
                </div>
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--color-clay-300)] to-[var(--color-clay-500)] mb-4 flex items-center justify-center text-white font-display text-4xl">
                  Alphonso
                </div>
                <h3 className="font-display text-2xl mb-1">Vikram Bhise</h3>
                <p className="text-xs text-[var(--color-earth-500)] mb-4">Devgad, Sindhudurg</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2"><MapPin size={12} /> 12-acre orchard · since 1962</div>
                  <div className="flex items-center gap-2"><Calendar size={12} /> Harvested 22 May 2026 · 5:40 am</div>
                  <div className="flex items-center gap-2"><Sprout size={12} /> Natural farming · zero carbide</div>
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--color-border)] text-xs text-[var(--color-earth-500)]">
                  Tap to watch the harvest video →
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 md:order-2">
            <p className="eyebrow text-[var(--color-clay-300)] mb-4">Traceability</p>
            <h2 className="font-display text-5xl md:text-6xl text-[var(--color-beige-50)] mb-8">
              Every fruit<br />has a story.
            </h2>
            <p className="text-lg text-[var(--color-beige-200)] leading-relaxed mb-8">
              Scan the QR on your box. See the farmer&apos;s face, the harvest date, the soil report,
              the GI certification. Watch a video shot at the orchard that morning.
            </p>
            <ul className="space-y-3 text-[var(--color-beige-200)] mb-10">
              <li className="flex gap-3"><span className="text-[var(--color-clay-300)]">·</span> Farmer name, photo, village</li>
              <li className="flex gap-3"><span className="text-[var(--color-clay-300)]">·</span> Exact harvest date & time</li>
              <li className="flex gap-3"><span className="text-[var(--color-clay-300)]">·</span> Soil & water reports</li>
              <li className="flex gap-3"><span className="text-[var(--color-clay-300)]">·</span> GI certificate (where applicable)</li>
            </ul>
            <LinkButton href="/trace" size="lg" variant="secondary">
              Experience Full Transparency
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
