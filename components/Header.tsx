import Link from "next/link";
import { SITE } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">⚡</span>
          <span>{SITE.name}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
          <Link href="/#calculator" className="hover:text-brand-700">Load Calculator</Link>
          <Link href="/ev-charger-permit" className="hover:text-brand-700">Permits</Link>
          <Link href="/ev-charger-rebate" className="hover:text-brand-700">Rebates</Link>
          <Link href="/guides" className="hover:text-brand-700">Guides</Link>
        </nav>
        <Link
          href="/#calculator"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Run a calc
        </Link>
      </div>
    </header>
  );
}
