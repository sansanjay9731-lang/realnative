import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for has wandered off the farm. Head back home or explore our boxes.",
};

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-beige-50)] px-6 py-32">
      {/* decorative blur accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[var(--color-clay-200)] opacity-30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-[var(--color-forest-200)] opacity-30 blur-3xl"
      />

      <div className="relative w-full max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-white border border-[var(--color-border)] px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[var(--color-earth-500)]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-clay-400)]" />
          404 · Off the trail
        </p>

        <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] leading-[0.95] text-[var(--color-earth-800)]">
          Wrong harvest,
          <br />
          <span className="italic text-[var(--color-clay-500)]">
            right intentions.
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-[var(--color-earth-500)] max-w-lg mx-auto leading-relaxed">
          The page you&rsquo;re looking for isn&rsquo;t in season &mdash; or
          maybe it never grew here. Try one of the trails below.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-earth-800)] px-7 py-4 text-sm font-medium text-white tap-scale hover:bg-[var(--color-earth-700)] transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to home
          </Link>
          <Link
            href="/boxes"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-earth-300)] bg-white px-7 py-4 text-sm font-medium text-[var(--color-earth-700)] tap-scale hover:border-[var(--color-earth-500)] transition-colors"
          >
            <Search className="w-4 h-4" />
            Browse boxes
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[var(--color-earth-500)]">
          <Link
            href="/farms"
            className="hover:text-[var(--color-earth-800)] transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3 h-3" />
            Our Farms
          </Link>
          <Link
            href="/community"
            className="hover:text-[var(--color-earth-800)] transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3 h-3" />
            Communities
          </Link>
          <Link
            href="/join"
            className="hover:text-[var(--color-earth-800)] transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3 h-3" />
            Join the Club
          </Link>
        </div>
      </div>
    </section>
  );
}
