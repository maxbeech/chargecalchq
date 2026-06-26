import type { Metadata } from "next";
import Link from "next/link";
import { PERMIT_CITIES } from "@/lib/permits";

export const metadata: Metadata = {
  title: "EV Charger Permit Requirements by City",
  description:
    "Look up Level 2 EV charger permit requirements, typical cost, timeline, and inspections for major US cities, with a direct link to each official permitting authority.",
  alternates: { canonical: "/ev-charger-permit" },
};

export default function PermitIndex() {
  const byState = PERMIT_CITIES.reduce<Record<string, typeof PERMIT_CITIES>>((acc, c) => {
    (acc[c.state] ||= []).push(c);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900">EV Charger Permit Requirements by City</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Installing a 240V Level 2 charger almost always requires an electrical permit and a final
        inspection. Pick your city for typical cost, timeline, the inspection stages, and a link to the
        official authority having jurisdiction (AHJ).
      </p>

      <div className="mt-8 space-y-8">
        {Object.entries(byState).map(([state, cities]) => (
          <div key={state}>
            <h2 className="mb-3 text-lg font-bold text-slate-900">{state}</h2>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {cities.map((c) => (
                <Link
                  key={c.citySlug}
                  href={`/ev-charger-permit/${c.stateSlug}/${c.citySlug}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
                >
                  <div className="font-semibold text-slate-900">{c.city}</div>
                  <div className="mt-1 text-xs text-slate-500">{c.typicalCost}</div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 text-xs text-slate-500">
        Figures are typical planning ranges. Permit fees and processes change — always confirm on the
        linked official AHJ page before filing.
      </p>
    </div>
  );
}
