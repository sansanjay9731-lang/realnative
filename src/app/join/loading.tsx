import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <section className="py-32 bg-[var(--color-beige-50)] min-h-screen">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 max-w-2xl">
        <div className="text-center mb-12 space-y-4">
          <Skeleton className="h-4 w-32 mx-auto rounded-full" />
          <Skeleton className="h-16 md:h-20 w-3/4 mx-auto" />
          <Skeleton className="h-5 w-2/3 mx-auto" />
        </div>
        <div className="rounded-[var(--radius-3xl)] bg-white border border-[var(--color-border)] p-10 space-y-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-12 w-full rounded-[var(--radius-md)]" />
            </div>
          ))}
          <Skeleton className="h-14 w-full rounded-full mt-4" />
        </div>
      </div>
    </section>
  );
}
