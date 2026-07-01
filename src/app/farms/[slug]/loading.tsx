import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <Skeleton className="aspect-[16/7] rounded-none" />
      <section className="py-20 bg-[var(--color-beige-50)]">
        <div className="mx-auto w-full max-w-5xl px-6 md:px-10 grid md:grid-cols-3 gap-12">
          <aside className="space-y-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-full" />
              </div>
            ))}
          </aside>
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-10 w-5/6" />
            <Skeleton className="h-10 w-4/6" />
            <div className="space-y-2 pt-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-10/12" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
