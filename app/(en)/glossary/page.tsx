import { Breadcrumbs } from "@/components/SeoMarkup";
import {SITE} from "@/lib/editorial";
import {root,terms,reviewed} from "@/lib/glossary";
import IndexList from "./IndexList";

const title="Lentiviral Vector Technical Glossary";
export const metadata={title:title+" | LentivirusVector.com",description:"Look up lentiviral vector terminology, from LVV and functional titer to VCN, potency and CMC. Includes Chinese names and links to regulatory references.",alternates:{canonical:SITE+root}};
export default function Glossary(){
  const schema={"@context":"https://schema.org","@type":"DefinedTermSet",name:title,url:SITE+root,
    hasDefinedTerm:terms.map(t=>({"@type":"DefinedTerm",name:t.name,url:SITE+root+"/"+t.slug,description:t.definition}))};
  return <main className="mx-auto max-w-6xl px-5 py-10 text-slate-950 sm:py-16">
    <Breadcrumbs items={[{"name": "LVV glossary", "path": "/glossary"}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Technical reference · <time dateTime={reviewed}>{reviewed}</time></p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
    <p className="my-6 max-w-3xl text-lg leading-8 text-slate-700">Search by English name, abbreviation or Chinese term. Open an entry for an example, related concepts and a regulatory reference.</p>
    <IndexList/>
    <p className="mt-8 text-sm leading-6 text-slate-600">Definitions by the LentivirusVector.com editorial team. For the precise meaning in a study, check the original report. <a className="text-teal-800 underline" href="/collaborate">Suggest a term or correction</a></p>
  </main>;
}
