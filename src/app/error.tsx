"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error("[real-native:error-boundary]", error);
  }, [error]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-beige-50)] px-6 py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[var(--color-clay-200)] opacity-30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[var(--color-earth-200)] opacity-30 blur-3xl"
      />

      <div className="relative w-full max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-white border border-[var(--color-border)] px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[var(--color-clay-500)]">
          <AlertTriangle className="w-3 h-3" />
          Something went off-script
        </p>

        <h1 className="mt-6 font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95] text-[var(--color-earth-800)]">
          A small bump on the
          <br />
          <span className="italic text-[var(--color-clay-500)]">
            farm road.
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-[var(--color-earth-500)] max-w-lg mx-auto leading-relaxed">
          We hit an unexpected hiccup while loading this page. Try once more
          &mdash; usually that does the trick.
        </p>

        {error?.digest && (
          <p className="mt-4 text-xs font-mono text-[var(--color-earth-400)]">
            Reference · {error.digest}
          </p>
        )}

        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-earth-800)] px-7 py-4 text-sm font-medium text-white tap-scale hover:bg-[var(--color-earth-700)] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-earth-300)] bg-white px-7 py-4 text-sm font-medium text-[var(--color-earth-700)] tap-scale hover:border-[var(--color-earth-500)] transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to home
          </Link>
        </div>

        <p className="mt-10 text-sm text-[var(--color-earth-500)]">
          Still stuck? Write to us at{" "}
          <a
            href="mailto:hello@realnative.in"
            className="text-[var(--color-earth-800)] underline underline-offset-4 decoration-[var(--color-clay-400)] hover:decoration-2"
          >
            hello@realnative.in
          </a>
        </p>
      </div>
    </section>
  );
}
