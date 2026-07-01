import { SkeletonHero, SkeletonCard } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <SkeletonHero />
      <section className="py-24 bg-[var(--color-beige-50)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 grid md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>
    </>
  );
}
