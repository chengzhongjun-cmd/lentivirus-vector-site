export default function NewsletterSignup({lang = "en"}: {lang?: "en" | "zh"}) {
  const zh = lang === "zh";
  return <section id="newsletter" className="scroll-mt-32 bg-slate-900 px-6 py-16 text-white">
    <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
      <div><h2 className="text-3xl font-bold">{zh ? "订阅 CGT 产业化洞察" : "Subscribe to CGT industrialization insights"}</h2><p className="mt-3 leading-relaxed text-slate-300">{zh ? "获取慢病毒载体、体内 CAR-T、CMC 与技术转移的新文章。" : "New technical articles on LVV, in vivo CAR-T, CMC and technology transfer, delivered to your inbox."}</p></div>
      <form action="https://app.kit.com/forms/9425467/subscriptions" method="post" target="_blank" className="space-y-3">
        <label htmlFor="newsletter-email" className="block text-sm font-semibold">{zh ? "邮箱地址" : "Email address"}</label>
        <div className="flex flex-wrap gap-2"><input id="newsletter-email" name="email_address" type="email" required autoComplete="email" placeholder="you@company.com" className="min-w-0 flex-1 rounded-lg bg-white p-3 text-slate-950"/><button className="rounded-lg bg-teal-300 px-5 py-3 font-bold text-slate-950" type="submit">{zh ? "订阅" : "Subscribe"}</button></div>
        <input type="hidden" name="utm_source" value="lentivirusvector.com"/>
        <p className="text-sm text-slate-300">{zh ? "订阅通过 Kit 处理，可随时退订。" : "Subscriptions are handled by Kit. Unsubscribe any time."} <a href="/privacy" className="underline">{zh ? "隐私政策" : "Privacy policy"}</a></p>
      </form>
    </div>
  </section>;
}
