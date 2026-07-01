import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  size?: "sm" | "md" | "lg" | "xl";
};

export function Container({
  className,
  size = "lg",
  ...props
}: Props) {
  const max = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
  }[size];

  return (
    <div
      className={cn("mx-auto w-full px-6 md:px-10", max, className)}
      {...props}
    />
  );
}
