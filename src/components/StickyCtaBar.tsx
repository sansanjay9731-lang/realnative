"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Mobile-only sticky bottom CTA.
 * Reveals after user scrolls past hero (~70% of viewport height).
 * Hidden on /join, /admin, and any route that already has its own primary CTA above the fold.
 */
export function StickyCtaBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  const blocked =
    pathname === "/join" ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/api");

  useEffect(() => {
    if (blocked) {
      setShow(false);
      document.body.setAttribute("data-has-cta-bar", "false");
      return;
    }

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const triggerY = window.innerHeight * 0.7;
        const next = window.scrollY > triggerY;
        setShow(next);
        document.body.setAttribute("data-has-cta-bar", next ? "true" : "false");
        raf = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      document.body.setAttribute("data-has-cta-bar", "false");
    };
  }, [blocked, pathname]);

  if (blocked) return null;

  return (
    <div
      role="region"
      aria-label="Reserve your box"
      className={cn(
        "md:hidden fixed inset-x-0 bottom-0 z-[var(--z-cta-bar)]",
        "transition-transform duration-[var(--duration-base)] ease-[var(--ease-spring)]",
        show ? "translate-y-0" : "translate-y-full",
      )}
      style={{
        paddingBottom: "var(--safe-bottom)",
      }}
    >
      <div className="relative">
        {/* fade-to-bg gradient for visual separation */}
        <div
          aria-hidden
          className="absolute -top-8 inset-x-0 h-8 bg-gradient-to-t from-[var(--color-beige-50)] to-transparent pointer-events-none"
        />
        <div className="bg-white/95 backdrop-blur-xl border-t border-[var(--color-border)] shadow-[var(--shadow-xl)]">
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-earth-500)] leading-none mb-1">
                Weekly box · pause anytime
              </p>
              <p className="text-base font-medium text-[var(--color-earth-800)] truncate">
                From <span className="font-display text-xl">₹1,499</span>
                <span className="text-sm text-[var(--color-earth-500)]"> / wk</span>
              </p>
            </div>
            <Link
              href="/join"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[var(--radius-full)] bg-[var(--color-earth-800)] hover:bg-[var(--color-earth-900)] text-[var(--color-beige-50)] font-medium text-sm tap-scale transition-colors shrink-0"
            >
              <ShoppingBag size={16} />
              Reserve
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
