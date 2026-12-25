import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/SeoMarkup";
import ValueChainMap from "@/components/ValueChainMap";

const title = "Lentiviral Vector Value Chain | Interactive Industry Map";
const description = "Explore the LVV value chain from vector design and raw materials through manufacturing, analytics and therapeutic development. Find supplier and industry resources.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/value-chain" },
  openGraph: { type:"website", title, description, url:"/value-chain" },
  twitter: { card:"summary", title, description },
};

export default function Page() {
  return <main className="mx-auto max-w-7xl px-5 py-10 text-slate-900 md:py-14">
    <Breadcrumbs items={[{name:"LVV Value Chain",path:"/value-chain"}]} />
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">LVV Value Chain</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">An interactive map of the lentiviral vector industry, from vector design and raw materials to manufacturing, therapeutic applications and commercial delivery. Explore suppliers, technical intelligence and decision-support tools at each stage.</p>
    <ValueChainMap />
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      <Link href="/directory/suppliers" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-teal-700">
        <h2 className="text-lg font-bold text-teal-900">Browse all supplier directories →</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Search global CDMOs, plasmid DNA providers, upstream and downstream suppliers.</p>
      </Link>
      <Link href="/collaborate?type=directory" className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-teal-700">
        <h2 className="text-lg font-bold text-teal-900">Suggest a supplier or resource →</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Help expand coverage of the LVV manufacturing supply chain.</p>
      </Link>
    </div>
  </main>;
}
