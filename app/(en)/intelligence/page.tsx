import { Breadcrumbs } from "@/components/SeoMarkup";
import { profiles, snapshot, changes, labels, catalog } from "@/lib/profiles";

export const metadata = {
  title: "LVV corporate intelligence | Organization profiles & directory changes",
  description: "Browse U.S. LVV directory organization profiles and changes in editorial classification.",
  alternates: {canonical: "/intelligence"}
};

export default function Intelligence() {
  return <main className="mx-auto w-full max-w-6xl px-5 py-12 text-slate-900">
    <Breadcrumbs items={[{"name": "Corporate intelligence", "path": "/intelligence"}]} />
    <a href={catalog} className="font-semibold text-teal-800">← U.S. LVV directory</a>
    <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">Corporate intelligence</h1>
    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Explore organizations in the U.S. LVV directory and review changes in their editorial classification.</p>
    <nav className="my-9 grid gap-3 rounded-2xl bg-slate-900 p-6 text-white sm:grid-cols-2">
      {([["changes","Directory changes",changes.length],["profiles","Organization profiles",profiles.length]] as const).map(([key,label,n]) =>
        <a key={key} href={"#"+key} className="rounded-lg p-2 hover:bg-slate-800"><span className="mr-3 text-3xl font-bold text-teal-300">{n}</span>{label} ↓</a>)}
    </nav>
    <section id="changes" className="my-10 rounded-xl bg-teal-50 p-6">
      <h2 className="text-2xl font-bold">Directory changes · {snapshot}</h2>
      <p className="my-3">These entries reflect editorial reclassification since the previous snapshot. The dates of any underlying business changes may differ. Classification reflects evidence coverage, not a judgment of company quality or current operating ability. <a href="/terms#editorial-methodology" className="underline">Editorial methodology</a>.</p>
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
