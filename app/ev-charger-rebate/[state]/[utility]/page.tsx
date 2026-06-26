import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { REBATE_PROGRAMS, getRebate } from "@/lib/rebates";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { FaqBlock } from "@/components/FaqBlock";

export function generateStaticParams() {
  return REBATE_PROGRAMS.map((r) => ({ state: r.stateSlug, utility: r.utilitySlug }));
}

export function generateMetadata({ params }: { params: { state: string; utility: string } }): Metadata {
  const r = getRebate(params.state, params.utility);
  if (!r) return {};
  const title = `${r.utility} EV Charger Rebate (${r.stateAbbr}) — Program & How to Apply`;
  return {
    title,
    description: `${r.utility}'s home EV charger rebate: ${r.typicalIncentive}. What it applies to and the official application link.`,
    alternates: { canonical: `/ev-charger-rebate/${r.stateSlug}/${r.utilitySlug}` },
  };
}

export default function UtilityRebatePage({ params }: { params: { state: string; utility: string } }) {
  const r = getRebate(params.state, params.utility);
  if (!r) notFound();

  const faqs = [
    {
      q: `Does ${r.utility} offer an EV charger rebate?`,
      a: `${r.utility} runs ${r.programName}. Typical incentive: ${r.typicalIncentive}. Programs change often — confirm current terms and funding on the official page.`,
    },
    {
      q: `What does the ${r.utility} rebate apply to?`,
      a: `${r.appliesTo}. Some programs cover the charger hardware, some cover the make-ready wiring/panel work, and some pay ongoing off-peak charging credits.`,
    },
    {
      q: `Can I combine a utility rebate with the federal EV charger tax credit?`,
      a: `Often yes — utility rebates and the federal alternative-fuel infrastructure credit are usually separate. Eligibility depends on your location and tax situation; confirm with a tax professional and the program rules.`,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={faqJsonLd(faqs)} />
      <nav className="text-sm text-slate-500">
        <Link href="/ev-charger-rebate" className="hover:text-brand-700">Rebates</Link>
        <span className="mx-1">/</span>
        <span>{r.state}</span>
        <span className="mx-1">/</span>
        <span className="text-slate-700">{r.utility}</span>
      </nav>

      <h1 className="mt-3 text-3xl font-extrabold text-slate-900">{r.utility} EV Charger Rebate</h1>
      <p className="mt-3 text-slate-600">
        {r.utility} ({r.state}) offers EV charging support through {r.programName}. Here&apos;s the
        quick summary and a link to apply on the official program page.
      </p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card term="Program" desc={r.programName} />
        <Card term="Typical incentive" desc={r.typicalIncentive} />
        <Card term="Applies to" desc={r.appliesTo} />
        <Card term="State" desc={r.state} />
      </dl>

      <div className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-5">
        <p className="text-sm text-slate-700">Confirm eligibility, current amount, and apply directly:</p>
        <a
          href={r.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Open the official {r.utility} EV page →
        </a>
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        Planning your install? Run the{" "}
        <Link href="/#calculator" className="font-semibold text-brand-700 hover:underline">load calculator</Link>{" "}
        to size the breaker and wire, and check{" "}
        <Link href="/ev-charger-permit" className="font-semibold text-brand-700 hover:underline">permit requirements</Link>{" "}
        for your city.
      </div>

      <FaqBlock faqs={faqs} title={`${r.utility} rebate FAQ`} />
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
