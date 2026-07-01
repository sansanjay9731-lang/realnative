import { Skeleton, SkeletonCard } from "@/components/Skeleton";

export default function Loading() {
  return (
    <section className="py-32 bg-[var(--color-beige-50)] min-h-screen">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10">
        <div className="text-center mb-16 space-y-4">
          <Skeleton className="h-4 w-32 mx-auto rounded-full" />
          <Skeleton className="h-16 md:h-20 w-3/4 mx-auto" />
          <Skeleton className="h-5 w-2/3 mx-auto" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} className="h-[260px]" />
          ))}
        </div>
      </div>
    </section>
  );
}
