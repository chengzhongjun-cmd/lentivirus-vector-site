import type { Metadata } from "next";
import ProcessSupplierPage from "@/components/ProcessSupplierPage";

export const metadata: Metadata = {
  title: "LVV Downstream Suppliers | Lentiviral Vector Manufacturing Directory",
  description: "Global LVV downstream supplier directory for chromatography membranes, depth filters, centrifuges, nucleases, affinity and polishing resins, TFF membranes, systems and controllers.",
  alternates: { canonical: "/directory/lvv-downstream-suppliers" },
};
export default function Page() { return <ProcessSupplierPage direction="downstream" />; }
