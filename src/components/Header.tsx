"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LinkButton } from "./Button";
import { Container } from "./Container";
import { CTA } from "@/lib/data";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/farms", label: "Farms" },
  { href: "/boxes", label: "Boxes" },
  { href: "/community", label: "Community" },
  { href: "/story", label: "Our Story" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;

        setProgress(pct);
        setScrolled(y > 24);

        // hide on scroll-down past 200, show on scroll-up
        if (y > 200) {
          if (y > lastY + 4) setHidden(true);
          else if (y < lastY - 4) setHidden(false);
        } else {
          setHidden(false);
        }

        lastY = y;
        raf = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      data-scrolled={scrolled}
      data-hidden={hidden && !open}
      className={cn(
        "fixed top-0 inset-x-0 z-[var(--z-header)]",
        "transition-[transform,background,box-shadow,padding] duration-[var(--duration-base)] ease-[var(--ease-out-quart)]",
        scrolled
          ? "bg-[var(--color-beige-50)]/92 backdrop-blur-xl shadow-[var(--shadow-sm)]"
          : "bg-transparent",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-[padding] duration-[var(--duration-base)]",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <Link
          href="/"
          className={cn(
            "font-display tracking-tight text-[var(--color-earth-800)] transition-[font-size] duration-[var(--duration-base)]",
            scrolled ? "text-xl" : "text-2xl",
          )}
          onClick={() => setOpen(false)}
        >
          REAL <span className="text-[var(--color-clay-500)]">NATIVE</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-sm text-[var(--color-earth-700)]">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="relative py-2 hover:text-[var(--color-clay-500)] transition-colors group"
            >
              {n.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--color-clay-400)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-quart)]" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <LinkButton href="/join" size="sm">
            {CTA.final}
          </LinkButton>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden p-2 -mr-2 text-[var(--color-earth-700)] tap-scale rounded-full"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {/* scroll progress bar */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 -bottom-px h-0.5 bg-[var(--color-clay-400)] origin-left transition-opacity duration-[var(--duration-base)]",
          scrolled ? "opacity-100" : "opacity-0",
        )}
        style={{ transform: `scaleX(${progress / 100})` }}
      />

      {/* mobile drawer */}
      <div
        className={cn(
          "md:hidden absolute inset-x-0 top-full border-t border-[var(--color-border)] bg-[var(--color-beige-50)] shadow-[var(--shadow-lg)]",
          "transition-[transform,opacity] duration-[var(--duration-base)] ease-[var(--ease-out-quart)]",
          open
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-2 opacity-0 pointer-events-none",
        )}
      >
        <Container className="py-7 flex flex-col gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-3 text-lg text-[var(--color-earth-800)] border-b border-[var(--color-beige-200)] last:border-b-0 tap-scale"
            >
              {n.label}
            </Link>
          ))}
          <LinkButton
            href="/join"
            size="md"
            className="mt-4 self-stretch justify-center"
          >
            {CTA.final}
          </LinkButton>
        </Container>
      </div>
    </header>
  );
}
