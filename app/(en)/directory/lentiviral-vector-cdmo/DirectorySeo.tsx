import { JsonLd } from "@/components/SeoMarkup";
import { SITE } from "@/lib/editorial";
import { rows, base } from "@/lib/global-cdmo";

const faq = [
  {question:"What is a lentivirus CDMO?",answer:"A lentivirus CDMO (also called a lentiviral vector CDMO or LVV CDMO) is a contract development and manufacturing organization that supports lentiviral vector process development, manufacturing and associated quality activities. Its exact GMP scope, release testing, and commercial capability vary by provider and site."},
  {question:"Which CDMOs offer suspension or adherent lentiviral vector manufacturing?",answer:"The platform filter identifies providers whose public materials explicitly describe LVV suspension, adherent, fixed-bed or stable-producer approaches. A missing value means the capability was not established in reviewed sources, not that the provider lacks it."},
  {question:"How should I compare bioreactor scale across lentiviral vector CDMOs?",answer:"Use the reported LVV scale filter to compare the largest disclosed LVV-specific volume. Nominal reactor volume, working volume, a platform offering and a completed GMP batch are not equivalent. Broader AAV or viral-vector facility volumes and fixed-bed surface areas are excluded from the numeric filter."},
  {question:"How can I identify clinical or commercial GMP LVV suppliers?",answer:"Use the reported GMP service-stage filter and read the evidence notes. A commercial-scale service offering is not proof that a specific LVV product has received marketing authorization, that a batch has been released, or that a site has capacity available. Confirm current scope, quality systems and relevant release experience with the supplier."},
  {question:"Can a lentiviral vector CDMO also supply GMP plasmid DNA and fill-finish?",answer:"Some providers advertise integrated plasmid DNA and/or fill-finish services. The integration filter identifies publicly described offerings; verify whether plasmid manufacturing and sterile filling are in-house, outsourced, co-located, and suitable for your program. A plasmid design service alone is not evidence of GMP plasmid manufacture."},
  {question:"When were the public sources reviewed?",answer:"Each record displays its recorded public-source review date. Additional checked dates identify specific capability evidence reviewed more recently. These are not vendor confirmations, site audits, regulatory endorsements or promises of manufacturing availability. Use the listing update link to submit corrections and public supporting evidence."},
];
export function DirectoryItemList({region}:{region?:string}) {
 const path=region==="United States"?base+"/us":region==="Asia"?base+"/asia":region==="Europe & UK"?base+"/europe":base;
 const visible=rows.filter(r=>r.core&&(!region||r.region===region));
 return <JsonLd data={{"@context":"https://schema.org","@type":"ItemList","@id":SITE+path+"#cdmo-list",name:(region?region+" ":"Global ")+"lentivirus CDMO directory",itemListOrder:"https://schema.org/ItemListUnordered",numberOfItems:visible.length,itemListElement:visible.map((r,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Organization",name:r.name,url:SITE+(r.profile??base+"#"+r.id),description:r.status+" — "+r.location}}))}}/>;
}
export function DirectoryFaq() {
 return <section id="cdmo-faq" className="mt-10 border-t border-slate-200 pt-8">
  <JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))}}/>
  <h2 className="mb-4 text-2xl font-bold">Lentivirus CDMO FAQs</h2>
  <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">{faq.map(f=><details key={f.question} className="p-4"><summary className="cursor-pointer font-semibold text-teal-900">{f.question}</summary><p className="mt-2 text-sm leading-6 text-slate-700">{f.answer}</p></details>)}</div>
 </section>;
}
