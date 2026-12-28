import { publicEvidenceNotice, methodologyPath } from "@/lib/supplier-editorial";
import { Breadcrumbs } from "@/components/SeoMarkup";
import { CapabilityDetails } from "@/components/CDMOCapability";
import { capabilityFor } from "@/lib/cdmo-capabilities";
import { notFound } from "next/navigation";
import { profiles, snapshot, labels, indexable, catalog } from "@/lib/profiles";

type Props = {params: Promise<{slug: string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return profiles.map(({slug}) => ({slug}));
}
async function lookup({params}: Props) {
  const {slug} = await params;
  return profiles.find(p => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return {
    title: p.organization + " | U.S. LVV directory profile",
    description: labels[p.category] + " · " + p.organization + " · " + p.location + ". Review the directory evidence and public sources.",
    alternates: {canonical: "/companies/"+p.slug},
    robots: {index: indexable(p), follow: true}
  };
}
export default async function Profile(props: Props) {
  const p = await lookup(props);
  return <main className="mx-auto w-full max-w-5xl px-5 py-12 text-slate-900">
    <Breadcrumbs items={[{name:"LVV supplier directory",path:"/directory/suppliers"},{name:"Global LVV CDMO directory",path:"/directory/lentiviral-vector-cdmo"},{name:"United States",path:"/directory/lentiviral-vector-cdmo/us"},{name:p.organization,path:"/companies/"+p.slug}]} />
    <nav className="flex flex-wrap gap-5 font-semibold text-teal-800">
      <a href={catalog}>← U.S. LVV directory</a><a href="/intelligence#profiles">All profiles</a>
    </nav>
    <header className="my-7 rounded-2xl bg-slate-900 p-7 text-white">
      <p className="text-sm font-bold uppercase tracking-wider text-teal-300">{labels[p.category]} · {snapshot}</p>
      <h1 className="my-4 text-4xl font-bold tracking-tight">{p.organization}</h1>
      <p>{[p.location,...p.states].filter(Boolean).join(" · ")}</p>
      {p.aliases && p.aliases !== p.organization && <p className="mt-3 text-sm text-slate-300">Related names · {p.aliases}</p>}
    </header>
    {!indexable(p) && <p className="mb-6 rounded-lg bg-amber-50 p-4 font-semibold">This record is historical or pending review. Current activity was not independently confirmed in this review.</p>}
    <section className="grid gap-7 md:grid-cols-[2fr_1fr]">
      <div>
        <h2 className="text-2xl font-bold">Directory evidence</h2>
        <p className="my-3 text-sm font-semibold text-teal-800">{p.support}</p>
        <p className="leading-7">{p.evidence}</p>
        {p.category !== p.previous_category && <p className="mt-4">Editorial change · {labels[p.previous_category]} → {labels[p.category]}</p>}
        <h2 className="mt-6 text-xl font-bold">Manufacturing capabilities and GMP intelligence</h2>
        <CapabilityDetails capability={capabilityFor("us-"+p.id)} reviewed={snapshot}/>
        <p className="mt-4 text-sm leading-6 text-slate-600">{publicEvidenceNotice} <a href={methodologyPath} className="underline">Editorial methodology</a>.</p>
      </div>
      <aside className="min-w-0 rounded-xl bg-slate-50 p-5">
        <h2 className="font-bold">Directory sources</h2>
        {p.sources.map((url,i) => <a key={url} href={url} className="mt-3 block break-words text-sm text-teal-800 underline">{i+1}. {new URL(url).hostname} ↗</a>)}
      </aside>
    </section>
    <div className="my-5"><a className="font-semibold text-teal-800 underline" href={"/collaborate?type=directory&company="+encodeURIComponent(p.organization)}>Suggest a correction or submit supporting evidence</a></div>
    <a className="mt-6 inline-block font-bold text-teal-800" href="/intelligence">Corporate intelligence →</a>
  </main>;
}
