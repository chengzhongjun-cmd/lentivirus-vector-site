import Link from "next/link";

const base = "/directory/lentiviral-vector-cdmo";

export default function RegionNav({ region }: { region: "us" | "asia" | "europe" }) {
  return <nav aria-label="CDMO directory regions" className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
    {([{ id: "us", href: base, label: "United States" }, { id: "asia", href: base + "/asia", label: "Asia" }, { id: "europe", href: base + "/europe", label: "Europe & UK" }] as const).map(item =>
      <Link key={item.id} href={item.href} aria-current={region === item.id ? "page" : undefined}
        className={"rounded-lg border px-4 py-2.5 text-sm font-semibold " + (region === item.id ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 text-teal-800 hover:bg-teal-50")}>
        {item.label}
      </Link>)}
    <Link href="/directory/gmp-plasmid-dna-suppliers" className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50">GMP plasmid DNA suppliers →</Link>
  </nav>;
}
