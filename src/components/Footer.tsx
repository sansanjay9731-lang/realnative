import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-32 bg-[var(--color-earth-800)] text-[var(--color-beige-100)] py-20">
      <Container>
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl text-[var(--color-beige-50)] mb-4">Real Native</h2>
            <p className="text-sm text-[var(--color-beige-200)] max-w-sm leading-relaxed">
              India&apos;s premium native farm network. Curated by harvest, delivered to Bangalore homes
              who refuse industrial food.
            </p>
            <p className="eyebrow mt-8 text-[var(--color-clay-300)]">
              12 native varieties · 38 farmer families · 4 microclimates
            </p>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-[var(--color-clay-300)]">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/farms">The Farms</Link></li>
              <li><Link href="/boxes">Subscription Boxes</Link></li>
              <li><Link href="/community">Apartment Community</Link></li>
              <li><Link href="/story">Our Story</Link></li>
              <li><Link href="/journal">Journal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-4 text-[var(--color-clay-300)]">Reach Us</h3>
            <ul className="space-y-3 text-sm">
              <li>WhatsApp: <a href="https://wa.me/919000000000">+91 90000 00000</a></li>
              <li>Email: <a href="mailto:hello@realnative.in">hello@realnative.in</a></li>
              <li>Bangalore delivery only</li>
              <li>Thursdays · 7am – 11am</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--color-earth-700)] flex flex-col md:flex-row justify-between gap-4 text-xs text-[var(--color-beige-300)]">
          <p>© {new Date().getFullYear()} Real Native. Bangalore. All harvests honoured.</p>
          <div className="flex gap-6">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
