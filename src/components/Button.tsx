import { cn } from "@/lib/utils";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const styles: Record<Variant, string> = {
  primary:
    "bg-[var(--color-earth-700)] text-[var(--color-beige-50)] hover:bg-[var(--color-earth-800)]",
  secondary:
    "bg-[var(--color-clay-400)] text-white hover:bg-[var(--color-clay-500)]",
  outline:
    "border border-[var(--color-earth-700)] text-[var(--color-earth-700)] hover:bg-[var(--color-earth-700)] hover:text-[var(--color-beige-50)]",
  ghost:
    "text-[var(--color-earth-700)] hover:bg-[var(--color-beige-100)]",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-wide " +
  "transition-all duration-300 rounded-full no-underline whitespace-nowrap";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function Button(
  props: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>,
) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  return (
    <button
      className={cn(base, styles[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function LinkButton(
  props: BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
) {
  const { variant = "primary", size = "md", className, children, href, ...rest } = props;

  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  if (isExternal) {
    return (
      <a
        href={href}
        className={cn(base, styles[variant], sizes[size], className)}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(base, styles[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}
