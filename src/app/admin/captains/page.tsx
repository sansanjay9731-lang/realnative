import { listCaptains } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function CaptainsAdmin() {
  const entries = await listCaptains();
  const sorted = [...entries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div>
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="font-display text-4xl text-[var(--color-earth-800)]">
            Captain applications
          </h1>
          <p className="text-sm text-[var(--color-earth-500)]">
            {entries.length} applicant{entries.length === 1 ? "" : "s"}
          </p>
        </div>
        <a
          href={`data:application/json,${encodeURIComponent(JSON.stringify(entries, null, 2))}`}
          download={`captains-${new Date().toISOString().slice(0, 10)}.json`}
          className="text-sm underline text-[var(--color-earth-600)]"
        >
          Download JSON
        </a>
      </div>

      {sorted.length === 0 ? (
        <p className="rounded-2xl bg-white border border-[var(--color-border)] p-8 text-center text-[var(--color-earth-500)]">
          No captain applications yet.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {sorted.map((c) => (
            <article
              key={c.id}
              className="rounded-3xl bg-white border border-[var(--color-border)] p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h2 className="font-display text-2xl text-[var(--color-earth-800)]">
                    {c.name}
                  </h2>
                  <p className="text-xs text-[var(--color-earth-500)]">
                    {new Date(c.createdAt).toLocaleString()}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${c.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1 rounded-full bg-[var(--color-forest-100)] text-[var(--color-forest-700)] font-medium"
                >
                  WhatsApp
                </a>
              </div>
              <p className="text-sm text-[var(--color-earth-700)] mb-1">
                <span className="text-[var(--color-earth-500)]">Community: </span>
                {c.apartment}, {c.area}
              </p>
              <p className="text-sm text-[var(--color-earth-700)] mb-3 font-mono">
                {c.phone}
              </p>
              {c.whyMe && (
                <p className="text-sm text-[var(--color-earth-600)] border-t border-[var(--color-border)] pt-3 leading-relaxed">
                  {c.whyMe}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
