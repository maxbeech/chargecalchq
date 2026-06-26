import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-600 text-white">⚡</span>
              {SITE.name}
            </div>
            <p className="mt-3 max-w-xs">{SITE.tagline}. A free planning tool for EV charger installs.</p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-slate-900">Tools</h3>
            <ul className="space-y-1">
              <li><Link href="/#calculator" className="hover:text-brand-700">NEC 625 Load Calculator</Link></li>
              <li><Link href="/ev-charger-permit" className="hover:text-brand-700">Permit Requirements</Link></li>
              <li><Link href="/ev-charger-rebate" className="hover:text-brand-700">Utility Rebates</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-slate-900">Reference</h3>
            <ul className="space-y-1">
              <li><Link href="/guides" className="hover:text-brand-700">Install Guides</Link></li>
              <li><Link href="/about" className="hover:text-brand-700">About & Method</Link></li>
              <li><a href="/llms.txt" className="hover:text-brand-700">llms.txt</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
          <p>
            Estimates are for planning only and are not a substitute for a licensed electrician or
            your local authority having jurisdiction (AHJ). Sizing assumes NEC 625/220 residential
            defaults; your installation may differ. Always pull a permit and have work inspected.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} {SITE.name}. Not affiliated with any utility, charger brand, or code body.</p>
        </div>
      </div>
    </footer>
  );
}
