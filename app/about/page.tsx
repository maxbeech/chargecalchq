import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Calculation Method",
  description:
    "How ChargeCalc HQ sizes EV charger circuits: NEC 625 continuous-load rules, Table 310.16 conductor ampacity, and the NEC 220 standard-method load estimate.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-tight">
      <h1 className="text-3xl font-extrabold text-slate-900">About {SITE.name}</h1>
      <p className="mt-4 text-slate-600">
        {SITE.name} is a free planning tool for homeowners, EV drivers, and electricians quoting Level 2
        charger installs. It turns a few inputs into the breaker size, wire gauge, panel-capacity verdict,
        and a rough install cost — then points you to the right permit office and utility rebate.
      </p>

      <h2 className="mt-8 text-xl font-bold text-slate-900">How the sizing works</h2>
      <ul className="mt-3 space-y-2 text-slate-600">
        <li>
          <strong>Continuous load (NEC 625.41 / 210.20).</strong> EVSE current is multiplied by 1.25, then
          rounded up to the next standard overcurrent device.
        </li>
        <li>
          <strong>Conductor sizing (NEC Table 310.16, 75°C).</strong> Wire is chosen from the breaker size
          for copper or aluminum, with the small-conductor limits of 240.4(D) applied.
        </li>
        <li>
          <strong>Panel capacity.</strong> Spare amps = panel rating − existing calculated load. The charger
          fits if spare amps ≥ 125% of its rating; otherwise the tool flags load management (625.42) or a
          service upgrade.
        </li>
        <li>
          <strong>Load estimate (NEC 220 standard method).</strong> The optional estimator builds an existing
          load from general lighting (3 VA/ft²), small-appliance and laundry circuits with the standard demand
          factor, plus major appliances and HVAC.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-slate-900">Limitations</h2>
      <p className="mt-3 text-slate-600">
        Results are planning estimates using common residential assumptions. They don&apos;t account for
        every local amendment, derating for ambient temperature or conduit fill, long-run voltage drop beyond
        a single size bump, or non-standard equipment. The adopted NEC edition and your local inspector always
        govern. Have a licensed electrician confirm the final design and pull the permit.
      </p>
    </div>
  );
}
