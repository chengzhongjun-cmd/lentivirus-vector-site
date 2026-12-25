"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";
import Toolbox from "@/components/Toolbox";

type Lang = "en" | "zh";

type Insight = {
  title: string;
  tag: string;
  link: string;
  status: "live" | "coming-soon";
  readTime: string;
  publishedAt?: string;
  summary?: string;
};

function validateInsights(insights: readonly Insight[]) {
  return insights.every(
    (insight) =>
      typeof insight.title === "string" &&
      insight.title.length > 0 &&
      typeof insight.tag === "string" &&
      insight.tag.length > 0 &&
      typeof insight.link === "string" &&
      insight.link.startsWith("/") &&
      (insight.status === "live" || insight.status === "coming-soon")
  );
}

export default function HomePage({lang}: {lang: Lang}) {
  const localArticle = (path: string) => lang === "zh" ? "/zh" + path : path;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const copy = {
    en: {
      collaboration: {
        title: "Collaboration & Contact",
        subtitle: "Choose a topic to prepare an inquiry for our editorial team.",
        cards: [
          ["CDMOs & Biotechs", "Discuss LVV USP/DSP workflows, yield and impurity trade-offs, scale-up, process characterization, tech transfer readiness, and PPQ planning."],
          ["Suppliers & Technology Providers", "Explore application fit for filters, chromatography media, single-use systems, analytical tools, and CGT manufacturing materials."],
          ["Research & Strategic Partners", "Exchange perspectives on targeted lentiviral vectors, in-vivo CAR-T manufacturing challenges, and translational CMC strategy."],
          ["Sponsorship", "Discuss reaching a specialized audience of viral vector and cell and gene therapy professionals."],
        ],
        action: "Prepare an inquiry",
        note: "Independent educational content. Collaboration inquiries are exploratory and subject to appropriate confidentiality and conflict-of-interest review.",
      },
      expertise: {
        title: "Technical Focus: From Process Development to Manufacturing Readiness",
        items: [
          ["USP", "Suspension cell culture, transient transfection, harvest strategy, scale-sensitive process variables.", "/articles/lvv-upstream-manufacturing"],
          ["DSP", "Clarification, nuclease treatment, chromatography, UF/DF, filtration, and recovery / impurity trade-offs.", "/articles/lvv-downstream-purification-platforms"],
          ["Analytical Development", "Explore FDA potency assurance expectations, target-cell functional titer, assay variability and therapeutic biological activity for targeted LVV.", "/articles/fda-potency-assurance-in-vivo-car-t"],
          ["CMC & PPQ", "Risk-based process characterization, analytical readiness, control strategy, comparability, and validation planning.", "/articles/qbd-vs-speed"],
          ["Tech Transfer", "Knowledge transfer packages, equipment fit, CDMO alignment, gap assessments, and receiving-site readiness.", "/articles/tech-transfer-destroys-car-t-startups"],
          ["In-Vivo CAR-T", "Targeted-vector considerations, scalable purification, product-quality attributes, and emerging manufacturing challenges.", "/articles/in-vivo-car-t-clinical-results-2026"],
        ],
      },
      resources: {
        title: "Clinical tracker & supplier directories",
        tracker: "In vivo CAR-T clinical tracker",
        studies: "Browse reported studies by target or sponsor. Review cohort size, follow-up and safety findings alongside the original disclosures.",
        open: "Explore clinical studies",
        directory: "Global lentiviral vector CDMO directory",
        sites: "Filter by region and evidence category. Review supplier disclosures across the US, Asia, Europe and UK and export your results.",
        browse: "Browse the directory",
      },
      blogTitle: "Latest Articles",
      blogSubtitle:
        "Flagship essays and practical frameworks for cell and gene therapy leaders.",
      labels: {
        search: "Search articles...",
        read: "Read Article →",
      },
      toolboxTitle: "Toolbox",
      toolboxBody:
        "Educational templates and generalized frameworks designed to help biotech professionals think systematically about manufacturing and operational challenges.",
      toolbox: [
        "LVV Tech Transfer Readiness Checklist",
        "CDMO Due Diligence Scorecard",
        "CMC Risk Assessment Matrix",
        "Process Characterization Study Plan",
        "AI-CMC Documentation Workflow Template",
      ],
      insights: [
        {"title":"Implications of FDA’s 2026 Potency Assurance Guidance for Targeted Lentiviral Vector-Based In Vivo CAR-T","tag":"Analytical Development","link":"/articles/fda-potency-assurance-in-vivo-car-t","status":"live","readTime":"7 min read","publishedAt":"2026-12-25","summary":"How FDA’s November 2026 final guidance reshapes target-cell potency assays, functional titer interpretation, tLVV manufacturing controls, comparability and clinical development."},
        {"title":"Anito-cel vs. Carvykti: FDA Approval, Clinical Evidence and Sales Outlook","tag":"Clinical Intelligence","link":"/articles/anito-cel-vs-carvykti","status":"live","readTime":"4 min read","publishedAt":"2026-12-22","summary":"What supported FDA accelerated approval of Zenddmya? Compare the myeloma trials, neurological safety signals and treatment volumes behind a $2–4 billion annual sales scenario."},
        {"title":"Lentiviral Vector Manufacturing: A Comprehensive Guide for Cell and Gene Therapy Professionals","tag":"Manufacturing Intelligence","link":"/articles/lentiviral-vector-manufacturing","status":"live","readTime":"8 min read","publishedAt":"2026-12-20","summary":"Explore lentiviral vector manufacturing, CMC strategy, regulatory expectations, manufacturing costs and the emerging in vivo CAR-T landscape."},
        {"title":"Lentiviral Vector Downstream Purification: From Conventional Capture to Next-Generation Platforms","tag":"LVV Manufacturing · DSP","link":"/articles/lvv-downstream-purification-platforms","status":"live","readTime":"16 min read","publishedAt":"2026-12-20","summary":"An evidence-based comparison of conventional and emerging LVV purification platforms, functional recovery, impurity clearance and in vivo CAR-T quality considerations."},
        {
          "title": "Lentiviral Vector Upstream Manufacturing in the Era of In Vivo CAR-T",
          "tag": "LVV Manufacturing · USP",
          "link": "/articles/lvv-upstream-manufacturing",
          "status": "live",
          "readTime": "5 min read",
          "publishedAt": "2026-12-13",
          "summary": "A literature-based perspective on suspension production, stable producer cells, intensified manufacturing and product-quality considerations for in vivo CAR-T."
        },
        {
          "title": "Beyond Functional Titer: Linking Targeted LVV Quality to Tissue-Level Pharmacodynamics and Clinical Outcomes",
          "tag": "CMC Strategy",
          "link": "/articles/beyond-functional-titer",
          "status": "live",
          "readTime": "6 min read",
          "publishedAt": "2026-12-11",
          "summary": "A scientific perspective connecting targeted LVV quality, cellular pharmacology, tissue-level B-cell depletion and clinical outcomes."
        },
        {
          title: "In Vivo CAR-T Clinical Update 2026: CD19/CD20 and BCMA Results",
          tag: "Market Intelligence",
          link: "/articles/in-vivo-car-t-clinical-results-2026",
          status: "live",
          readTime: "7 min read",
          publishedAt: "2026-11-25",
          summary: "Compare early CD19/CD20 and BCMA clinical results, Kelonia’s three dose levels, response durability and implications for lentiviral vector potency.",
        },
        {
          title: "The Cost of Failure: How Poor Tech Transfer Destroys CAR-T Startups",
          tag: "Tech Transfer",
          link: "/articles/tech-transfer-destroys-car-t-startups",
          status: "live",
          readTime: "12 min read",
          summary: "Why tacit process knowledge, receiving-site readiness and weak transfer governance can turn promising CAR-T science into costly execution failures.",
        },
        {
          title: "QbD vs. Speed: Finding the Phase I/II CMC Sweet Spot",
          tag: "CMC Strategy",
          link: "/articles/qbd-vs-speed",
          status: "live",
          readTime: "18 min read",
          summary: "A framework for prioritizing phase-appropriate process understanding and control without slowing early clinical access unnecessarily.",
        },
        {
          title: "Why LVV Remains the Backbone for In Vivo CAR-T",
          tag: "Market Intelligence",
          link: "/articles/why-lvv-remains-backbone-in-vivo-car-t",
          status: "coming-soon",
          readTime: "Coming soon",
        },
        {
          title: "The AI Advantage in Quality Operations and CMC Documentation",
          tag: "AI + CMC",
          link: "/articles/ai-advantage-quality-cmc-documentation",
          status: "coming-soon",
          readTime: "Coming soon",
        },
      ] satisfies readonly Insight[],
      insightBody:
        "Educational analysis combining publicly discussed process science, manufacturing strategy, AI-enabled workflows, and operational lessons across the CGT ecosystem.",
    },
    zh: {
      collaboration: {
        title: "合作与联系",
        subtitle: "选择交流方向，准备发给编辑团队的咨询内容。",
        cards: [
          ["CDMO 与生物技术企业", "交流 LVV 上下游工艺、回收率与杂质权衡、工艺放大、表征、技术转移准备度及 PPQ 规划。"],
          ["供应商与技术平台", "探讨过滤器、层析介质、一次性系统、分析仪器和 CGT 关键原材料的应用匹配。"],
          ["科研与战略合作伙伴", "交流靶向慢病毒载体、体内 CAR-T 制造挑战及转化 CMC 策略。"],
          ["赞助合作", "探讨如何触达病毒载体及细胞与基因治疗领域的专业读者。"],
        ],
        action: "准备咨询（英文）",
        note: "本站内容为独立教育性分析；合作咨询仅为初步交流，须遵守保密及利益冲突审查要求。",
      },
      expertise: {
        title: "专业技术领域：从工艺开发到生产准备",
        items: [
          ["上游 USP", "悬浮培养、瞬时转染、收获策略及与规模相关的关键工艺变量。", "/articles/lvv-upstream-manufacturing"],
          ["下游 DSP", "澄清、核酸酶处理、层析、超滤/透析过滤及过滤回收率与杂质控制。", "/articles/lvv-downstream-purification-platforms"],
          ["分析方法开发", "解读 FDA 效价保证指南，探讨靶向慢病毒载体的目标细胞功能滴度、分析方法变异及治疗相关生物活性。", "/articles/fda-potency-assurance-in-vivo-car-t"],
          ["CMC 与 PPQ", "基于风险的工艺表征、分析方法准备度、控制策略、可比性和验证规划。", "/articles/qbd-vs-speed"],
          ["技术转移", "技术转移包、设备适配、CDMO 协同、差距分析及接收方准备度。", "/articles/tech-transfer-destroys-car-t-startups"],
          ["体内 CAR-T", "靶向载体、可放大纯化、产品质量属性及新兴制造挑战。", "/articles/in-vivo-car-t-clinical-results-2026"],
        ],
      },
      resources: {
        title: "临床追踪与供应商目录",
        tracker: "体内 CAR-T 临床研究追踪",
        studies: "按靶点或申办方筛选研究，了解队列规模、随访时间和安全性数据，并查阅原始资料。",
        open: "查看临床研究（英文）",
        directory: "全球慢病毒载体 CDMO 目录",
        sites: "按地区与证据类别筛选美国、亚洲、欧洲及英国的供应商，查阅公开资料并导出结果。",
        browse: "浏览机构目录（英文）",
      },
      blogTitle: "最新文章",
      blogSubtitle:
        "面向细胞与基因治疗领导者的旗舰文章和实用框架。",
      labels: {
        search: "搜索文章...",
        read: "阅读全文 →",
      },
      toolboxTitle: "工具箱",
      toolboxBody:
        "帮助生物技术专业人士系统思考制造和运营挑战的教育模板与通用框架。",
      toolbox: [
        "LVV 技术转移准备度清单",
        "CDMO 尽调评分表",
        "CMC 风险评估矩阵",
        "工艺表征研究计划模板",
        "AI-CMC 文件工作流模板",
      ],
      insights: [
        {"title":"FDA 2026 年效价保证指南对靶向慢病毒载体体内 CAR-T 的启示（中文摘要）","tag":"分析方法开发","link":"/articles/fda-potency-assurance-in-vivo-car-t","status":"live","readTime":"1 分钟阅读","publishedAt":"2026-12-25","summary":"解读 FDA 2026 年效价保证指南，探讨靶向慢病毒载体效价、检测方法、制造控制、可比性及临床开发的影响。"},
        {"title":"Anito-cel 与 Carvykti：FDA 批准依据、临床证据与销售前景（中文摘要）","tag":"临床洞察","link":"/articles/anito-cel-vs-carvykti","status":"live","readTime":"1 分钟阅读","publishedAt":"2026-12-22","summary":"两款 BCMA CAR-T 的适应证、缓解深度和神经系统安全性有何差异？从治疗人数看年销售额达到 20 亿至 40 亿美元的条件。"},
        {"title":"慢病毒载体制造：细胞与基因治疗专业人士综合指南（中文摘要）","tag":"制造洞察","link":"/articles/lentiviral-vector-manufacturing","status":"live","readTime":"1 分钟阅读","publishedAt":"2026-12-20","summary":"慢病毒载体制造关系到临床供应、产品质量和商业化成本。本文比较体外与体内 CAR-T 的供应模式，分析自建产能与委托生产的取舍，并讨论技术转移、监管要求以及人工智能在知识管理中的作用。评估制造能力时，应结合数据来源、产品开发阶段与长期供应表现，谨慎解读单项指标。"},
        {"title":"慢病毒载体下游纯化：从传统捕获到新一代纯化平台（中文摘要）","tag":"LVV 制造 · DSP","link":"/articles/lvv-downstream-purification-platforms","status":"live","readTime":"1 分钟阅读","publishedAt":"2026-12-20","summary":"比较传统与新一代慢病毒载体下游纯化技术、功能回收、杂质清除以及体内 CAR-T 的载体质量要求。"},
        {
          "title": "体内 CAR-T 时代的慢病毒载体上游制造（中文摘要）",
          "tag": "LVV 制造 · USP",
          "link": "/articles/lvv-upstream-manufacturing",
          "status": "live",
          "readTime": "5 分钟阅读",
          "publishedAt": "2026-12-13",
          "summary": "基于公开文献，探讨悬浮生产、稳定生产细胞、强化制造与体内 CAR-T 的载体质量要求。"
        },
        {
          "title": "超越功能滴度：连接靶向LVV质量、组织药效与临床结局（中文摘要）",
          "tag": "CMC 策略",
          "link": "/articles/beyond-functional-titer",
          "status": "live",
          "readTime": "6 分钟阅读",
          "publishedAt": "2026-12-11",
          "summary": "从靶向慢病毒载体质量出发，探讨CAR-T细胞药理学、组织层面B细胞清除及临床结局之间的关系。"
        },
        {
          title: "2026 体内 CAR-T 临床进展：CD19/CD20 与 BCMA（中文摘要）",
          tag: "市场情报",
          link: "/articles/in-vivo-car-t-clinical-results-2026",
          status: "live",
          readTime: "7 分钟阅读",
          publishedAt: "2026-11-25",
          summary: "比较 CD19/CD20 与 BCMA 体内 CAR-T 临床数据、Kelonia 三个剂量组、缓解持续时间及慢病毒载体效力的启示。",
        },
        {
          title: "失败的成本：糟糕的技术转移如何摧毁 CAR-T 创业公司（中文摘要）",
          tag: "技术转移",
          link: "/articles/tech-transfer-destroys-car-t-startups",
          status: "live",
          readTime: "12 分钟阅读",
          summary: "解析隐性工艺知识、接收方准备度和转移治理不足如何造成昂贵的执行失败。",
        },
        {
          title: "QbD 与速度：I/II 期 CMC 的最佳平衡点（中文摘要）",
          tag: "CMC 策略",
          link: "/articles/qbd-vs-speed",
          status: "live",
          readTime: "18 分钟阅读",
          summary: "探讨如何以阶段适宜的工艺理解和控制策略平衡临床开发速度。",
        },
        {
          title: "为什么 LVV 仍然是体内 CAR-T 的关键基础设施",
          tag: "市场情报",
          link: "/articles/why-lvv-remains-backbone-in-vivo-car-t",
          status: "coming-soon",
          readTime: "即将发布",
        },
        {
          title: "AI 在质量运营和 CMC 文件中的优势",
          tag: "AI + CMC",
          link: "/articles/ai-advantage-quality-cmc-documentation",
          status: "coming-soon",
          readTime: "即将发布",
        },
      ] satisfies readonly Insight[],
      insightBody:
        "结合公开讨论的工艺科学、制造策略、AI 工作流和 CGT 运营经验的教育型分析。",
    },
  } as const;

  const t = copy[lang];

  const insightsAreValid = useMemo(() => validateInsights(t.insights), [t.insights]);
  const published = (t.insights as readonly Insight[]).filter(a => a.status === "live").sort((a,b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  const featuredArticle = published[0];
  const categories = [...new Set(published.map(a => a.tag))];
  const filtering = Boolean(query.trim() || category);
  const secondaryArticles = published.filter(a =>
    (filtering || a.link !== featuredArticle?.link) &&
    (!category || a.tag === category) &&
    (a.title + " " + a.tag + " " + (a.summary ?? "")).toLowerCase().includes(query.trim().toLowerCase())
  );
  const quickLinks = [
    ["/directory/lentiviral-vector-cdmo", lang === "en" ? "LVV CDMO" : "慢病毒载体 CDMO", lang === "en" ? "Find manufacturing partners" : "寻找生产合作伙伴"],
    ["/directory/gmp-plasmid-dna-suppliers", lang === "en" ? "GMP plasmid suppliers" : "GMP 质粒供应商", lang === "en" ? "Global plasmid DNA directory" : "全球质粒 DNA 供应商目录"],
    ["/tracker", t.resources.tracker, lang === "en" ? "Clinical data & disclosures" : "临床数据与披露"],
    ["#blog", lang === "en" ? "Technical articles" : "技术文章", lang === "en" ? "Process development & CMC" : "工艺开发与 CMC"],
    ["/tools", lang === "en" ? "Manufacturing tools" : "制造工具", lang === "en" ? "Calculators & scorecards" : "计算器与评分表"],
  ];

  if (!insightsAreValid) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 text-slate-950">
        <h1 className="mb-4 text-3xl font-bold">Configuration Error</h1>
        <p className="text-lg text-slate-700">
          One or more article cards are missing a valid link. Each article must include a link starting with &quot;/&quot;.
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="bg-white px-4 py-7 sm:px-6 md:py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">{lang === "en" ? "Independent industry analysis" : "独立行业分析"}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">{lang === "en" ? "Lentiviral Vector Manufacturing, In Vivo CAR-T & CMC" : "慢病毒载体 · 体内 CAR-T · CMC"}</h1>
            <p className="mt-2 max-w-3xl text-slate-600">{lang === "en" ? "Clinical developments, vector manufacturing and the science of bringing advanced therapies to patients." : "聚焦临床进展、载体制造及先进疗法产业化。"}</p>
          </div>
          <nav aria-label={lang === "en" ? "Explore resources" : "探索资源"} className="mb-6 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-5">
            {quickLinks.map(([href,title,description]) => <Link key={href} href={href} className="group min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 hover:border-teal-600 hover:bg-teal-50 sm:p-4"><span className="block text-sm font-bold leading-snug text-slate-950 sm:text-base">{title} <span className="text-teal-800" aria-hidden="true">→</span></span><span className="mt-1 block text-xs leading-5 text-slate-600 sm:text-sm">{description}</span></Link>)}
          </nav>
          {featuredArticle && <article className="grid overflow-hidden rounded-2xl bg-slate-950 text-white md:grid-cols-[1.55fr_0.75fr]">
            <div className="p-5 sm:p-7 md:p-9">
              <div className="flex flex-wrap items-center gap-3 text-sm text-teal-200"><span className="font-semibold uppercase tracking-wide">{lang === "en" ? "Latest article" : "最新文章"}</span><span aria-hidden="true">·</span><time dateTime={featuredArticle.publishedAt}>{featuredArticle.publishedAt}</time><span>{featuredArticle.readTime}</span></div>
              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight md:text-4xl"><a href={localArticle(featuredArticle.link)} className="hover:underline">{featuredArticle.title}</a></h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">{featuredArticle.summary ?? t.insightBody}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={localArticle(featuredArticle.link)} className="rounded-xl bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-teal-50">{t.labels.read}</a>
                <a href="#newsletter" className="rounded-xl border border-slate-500 px-5 py-3 font-semibold hover:bg-slate-800">{lang === "en" ? "Subscribe for updates" : "订阅更新"}</a>
              </div>
            </div>
            <div className="flex flex-col justify-center border-t border-slate-700 bg-slate-900 p-5 sm:p-7 md:border-l md:border-t-0">
              <h3 className="text-lg font-bold">{lang === "en" ? "Start with the essentials" : "重点阅读"}</h3>
              <ul className="mt-3 divide-y divide-slate-700 text-sm">
                {published.slice(1, 4).map(article => <li key={article.link}><a href={localArticle(article.link)} className="block py-3 font-medium leading-snug text-slate-200 hover:text-teal-200 hover:underline">{article.title}</a></li>)}
              </ul>
            </div>
          </article>}
        </div>
      </section>

      <section id="blog" className="px-4 py-9 sm:px-6 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-3xl font-bold tracking-tight">{t.blogTitle}</h2><p className="mt-2 text-slate-600">{t.blogSubtitle}</p><Link className="mt-2 inline-block font-semibold text-teal-800 underline" href={lang === "zh" ? "/zh/articles" : "/articles"}>{lang === "zh" ? "按主题浏览全部文章摘要" : "Browse all technical articles by topic"}</Link></div>
            <div className="grid w-full gap-2 sm:w-auto sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <label className="text-sm font-semibold">{lang === "en" ? "Search articles" : "搜索文章"}<input type="search" value={query} onChange={e => setQuery(e.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-3" placeholder={t.labels.search}/></label>
              <label className="text-sm font-semibold">{lang === "en" ? "Topic" : "主题"}<select aria-label={lang === "en" ? "Topic" : "主题"} value={category} onChange={e=>setCategory(e.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-3"><option value="">{lang === "en" ? "All topics" : "全部主题"}</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
            </div>
          </div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600"><span aria-live="polite">{filtering ? (lang === "en" ? secondaryArticles.length + " matching articles" : "匹配文章：" + secondaryArticles.length) : (lang === "en" ? "All " + published.length + " articles · latest featured above" : "全部 " + published.length + " 篇文章 · 最新文章见上方")}</span>{filtering && <button className="rounded px-3 py-2 font-semibold text-teal-800 underline" onClick={()=>{setQuery("");setCategory("");}}>{lang === "en" ? "Clear filters" : "清除筛选"}</button>}</div>
          <div className="grid gap-5 md:grid-cols-2">
            {secondaryArticles.map(insight => <article key={insight.link} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{insight.tag} · {insight.readTime}{insight.publishedAt && <> · <time dateTime={insight.publishedAt}>{insight.publishedAt}</time></>}</p>
              <h3 className="mt-3 text-xl font-bold leading-snug"><a href={localArticle(insight.link)} className="hover:underline">{insight.title}</a></h3>
              <p className="my-4 text-sm leading-6 text-slate-600">{insight.summary ?? t.insightBody}</p>
              <a href={localArticle(insight.link)} className="mt-auto inline-flex self-start py-2 font-semibold text-teal-800 hover:underline" aria-label={t.labels.read + " " + insight.title}>{t.labels.read}</a>
            </article>)}
          </div>
          {secondaryArticles.length === 0 && <p className="py-6 text-slate-600">{lang === "en" ? "No matching articles." : "没有匹配文章。"}</p>}
        </div>
      </section>

      <NewsletterSignup lang={lang} />

      <section id="expertise" className="bg-slate-50 px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">{t.expertise.title}</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.expertise.items.map(([name, detail, path]) => (
              <div key={name} className="flex flex-col rounded-2xl border bg-white p-6">
                <h3 className="mb-3 text-xl font-semibold">{name}</h3>
                <p className="grow leading-relaxed text-slate-600">{detail}</p>
                <a href={localArticle(path)} aria-label={lang === "en" ? `Read related analysis for ${name}` : `阅读${name}相关分析`} className="mt-4 inline-block font-semibold text-teal-800 underline">{lang === "en" ? "Read related analysis" : "阅读相关分析"}</a>
                {path === "/articles/fda-potency-assurance-in-vivo-car-t" && <a href={localArticle("/articles/beyond-functional-titer")} className="mt-2 inline-block text-sm font-semibold text-teal-800 underline">{lang === "en" ? "Related: LVV quality and clinical outcomes" : "相关文章：载体质量与临床结局"}</a>}
              </div>
            ))}
          </div>
          <Link className="mt-7 block rounded-xl border border-teal-200 bg-teal-50 px-6 py-5 text-teal-950 hover:border-teal-700" href="/glossary">
            <span className="text-xl font-bold">{lang === "en" ? "Lentiviral vector technical glossary" : "慢病毒载体技术术语表"} →</span>
            <span className="mt-1 block">{lang === "en" ? "Look up LVV, VCN, functional titer and other terms in English or Chinese." : "用中文或英文检索术语和缩写，查看英文释义与监管参考资料。"}</span>
          </Link>
        </div>
      </section>

      <section id="intelligence" className="bg-slate-950 px-6 py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3"><h2 className="text-3xl font-bold tracking-tight">{t.resources.title}</h2><Link href="/directory/suppliers" className="text-sm font-semibold text-teal-200 hover:underline">{lang === "en" ? "All supplier directories →" : "所有供应商目录 →"}</Link></div>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ["/value-chain", lang === "en" ? "LVV Value Chain Map" : "LVV 价值链地图", lang === "en" ? "Explore the complete LVV industry value chain, from raw materials to therapeutic development, and discover related suppliers and resources." : "探索从原材料到治疗产品开发的慢病毒载体产业价值链，查找相关供应商与资源。", t.resources.open],
              ["/tracker", t.resources.tracker, t.resources.studies, t.resources.open],
              ["/directory/lentiviral-vector-cdmo", t.resources.directory, t.resources.sites, t.resources.browse],
              ["/directory/gmp-plasmid-dna-suppliers", lang === "en" ? "Global GMP plasmid DNA suppliers" : "全球 GMP 质粒 DNA 供应商", lang === "en" ? "Compare suppliers in the US, Asia, Europe and UK by quality grade, scale and public evidence." : "按质量等级、生产规模及公开证据筛选美国、亚洲、欧洲与英国供应商。", t.resources.browse],
              ["/directory/lvv-upstream-suppliers", lang === "en" ? "LVV Upstream Suppliers" : "LVV 上游供应商", lang === "en" ? "Media, reagents, enhancers, supplements and bioreactors." : "培养基、转染试剂、增强剂、添加剂及生物反应器。", t.resources.browse],
              ["/directory/lvv-downstream-suppliers", lang === "en" ? "LVV Downstream Suppliers" : "LVV 下游供应商", lang === "en" ? "Clarification, chromatography, nuclease and TFF suppliers." : "澄清、层析、核酸酶及切向流过滤供应商。", t.resources.browse],
            ].map(([href, title, description, action]) => (
              <a key={href} href={href} hrefLang="en" className="group flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-6 transition-colors hover:border-teal-300 sm:p-8">
                <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 grow leading-7 text-slate-300">{description}</p>
                <span className="mt-6 font-semibold text-teal-200 group-hover:underline">{action} <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="toolbox" className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight">{lang === "en" ? "Manufacturing tools" : "制造工具（英文）"}</h2>
            <Link href="/tools" className="font-semibold text-teal-800 underline underline-offset-4">{lang === "en" ? "All tools →" : "全部工具 →"}</Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              ["/tools/lvv-cogs-calculator", lang === "en" ? "LVV COGS calculator" : "LVV 生产成本计算器", lang === "en" ? "Estimate risk-adjusted cost per dose using harvest titer, recovery and batch release rates." : "根据收获滴度、回收率和批次放行率估算每剂成本。"],
              ["/tools/cdmo-scorecard", lang === "en" ? "CDMO selection scorecard" : "CDMO 选择评分表", lang === "en" ? "Compare up to five manufacturing partners using editable weighted criteria." : "通过可编辑的加权标准比较最多五家制造合作伙伴。"],
            ].map(([href,title,description]) => <Link key={href} href={href} className="group rounded-xl border border-teal-200 bg-white p-5 hover:border-teal-700 sm:p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{description}</p><span className="mt-4 block font-semibold text-teal-800 group-hover:underline">{lang === "en" ? "Open tool →" : "打开工具 →"}</span></Link>)}
          </div>
          <div className="mt-12 grid items-start gap-6 border-t border-slate-200 pt-10 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold tracking-tight">{t.toolboxTitle}</h2>
              <p className="mb-5 text-lg leading-relaxed text-slate-600">{t.toolboxBody}</p>
              <Link href="/tools" className="font-semibold text-teal-800 hover:underline">
                {lang === "en" ? "All manufacturing tools →" : "全部制造工具（英文） →"}
              </Link>
            </div>
            <Toolbox lang={lang} titles={t.toolbox} />
          </div>
        </div>
      </section>

      <section id="collaborate" className="bg-white px-6 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-3 text-3xl font-bold">{t.collaboration.title}</h2>
          <p className="mb-8 max-w-3xl text-slate-600">{t.collaboration.subtitle}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.collaboration.cards.map(([name, detail], index) => (
              <div key={name} className="flex flex-col rounded-2xl border bg-slate-50 p-7">
                <h3 className="mb-3 text-xl font-semibold">{name}</h3>
                <p className="leading-relaxed text-slate-600">{detail}</p>
                <a className="mt-auto pt-5 inline-block font-semibold text-cyan-800 underline underline-offset-4" href={`/collaborate?type=${["biotech","supplier","research","sponsorship"][index]}`}>{t.collaboration.action}</a>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">{t.collaboration.note}</p>
        </div>
      </section>
    </main>
  );
}

