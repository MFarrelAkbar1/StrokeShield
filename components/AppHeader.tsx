"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROLES = [
  { href: "/pasien", label: "Patient", sub: "Ibu Sri" },
  { href: "/dokter", label: "Clinician", sub: "Dashboard" },
] as const;

/** Prototype banner + demo role switch (stands in for auth). */
export function AppHeader() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-20 bg-bg">
      <div role="note" className="bg-red px-4 py-1.5 text-center text-[13px] font-bold text-white">
        Prototype — sample data, not for clinical use
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink px-[max(3vw,16px)] py-2">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          Stroke<span className="text-emd">Shield</span>
        </Link>
        <nav aria-label="Demo role" className="flex rounded-full border-[1.5px] border-ink p-0.5 text-sm font-bold">
          {ROLES.map((r) => {
            const on = path.startsWith(r.href);
            return (
              <Link
                key={r.href}
                href={r.href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-10 items-center gap-1.5 rounded-full px-3.5 ${on ? "bg-ink text-bg" : "hover:bg-panel"}`}
              >
                {r.label}
                <span className={`hidden font-medium sm:inline ${on ? "opacity-70" : "text-mute"}`}>· {r.sub}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
