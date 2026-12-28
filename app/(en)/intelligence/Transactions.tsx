import { transactions } from "@/lib/profiles";

export default function Transactions({id}: {id?: string}) {
  const items = transactions.filter(t => !id || t.organizationId === id);
  if (!items.length) return <p className="mt-3 text-slate-600">No transactions have been added to this profile. Coverage is selective.</p>;
  return <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
    {items.map(t => <li key={t.url} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <time className="font-mono text-sm text-slate-600">{t.date}</time>
      <div>
        {!id && <a className="text-sm font-bold text-teal-800 hover:underline" href={"/companies/"+t.profile.slug}>{t.profile.organization} →</a>}
        <h3 className="mt-1 text-xl font-bold">{t.title}</h3>
        <p className="my-2 max-w-2xl leading-7 text-slate-700">{t.summary}</p>
        <p className="text-sm text-slate-600"><a className="font-semibold text-teal-800 underline" href={t.url}>Company announcement ↗</a> · Public source reviewed {t.checked}</p>
      </div>
    </li>)}
  </ol>;
}
