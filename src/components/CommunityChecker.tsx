"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, MapPin, Search, AlertCircle } from "lucide-react";
import { communities } from "@/lib/data";
import { cn } from "@/lib/utils";

type Status = "idle" | "matched" | "missing";

export function CommunityChecker({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return communities
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) || c.area.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [query]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function pick(name: string) {
    setQuery(name);
    setStatus("matched");
    setOpen(false);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (filtered.length > 0) {
      pick(filtered[activeIndex]?.name ?? filtered[0].name);
      return;
    }
    if (query.trim().length >= 2) {
      setStatus("missing");
      setOpen(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const dark = variant === "dark";

  return (
    <div ref={rootRef} className="relative w-full max-w-md">
      <form
        onSubmit={onSubmit}
        className={cn(
          "flex items-center gap-2 rounded-[var(--radius-full)] pl-5 pr-1.5 py-1.5 transition-all duration-[var(--duration-base)]",
          dark
            ? "bg-white/12 backdrop-blur-md border border-white/20"
            : "bg-white border border-[var(--color-border)] shadow-[var(--shadow-md)]",
          status === "matched" &&
            "ring-[3px] ring-[var(--color-forest-300)]/40 border-[var(--color-forest-400)]",
          status === "missing" &&
            "ring-[3px] ring-[var(--color-clay-300)]/40 border-[var(--color-clay-400)]",
        )}
      >
        <MapPin
          size={18}
          className={cn(
            "shrink-0",
            dark ? "text-[var(--color-clay-300)]" : "text-[var(--color-clay-500)]",
          )}
        />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setStatus("idle");
            setActiveIndex(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Your apartment or area in Bangalore"
          aria-label="Check delivery to your apartment"
          autoComplete="off"
          className={cn(
            "flex-1 bg-transparent outline-none text-base py-2.5 min-w-0",
            dark
              ? "text-white placeholder:text-white/60"
              : "text-[var(--color-earth-800)] placeholder:text-[var(--color-earth-400)]",
          )}
        />
        <button
          type="submit"
          aria-label="Check"
          className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--color-earth-800)] hover:bg-[var(--color-earth-900)] text-[var(--color-beige-50)] tap-scale transition-colors"
        >
          <Search size={16} />
        </button>
      </form>

      {/* dropdown */}
      {open && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-[var(--radius-lg)] bg-white shadow-[var(--shadow-xl)] border border-[var(--color-border)] overflow-hidden scale-in z-20">
          {filtered.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onMouseEnter={() => setActiveIndex(i)}
              onClick={() => pick(c.name)}
              className={cn(
                "w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors",
                activeIndex === i
                  ? "bg-[var(--color-beige-100)]"
                  : "hover:bg-[var(--color-beige-50)]",
              )}
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--color-earth-800)] truncate">
                  {c.name}
                </p>
                <p className="text-xs text-[var(--color-earth-500)] truncate">
                  {c.area} · {c.households.toLocaleString("en-IN")} homes
                </p>
              </div>
              <span className="text-xs text-[var(--color-forest-600)] shrink-0 inline-flex items-center gap-1">
                <CheckCircle2 size={12} /> Delivers
              </span>
            </button>
          ))}
        </div>
      )}

      {/* status messages */}
      {status === "matched" && (
        <div className="mt-3 inline-flex items-center gap-2 text-sm px-4 py-2 rounded-[var(--radius-full)] bg-[var(--color-forest-100)] text-[var(--color-forest-700)] fade-in">
          <CheckCircle2 size={16} />
          <span>
            We deliver to <b>{query}</b> · next Thursday slot open
          </span>
          <button
            onClick={() => router.push("/join")}
            className="ml-1 underline font-medium hover:text-[var(--color-forest-800)]"
          >
            Reserve →
          </button>
        </div>
      )}
      {status === "missing" && (
        <div className="mt-3 inline-flex items-center gap-2 text-sm px-4 py-2 rounded-[var(--radius-full)] bg-[var(--color-clay-100)] text-[var(--color-clay-600)] fade-in">
          <AlertCircle size={16} />
          <span>
            Not in your community yet — be the first.
          </span>
          <button
            onClick={() => router.push("/community")}
            className="ml-1 underline font-medium hover:text-[var(--color-clay-700)]"
          >
            Apply as Captain →
          </button>
        </div>
      )}
    </div>
  );
}
