import Link from "next/link";

const base = "/directory/lentiviral-vector-cdmo";

export default function RegionNav({ region }: { region: "all" | "us" | "asia" | "europe" }) {
  return <div className="mb-6 border-b border-slate-200 pb-4">
    <nav aria-label="Directory category" className="mb-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
      <Link href="/directory/suppliers" className="text-teal-800 hover:underline">Suppliers</Link>
      <span aria-hidden="true" className="text-slate-400">/</span>
      <Link href={base} className="text-teal-900 hover:underline">LVV CDMO</Link>
      <Link href="/directory/gmp-plasmid-dna-suppliers" className="ml-auto text-teal-800 hover:underline">GMP plasmid DNA suppliers →</Link>
    </nav>
    <nav aria-label="Filter LVV CDMO by region" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-slate-600">Region</span>
      {([{ id: "all", href: base, label: "All regions" }, { id: "us", href: base + "/us", label: "United States" }, { id: "asia", href: base + "/asia", label: "Asia" }, { id: "europe", href: base + "/europe", label: "Europe & UK" }] as const).map(item =>
        <Link key={item.id} href={item.href} aria-current={region === item.id ? "page" : undefined}
          className={"rounded-lg border px-4 py-2.5 text-sm font-semibold " + (region === item.id ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 text-teal-800 hover:bg-teal-50")}>
          {item.label}
        </Link>)}
    </nav>
  </div>;
}
