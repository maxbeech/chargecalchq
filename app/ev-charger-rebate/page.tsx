import type { Metadata } from "next";
import Link from "next/link";
import { REBATE_PROGRAMS } from "@/lib/rebates";

export const metadata: Metadata = {
  title: "EV Charger Rebates by Utility",
  description:
    "Find home EV charger rebates and make-ready incentives from major US electric utilities, with a direct link to each official program page.",
  alternates: { canonical: "/ev-charger-rebate" },
};

export default function RebateIndex() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900">EV Charger Rebates by Utility</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Many electric utilities help cover the cost of a home Level 2 charger or the make-ready wiring.
        Pick your provider to see the program and jump to the official application page.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {REBATE_PROGRAMS.map((r) => (
          <Link
            key={r.utilitySlug}
            href={`/ev-charger-rebate/${r.stateSlug}/${r.utilitySlug}`}
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">{r.utility}</span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">{r.stateAbbr}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{r.programName}</p>
            <p className="mt-1 text-xs text-slate-400">{r.typicalIncentive}</p>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-xs text-slate-500">
        Incentive amounts and eligibility change frequently. Treat figures as historical/typical and
        confirm the current terms on each utility&apos;s official program page.
      </p>
    </div>
  );
}
