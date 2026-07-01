import { listWaitlist } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function WaitlistPage() {
  const entries = await listWaitlist();
  const sorted = [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div>
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="font-display text-4xl text-[var(--color-earth-800)]">
            Waitlist
          </h1>
          <p className="text-sm text-[var(--color-earth-500)]">
            {entries.length} signup{entries.length === 1 ? "" : "s"}
          </p>
        </div>
        <a
          href={`data:application/json,${encodeURIComponent(JSON.stringify(entries, null, 2))}`}
          download={`waitlist-${new Date().toISOString().slice(0, 10)}.json`}
          className="text-sm underline text-[var(--color-earth-600)]"
        >
          Download JSON
        </a>
      </div>

      <div className="rounded-3xl bg-white border border-[var(--color-border)] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[var(--color-beige-200)] text-left">
            <tr>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Phone</th>
              <th className="p-3 font-medium">Apartment</th>
              <th className="p-3 font-medium">Tier</th>
              <th className="p-3 font-medium">Notes</th>
              <th className="p-3 font-medium">Signed up</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-[var(--color-earth-500)]">
                  No signups yet.
                </td>
              </tr>
            ) : (
              sorted.map((w) => (
                <tr key={w.id}>
                  <td className="p-3 text-[var(--color-earth-800)]">{w.name}</td>
                  <td className="p-3 font-mono text-xs">
                    <a
                      href={`https://wa.me/${w.phone.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-[var(--color-earth-700)]"
                    >
                      {w.phone}
                    </a>
                  </td>
                  <td className="p-3 text-[var(--color-earth-600)]">{w.apartment}</td>
                  <td className="p-3 capitalize">
                    <span className="px-2 py-0.5 rounded-full bg-[var(--color-clay-100)] text-[var(--color-clay-600)] text-xs">
                      {w.tier}
                    </span>
                  </td>
                  <td className="p-3 text-[var(--color-earth-500)] max-w-xs truncate">
                    {w.notes}
                  </td>
                  <td className="p-3 text-[var(--color-earth-500)] text-xs">
                    {new Date(w.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
