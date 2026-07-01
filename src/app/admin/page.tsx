import { listWaitlist, listCaptains, getWeeklyBox } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const [waitlist, captains, weekly] = await Promise.all([
    listWaitlist(),
    listCaptains(),
    getWeeklyBox(),
  ]);

  const tierCounts = waitlist.reduce(
    (acc, w) => {
      acc[w.tier] = (acc[w.tier] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl text-[var(--color-earth-800)] mb-1">
          Operations
        </h1>
        <p className="text-sm text-[var(--color-earth-500)]">
          Next delivery: {weekly.forWeekOf} · last edit {new Date(weekly.updatedAt).toLocaleString()}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Waitlist signups" value={waitlist.length} />
        <Stat label="Captain applicants" value={captains.length} />
        <Stat label="Wellness tier %" value={`${pct(tierCounts.wellness ?? 0, waitlist.length)}%`} />
        <Stat label="Discovery tier %" value={`${pct(tierCounts.discovery ?? 0, waitlist.length)}%`} />
      </div>

      <section className="rounded-3xl bg-white border border-[var(--color-border)] p-6">
        <h2 className="font-display text-2xl text-[var(--color-earth-800)] mb-4">
          Tier mix
        </h2>
        <div className="space-y-3">
          {(["family", "wellness", "discovery", "unsure"] as const).map((t) => {
            const n = tierCounts[t] ?? 0;
            const p = pct(n, waitlist.length);
            return (
              <div key={t}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-earth-700)] capitalize">{t}</span>
                  <span className="text-[var(--color-earth-500)]">{n} · {p}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--color-beige-200)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-clay-400)]"
                    style={{ width: `${p}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl bg-white border border-[var(--color-border)] p-6">
        <h2 className="font-display text-2xl text-[var(--color-earth-800)] mb-4">
          Recent waitlist
        </h2>
        {waitlist.length === 0 ? (
          <p className="text-sm text-[var(--color-earth-500)]">No signups yet.</p>
        ) : (
          <ul className="divide-y divide-[var(--color-border)]">
            {waitlist
              .slice(-6)
              .reverse()
              .map((w) => (
                <li key={w.id} className="py-3 flex justify-between text-sm">
                  <span className="text-[var(--color-earth-700)]">
                    {w.name} · <span className="text-[var(--color-earth-500)]">{w.apartment}</span>
                  </span>
                  <span className="text-[var(--color-earth-500)]">
                    {w.tier} · {new Date(w.createdAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl bg-white border border-[var(--color-border)] p-5">
      <p className="text-xs uppercase tracking-widest text-[var(--color-earth-500)] mb-2">
        {label}
      </p>
      <p className="font-display text-4xl text-[var(--color-earth-800)]">{value}</p>
    </div>
  );
}

function pct(n: number, d: number): number {
  if (d <= 0) return 0;
  return Math.round((n / d) * 100);
}
