"use client";

import { useState } from "react";
import { trackConversion } from "@/lib/analytics";

export default function NewsletterSignup({ lang = "en", context = "home" }: { lang?: "en" | "zh"; context?: "home" | "article" | "tracker" }) {
  const zh = lang === "zh";
  const [attempted, setAttempted] = useState(false);
  return <section id="newsletter" aria-labelledby="newsletter-heading" className="bg-slate-900 px-5 py-10 text-white sm:px-6 sm:py-14">
    <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-[1fr_1fr] md:gap-12">
      <div>
        <p className="text-sm font-semibold text-teal-300">{zh ? "免费邮件订阅" : "Free email newsletter"}</p>
        <h2 id="newsletter-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{zh ? "订阅病毒载体产业洞察" : context === "tracker" ? "Get the next clinical update" : "Viral Vector Intelligence"}</h2>
        <p className="mt-3 leading-relaxed text-slate-300">{zh ? "获取慢病毒载体、体内 CAR-T、CMC 与技术转移的新文章。" : "Get new LVV manufacturing analyses, in vivo CAR-T clinical updates and CMC insights delivered to your inbox."}</p>
      </div>
      <form action="https://app.kit.com/forms/9425467/subscriptions" method="post" target="_blank" className="min-w-0 space-y-3" onSubmit={() => {
        setAttempted(true);
        trackConversion("newsletter_submit", { placement: context, language: lang, page_path: location.pathname });
      }}>
        <label htmlFor="newsletter-email" className="block text-sm font-semibold">{zh ? "邮箱地址" : "Email address"}</label>
        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <input id="newsletter-email" name="email_address" type="email" required autoComplete="email" placeholder="you@company.com" className="min-w-0 rounded-lg border border-slate-300 bg-white p-3 text-base text-slate-950" />
          <button className="cursor-pointer rounded-lg bg-teal-300 px-5 py-3 font-bold text-slate-950 hover:bg-teal-200" type="submit">{zh ? "免费订阅" : "Subscribe free"}</button>
        </div>
        <input type="hidden" name="utm_source" value="lentivirusvector.com"/>
        <p role="status" className="text-sm leading-6 text-slate-300">{attempted ? (zh ? "请在新标签页查看 Kit 的提交结果，并按提示确认邮箱。" : "Check the Kit result in the new tab and follow any email confirmation instructions.") : (zh ? "提交后将在新标签页打开 Kit。可随时退订。" : "Kit opens in a new tab to process your signup. Unsubscribe any time.")} <a href="/privacy" className="underline underline-offset-2">{zh ? "隐私政策" : "Privacy policy"}</a></p>
      </form>
    </div>
  </section>;
}
