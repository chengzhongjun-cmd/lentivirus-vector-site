import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { mailSettings } from "@/lib/inquiryDelivery";
import { connection } from "next/server";
export const metadata = {
  title: "Collaborate | LentivirusVector.com",
  description:
    "Contact the editorial team about research, supplier partnerships, educational resources and corrections.",
  alternates: { canonical: "/collaborate" },
};
export default async function Page() {
  await connection();
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">
        Collaboration & contact
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
        Start a technical discussion
      </h1>
      <p className="mt-4 text-lg leading-7 text-slate-600">
        Reach the LentivirusVector.com editorial team about a partnership,
        research question, toolkit request or correction.
      </p>
      <InquiryForm enabled={Boolean(mailSettings())} />
      <p className="mt-7 text-sm text-slate-600">
        Looking for new articles?{" "}
        <Link
          className="font-semibold text-teal-800 underline"
          href="/#newsletter"
        >
          Subscribe to the newsletter
        </Link>
        .
      </p>
    </main>
  );
}
