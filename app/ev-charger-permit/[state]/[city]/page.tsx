import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PERMIT_CITIES, getCity } from "@/lib/permits";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { FaqBlock } from "@/components/FaqBlock";

export function generateStaticParams() {
  return PERMIT_CITIES.map((c) => ({ state: c.stateSlug, city: c.citySlug }));
}

export function generateMetadata({ params }: { params: { state: string; city: string } }): Metadata {
  const c = getCity(params.state, params.city);
  if (!c) return {};
  const title = `EV Charger Permit in ${c.city}, ${c.stateAbbr} — Cost, Timeline & Rules`;
  return {
    title,
    description: `How to permit a Level 2 EV charger in ${c.city}, ${c.state}: ${c.typicalCost}, ${c.typicalTimeline}. Inspections and the official ${c.ahjName} link.`,
    alternates: { canonical: `/ev-charger-permit/${c.stateSlug}/${c.citySlug}` },
  };
}

export default function CityPermitPage({ params }: { params: { state: string; city: string } }) {
  const c = getCity(params.state, params.city);
  if (!c) notFound();

  const faqs = [
    {
      q: `Do I need a permit to install an EV charger in ${c.city}?`,
      a: c.permitRequired
        ? `Yes. A new 240V dedicated circuit for a Level 2 charger requires an electrical permit from ${c.ahjName} and a final inspection.`
        : `Typically yes for a new dedicated circuit — confirm with ${c.ahjName}.`,
    },
    {
      q: `How much does an EV charger permit cost in ${c.city}, ${c.stateAbbr}?`,
      a: `The electrical permit itself typically runs ${c.typicalCost}. This is separate from the electrician's labor and materials. Confirm the current fee with ${c.ahjName}.`,
    },
    {
      q: `How long does it take to get the permit?`,
      a: `${c.typicalTimeline}. ${c.onlinePermitting ? "Online/over-the-counter permitting is available for simple single-circuit installs." : "Plan for in-person filing."}`,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={faqJsonLd(faqs)} />
      <nav className="text-sm text-slate-500">
        <Link href="/ev-charger-permit" className="hover:text-brand-700">Permits</Link>
        <span className="mx-1">/</span>
        <span>{c.state}</span>
        <span className="mx-1">/</span>
        <span className="text-slate-700">{c.city}</span>
      </nav>

      <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
        EV Charger Permit Requirements in {c.city}, {c.stateAbbr}
      </h1>
      <p className="mt-3 text-slate-600">
        Here&apos;s what to expect when permitting a Level 2 (240V) EV charger install in {c.city}.
        These are typical planning figures — always confirm current rules on the official {c.ahjName} site.
      </p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card term="Permit required?" desc={c.permitRequired ? "Yes — electrical permit" : "Check with AHJ"} />
        <Card term="Typical permit cost" desc={c.typicalCost} />
        <Card term="Typical timeline" desc={c.typicalTimeline} />
        <Card term="Online permitting" desc={c.onlinePermitting ? "Available" : "In-person"} />
        <Card term="Inspections" desc={c.inspections.join(", ")} />
        <Card term="Authority (AHJ)" desc={c.ahjName} />
      </dl>

      <div className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-5">
        <p className="text-sm text-slate-700">
          File your permit and confirm current fees directly with the authority:
        </p>
        <a
          href={c.ahjUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Open {c.ahjName} →
        </a>
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Before you file</h2>
        <p className="mt-2 text-sm text-slate-600">
          Most permit applications ask for the charger&apos;s rated amperage and the new breaker size.
          Run the{" "}
          <Link href="/#calculator" className="font-semibold text-brand-700 hover:underline">
            NEC 625 load calculator
          </Link>{" "}
          first to get the breaker, wire gauge, and confirm your panel has the spare capacity — that&apos;s
          exactly what the inspector checks.
        </p>
      </div>

      <FaqBlock faqs={faqs} title={`EV charger permit FAQ — ${c.city}`} />
    </div>
  );
}

function Card({ term, desc }: { term: string; desc: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{term}</dt>
      <dd className="mt-1 font-semibold text-slate-900">{desc}</dd>
    </div>
  );
}
