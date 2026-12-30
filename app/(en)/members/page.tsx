import type { Metadata } from "next";
import MemberDashboard from "@/components/MemberDashboard";
export const metadata: Metadata = {
  title: "Free member account | LentivirusVector.com",
  description: "Sign in to your free account to access downloads, save comparisons and follow clinical updates.",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
    <MemberDashboard />
  </main>;
}
