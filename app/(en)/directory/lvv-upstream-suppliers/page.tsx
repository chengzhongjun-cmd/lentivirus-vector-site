import type { Metadata } from "next";
import ProcessSupplierPage from "@/components/ProcessSupplierPage";

export const metadata: Metadata = {
  title: "LVV Upstream Suppliers | Lentiviral Vector Manufacturing Directory",
  description: "Global LVV upstream supplier directory for HEK293 media, transfection reagents, enhancers, cell culture supplements and bioreactors. Search, filter and export public product records.",
  alternates: { canonical: "/directory/lvv-upstream-suppliers" },
};
export default function Page() { return <ProcessSupplierPage direction="upstream" />; }
