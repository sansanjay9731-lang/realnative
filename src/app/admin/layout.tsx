import Link from "next/link";

export const metadata = {
  title: "Admin · REAL NATIVE",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-beige-100)]">
      <header className="bg-[var(--color-earth-900)] text-[var(--color-beige-100)]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between gap-6 flex-wrap">
          <Link href="/admin" className="font-display text-xl tracking-wide">
            REAL NATIVE <span className="text-[var(--color-clay-300)]">· admin</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/admin" className="hover:text-[var(--color-clay-300)]">
              Overview
            </Link>
            <Link href="/admin/waitlist" className="hover:text-[var(--color-clay-300)]">
              Waitlist
            </Link>
            <Link href="/admin/captains" className="hover:text-[var(--color-clay-300)]">
              Captains
            </Link>
            <Link href="/admin/weekly-box" className="hover:text-[var(--color-clay-300)]">
              Weekly box
            </Link>
            <Link href="/" className="text-[var(--color-beige-300)] hover:text-white">
              ↗ site
            </Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 md:px-10 py-10">{children}</main>
    </div>
  );
}
