import InquiryForm from "@/components/InquiryForm";
import { Suspense } from "react";
export const metadata = {title:"Collaborate | LentivirusVector.com", alternates:{canonical:"/collaborate"}};
export default function Page() {
 return <main className="mx-auto max-w-3xl px-6 py-16"><p className="font-semibold text-teal-800">Collaboration & contact</p><h1 className="mt-4 text-4xl font-bold">Start a technical discussion</h1><p className="mt-5 text-lg text-slate-600">For biotech and CDMO teams, suppliers, research partners, or educational toolkit inquiries. Please share only non-confidential information.</p><Suspense fallback={<p>Loading inquiry options…</p>}><InquiryForm contact={process.env.COLLABORATION_EMAIL ?? ""}/></Suspense><p className="mt-8 text-sm text-slate-600">For new articles only, <a className="underline" href="/#newsletter">subscribe to the newsletter</a>. Collaboration is exploratory; no response time or service is guaranteed.</p></main>;
}
