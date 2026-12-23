import { profiles, snapshot, changes, labels, transactions, catalog } from "@/lib/profiles";
import Transactions from "./Transactions";

export const metadata = {
  title: "LVV corporate intelligence | Transactions & organization profiles",
  description: "Browse U.S. LVV directory profiles, selected corporate acquisitions and changes in editorial classification.",
  alternates: {canonical: "/intelligence"}
};

export default function Intelligence() {
  return <main className="mx-auto w-full max-w-6xl px-5 py-12 text-slate-900">
    <a href={catalog} className="font-semibold text-teal-800">← U.S. LVV directory</a>
    <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">Corporate intelligence</h1>
    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Follow ownership changes and acquisitions across organizations in the U.S. directory. Transactions can involve other divisions and do not establish LVV activity.</p>
    <nav className="my-9 grid gap-3 rounded-2xl bg-slate-900 p-6 text-white sm:grid-cols-3">
      {([["transactions","Selected transactions",transactions.length],["changes","Directory changes",changes.length],["profiles","Organization profiles",profiles.length]] as const).map(([key,label,n]) =>
        <a key={key} href={"#"+key} className="rounded-lg p-2 hover:bg-slate-800"><span className="mr-3 text-3xl font-bold text-teal-300">{n}</span>{label} ↓</a>)}
    </nav>
    <h2 id="transactions" className="text-2xl font-bold">Selected transactions</h2>
    <p className="mt-2 text-slate-600">Listed by announcement date. Each entry links to the original disclosure.</p>
    <Transactions/>
    <section id="changes" className="my-10 rounded-xl bg-teal-50 p-6">
      <h2 className="text-2xl font-bold">Directory changes · {snapshot}</h2>
      <p className="my-3">These entries reflect editorial reclassification since the previous snapshot. The dates of any underlying business changes may differ.</p>
      {changes.map(p => <p key={p.id} className="mt-2"><a href={"/companies/"+p.slug} className="font-bold text-teal-900 underline">{p.organization}</a> · {labels[p.previous_category]} → {labels[p.category]}</p>)}
    </section>
    <h2 id="profiles" className="text-2xl font-bold">Organization profiles</h2>
    <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{profiles.map(p =>
      <li key={p.id}><a className="block h-full rounded-xl border border-slate-200 p-4 hover:border-teal-700" href={"/companies/"+p.slug}>
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">{labels[p.category]}</span>
        <span className="mt-1 block font-bold text-teal-900">{p.organization} →</span>
      </a></li>)}</ul>
  </main>;
}
