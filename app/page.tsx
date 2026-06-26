import Link from "next/link";
import { LoadCalculator } from "@/components/LoadCalculator";
import { FaqBlock } from "@/components/FaqBlock";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { PERMIT_CITIES } from "@/lib/permits";
import { REBATE_PROGRAMS } from "@/lib/rebates";

const FAQS = [
  {
    q: "What size breaker and wire do I need for a Level 2 EV charger?",
    a: "An EVSE is a continuous load, so NEC 625.41 requires the circuit at 125% of the charger's rated current. A 48A charger needs a 60A breaker on 6 AWG copper; a 40A charger needs a 50A breaker on 8 AWG copper; a 32A charger needs a 40A breaker on 8 AWG copper. Use the calculator above for your exact amperage.",
  },
  {
    q: "How do I know if my electrical panel can handle an EV charger?",
    a: "Subtract your existing calculated load from your panel rating to find spare capacity. If the spare amps are at least 125% of the charger's rated current, your panel can carry it. If not, you can dial the charger down, add a NEC 625.42 load-management device, or upgrade the service.",
  },
  {
    q: "Do I need a permit to install an EV charger?",
    a: "In almost every US jurisdiction, yes — installing a new 240V dedicated circuit requires an electrical permit and a final inspection. Many cities now offer same-day online EV charger permits. Check your city on the permit lookup.",
  },
  {
    q: "Are there rebates for installing a home EV charger?",
    a: "Many electric utilities offer rebates for the charger, the make-ready wiring, or off-peak charging enrollment, and a federal tax credit may apply in eligible areas. Amounts and eligibility change often — use the rebate lookup to jump to your utility's official program page.",
  },
  {
    q: "Is this calculator a substitute for an electrician?",
    a: "No. It is a planning tool that applies standard NEC 625/220 residential assumptions. Your final breaker, wire, and panel decisions must be made by a licensed electrician per your adopted NEC edition and verified by your local inspector.",
  },
];

export default function Home() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE.name,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    url: SITE.url,
    description: SITE.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <JsonLd data={[appLd, faqJsonLd(FAQS)]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-14 text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800">
            NEC Article 625 · Free · No sign-up
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Can your panel handle a Level 2 EV charger?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Get the required breaker size, wire gauge, panel-capacity verdict, and an install cost
            estimate in seconds — then look up your local permit rules and utility rebates.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="#calculator" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-brand-700">
              Run the load calculator
            </Link>
            <Link href="/ev-charger-permit" className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              Permit lookup
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10">
        <LoadCalculator />
      </section>

      {/* Permit + rebate teasers */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Permit requirements by city</h2>
            <p className="mt-2 text-sm text-slate-600">Cost, timeline, inspections and the official AHJ application link.</p>
            <ul className="mt-4 grid grid-cols-2 gap-1.5 text-sm">
              {PERMIT_CITIES.slice(0, 8).map((c) => (
                <li key={c.citySlug}>
                  <Link className="text-brand-700 hover:underline" href={`/ev-charger-permit/${c.stateSlug}/${c.citySlug}`}>
                    {c.city}, {c.stateAbbr}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/ev-charger-permit" className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline">All cities →</Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">Utility rebate lookup</h2>
            <p className="mt-2 text-sm text-slate-600">Jump straight to your utility&apos;s official EV charger rebate program.</p>
            <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm">
              {REBATE_PROGRAMS.slice(0, 6).map((r) => (
                <li key={r.utilitySlug}>
                  <Link className="text-brand-700 hover:underline" href={`/ev-charger-rebate/${r.stateSlug}/${r.utilitySlug}`}>
                    {r.utility} ({r.stateAbbr})
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/ev-charger-rebate" className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline">All utilities →</Link>
          </div>
        </div>
      </section>

      <FaqBlock faqs={FAQS} />
    </>
  );
}
