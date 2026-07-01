import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("skeleton", className)} {...props} />;
}

/** Card-shaped skeleton for product grids */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-2xl)] bg-[var(--color-card)] border border-[var(--color-border)] p-6 space-y-4",
        className,
      )}
    >
      <Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-lg)]" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="space-y-2 pt-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
      </div>
    </div>
  );
}

/** Hero-sized skeleton block */
export function SkeletonHero() {
  return (
    <section className="min-h-screen flex items-center bg-[var(--color-beige-100)]">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10 pt-32 pb-24 space-y-6">
        <Skeleton className="h-6 w-48 rounded-full" />
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-24 md:h-32 w-3/4 max-w-2xl rounded-[var(--radius-lg)]" />
        <Skeleton className="h-5 w-full max-w-md" />
        <Skeleton className="h-5 w-4/5 max-w-md" />
        <div className="flex gap-3 pt-4">
          <Skeleton className="h-14 w-56 rounded-full" />
          <Skeleton className="h-14 w-48 rounded-full" />
        </div>
      </div>
    </section>
  );
}
