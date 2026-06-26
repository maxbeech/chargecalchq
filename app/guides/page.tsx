import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EV Charger Install Guides — Breaker & Wire Sizing, Panel Capacity",
  description:
    "Plain-English guides to installing a Level 2 EV charger: NEC 625 breaker and wire sizing, checking panel capacity, load management vs panel upgrade, and what inspectors look for.",
  alternates: { canonical: "/guides" },
};

const GUIDES = [
  {
    h: "Breaker and wire size for a Level 2 charger",
    p: "Because an EVSE runs at full current for hours, the NEC treats it as a continuous load and requires the circuit at 125% of the charger's rating. A 48A charger therefore needs a 60A breaker and 6 AWG copper; a 40A charger needs a 50A breaker and 8 AWG copper. The load calculator does this automatically and also picks the aluminum equivalent.",
  },
  {
    h: "How to check if your panel has spare capacity",
    p: "Find your panel rating (stamped on the main breaker — usually 100A, 150A, or 200A) and subtract your existing calculated load. If the remaining amps are at least 125% of the charger's rating, you're clear. If you don't know your existing load, the calculator's NEC 220 estimator builds it from your home's square footage and major appliances.",
  },
  {
    h: "Load management vs. a panel upgrade",
    p: "If the panel is tight, you don't always need a costly service upgrade. NEC 625.42 permits an energy-management system (EMS) that automatically reduces or pauses charging when the home approaches its limit. That often lets you keep a high-amp charger for a fraction of the cost of upsizing the service.",
  },
  {
    h: "What the inspector checks",
    p: "Expect the inspector to confirm the breaker matches the wire gauge, the circuit is dedicated, the EVSE is on a GFCI-protected or listed-equipment circuit as required, the conductor is rated for the terminations, and the working clearances are met. Pulling the permit before work starts keeps this routine.",
  },
];

export default function Guides() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900">EV Charger Install Guides</h1>
      <p className="mt-3 text-slate-600">
        Short, practical references for planning a home Level 2 charger install. Pair them with the{" "}
        <Link href="/#calculator" className="font-semibold text-brand-700 hover:underline">load calculator</Link>.
      </p>
      <div className="mt-8 space-y-5">
        {GUIDES.map((g) => (
          <article key={g.h} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">{g.h}</h2>
            <p className="mt-2 leading-relaxed text-slate-600">{g.p}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-xs text-slate-500">
        Educational guidance only, based on common NEC 625/220 residential practice. Your adopted code
        edition and local amendments control; verify with a licensed electrician and your inspector.
      </p>
    </div>
  );
}
