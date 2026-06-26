export function FaqBlock({ faqs, title = "Frequently asked questions" }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">{title}</h2>
      <dl className="space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-xl border border-slate-200 bg-white p-5">
            <dt className="font-semibold text-slate-900">{f.q}</dt>
            <dd className="mt-2 text-slate-600">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
