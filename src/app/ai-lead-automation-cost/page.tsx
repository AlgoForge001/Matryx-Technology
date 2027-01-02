import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump, type QuickJumpItem } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LeadAutomationCostCalculator } from "@/components/blog/tools/LeadAutomationCostCalculator";
import { N8nLeadGenProof } from "@/components/blog/N8nLeadGenProof";

const PAGE_URL = "https://www.matryxtechnology.com/ai-lead-automation-cost";

export const metadata: Metadata = {
    title: "AI Lead Automation Cost for Small Business (2027 Guide)",
    description:
        "How much does AI lead automation cost? Compare INR & USD pricing for capture, CRM sync, follow-ups & quotes — plus a 20-person team example & tool.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "How Much Does AI Lead Automation Cost for a Small Business? (2027)",
        description:
            "Realistic INR & USD setup + monthly budgets for automating lead capture, CRM updates, sales routing, WhatsApp follow-ups & quotation drafts.",
        url: PAGE_URL,
        type: "article",
        images: [
            {
                url: "/og-ai-lead-automation-cost.jpg",
                width: 1200,
                height: 630,
                alt: "AI lead automation cost tiers for small businesses in 2027",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Lead Automation Cost for Small Business (2027 Guide)",
        description:
            "Compare setup & monthly INR/USD budgets for AI lead handling, CRM sync, rep routing, follow-ups & quotation drafts — includes payback calculator.",
        images: ["/og-ai-lead-automation-cost.jpg"],
    },
};

const quickJumpItems: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#cost-tiers", label: "Pricing Tiers" },
    { href: "#twenty-person-example", label: "20-Person Example" },
    { href: "#tools", label: "Cost Calculator" },
    { href: "#step-by-step", label: "5-Step Rollout" },
    { href: "#common-mistakes", label: "Common Mistakes" },
    { href: "#faq", label: "FAQs" },
];

const costTiers = [
    {
        tier: "Basic Lead Capture & Alerts",
        setupInr: "₹10,000 – ₹25,000",
        setupUsd: "$140 – $350",
        monthly: "₹600 – ₹1,500 / mo",
        includes: "Website/ad/IndiaMART form → cleanup → Google Sheets + instant email or team alert",
    },
    {
        tier: "CRM Sync, Routing & Follow-Ups",
        setupInr: "₹25,000 – ₹65,000",
        setupUsd: "$350 – $850",
        monthly: "₹1,800 – ₹5,500 / mo",
        includes: "Zoho/HubSpot updates, dedupe, round-robin assignment, 24h/72h follow-up drafts",
    },
    {
        tier: "Full AI Qualification & Quotation Engine",
        setupInr: "₹65,000 – ₹1,50,000+",
        setupUsd: "$850 – $2,000+",
        monthly: "₹4,000 – ₹12,000+ / mo",
        includes: "Multi-channel intake, AI intent scoring, WhatsApp API replies & automated PDF quotes",
    },
];

const rolloutSteps = [
    "Audit every place leads arrive today (website forms, Meta/Google Ads, IndiaMART, email, WhatsApp) and pick your top 1–2 sources.",
    "Standardize one destination record (Google Sheets for <5 reps or Zoho/HubSpot CRM for larger sales teams) before automating replies.",
    "Add deterministic deduplication (+91 normalization, email check) and explicit territory/product owner assignment rules.",
    "Launch instant internal alerts plus scheduled email/opted-in WhatsApp follow-up drafts with human override before closing deals.",
    "Review response speed, missed-alert logs, and token/WhatsApp spend after 30 days before adding AI scoring or quotation PDFs.",
];

const mistakes = [
    {
        mistake: "Automating follow-ups before fixing duplicate or messy CRM fields",
        example: "The same buyer enquiring from both your website and IndiaMART receives two conflicting follow-up messages from two different sales reps.",
    },
    {
        mistake: "Ignoring per-task SaaS automation markups as lead volume climbs",
        example: "A 10-step Zapier workflow running on 1,500 leads/month burns 15,000 tasks fast — flat-cost self-hosted n8n keeps monthly bills far steadier.",
    },
    {
        mistake: "Sending unapproved cold WhatsApp broadcasts without buyer opt-in",
        example: "Meta blocks WhatsApp Business numbers that violate opt-in or template policies; keep outbound templates strictly compliant.",
    },
];

const faqs = [
    {
        q: "How much does it cost to automate lead handling, follow-ups and CRM updates for a 20-person company?",
        a: "For a 20-person company handling ~500–1,500 monthly enquiries with Zoho/HubSpot CRM, rep routing, deduplication, and automated follow-ups, typical one-time setup ranges from ₹55,000–₹1,20,000 (approx. $700–$1,600) using self-hosted n8n or Make, plus ₹3,500–₹9,000/month across VPS, AI tokens, and WhatsApp conversation charges.",
    },
    {
        q: "What is the cheapest way to start automating small-business leads?",
        a: "Start with Tier 1 (₹10,000–₹25,000): connect your highest-converting form straight to Google Sheets with instant team notifications and a branded email reply. Add CRM routing and AI scoring only once lead volume justifies it.",
    },
    {
        q: "Are CRM licenses, OpenAI tokens, and WhatsApp API fees included in setup price?",
        a: "No — third-party usage stays billed directly to your own company accounts (Zoho/HubSpot seats, OpenAI/Claude tokens, Meta WhatsApp templates, VPS hosting) so you maintain 100% ownership and zero agency markup.",
    },
    {
        q: "How fast does AI lead automation pay for itself?",
        a: "When sales staff spend 25–40 hours/month manually copying leads, updating CRM statuses, and chasing follow-ups, a ₹30,000–₹60,000 setup typically breaks even on saved time alone within 2–5 months — before counting any lift from faster buyer replies.",
    },
    {
        q: "Can IndiaMART leads, website forms, and Meta Lead Ads share one pipeline?",
        a: "Yes. All three sources can push into one unified CRM or Google Sheet table tagged with source labels so you immediately see which channel brings qualified buyers.",
    },
    {
        q: "Should AI reply directly to prospects or draft replies for our team?",
        a: "For simple acknowledgements and FAQ/slot booking, instant automation works well. For negotiated B2B pricing or custom quotes, AI should prepare a clean draft and notify your rep to approve and send.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How Much Does AI Lead Automation Cost for a Small Business? (2027 Guide)",
            description:
                "How much does AI lead automation cost? Compare INR & USD pricing for capture, CRM sync, follow-ups & quotes — plus a 20-person team example & tool.",
            image: "https://www.matryxtechnology.com/og-ai-lead-automation-cost.jpg",
            author: { "@type": "Person", name: "Nashit Ansari", url: "https://www.matryxtechnology.com/about" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2027-01-01",
            dateModified: "2027-01-02",
            mainEntityOfPage: PAGE_URL,
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "AI Lead Automation Cost", item: PAGE_URL },
            ],
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
        },
    ],
};

export default function AiLeadAutomationCostPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20AI%20Lead%20Automation%20Cost%20guide%20and%20want%20an%20estimate%20for%20our%20sales%20pipeline.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / ai-lead-automation-cost
                </span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[960px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        LEAD AUTOMATION PRICING // 2027 GUIDE
                    </div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        How Much Does AI Lead Automation Cost for a Small Business? (2027)
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>Published Jan 1, 2027</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>8 min read · INR &amp; USD breakdown</span></span>
                    </div>

                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/10 bg-[#0A0A0A]">
                        <Image
                            src="/hero-ai-lead-automation-cost.svg"
                            alt="Three pricing tiers for AI lead automation in 2027"
                            fill
                            priority
                            unoptimized
                            className="object-contain"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[960px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="In 2027, basic lead capture automation (form or IndiaMART to Google Sheets + instant alerts) costs ₹10,000–₹25,000 ($140–$350) one-time. Mid-tier CRM sync, deduplication, rep routing, and scheduled follow-ups cost ₹25,000–₹65,000 ($350–$850). Full multi-channel AI qualification with WhatsApp API replies and automated PDF quotation drafts ranges from ₹65,000–₹1,50,000+ ($850–$2,000+), plus ₹600–₹12,000/month in direct hosting, LLM tokens, and Meta message fees."
                        metrics={[
                            { label: "Basic Capture", value: "₹10k – ₹25k" },
                            { label: "CRM + Follow-Up", value: "₹25k – ₹65k" },
                            { label: "20-Person Company", value: "₹55k – ₹1.2L Est." },
                        ]}
                    />

                    <BlogQuickJump items={quickJumpItems} />

                    <section className="space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What you are actually paying for in lead automation
                        </h2>
                        <p>
                            A quote for &ldquo;lead automation&rdquo; means very different things depending on whether
                            you only need web enquiries saved to a spreadsheet — or a full pipeline connecting ads,
                            IndiaMART, Zoho/HubSpot CRM, WhatsApp follow-ups, AI reply drafting, and PDF quotations.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            For broader automation categories (chatbots, documents, custom AI agents), check our{" "}
                            <Link href="/ai-automation-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                AI Automation Cost in India (₹8k–₹5L+) guide
                            </Link>{" "}
                            or test live{" "}
                            <Link href="/indiamart-lead-automation" className="text-[#ff6b00] underline font-semibold">
                                IndiaMART lead &amp; quotation automation
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="cost-tiers" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            AI lead automation pricing tiers (2027 INR &amp; USD)
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Tier</th>
                                        <th className="p-4">Setup (INR / USD)</th>
                                        <th className="p-4">Monthly Running</th>
                                        <th className="p-4">What&apos;s Included</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {costTiers.map((row) => (
                                        <tr key={row.tier} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black">{row.tier}</td>
                                            <td className="p-4 font-mono whitespace-nowrap">
                                                <div className="font-bold text-[#ff6b00]">{row.setupInr}</div>
                                                <div className="text-xs text-black/55">{row.setupUsd}</div>
                                            </td>
                                            <td className="p-4 font-mono text-black/80 whitespace-nowrap">{row.monthly}</td>
                                            <td className="p-4 text-black/75">{row.includes}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="twenty-person-example" className="scroll-mt-24 rounded-2xl border border-black/15 bg-neutral-50/80 p-6 sm:p-8 space-y-4">
                        <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                            WORKED SCENARIO // 20-PERSON B2B COMPANY
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                            Example budget: lead handling, CRM updates &amp; follow-ups for 20 staff
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Assume a 20-person company (5 sales reps) receiving <strong>800 enquiries/month</strong>{" "}
                            across website forms, Google Ads, and IndiaMART, using Zoho CRM + email/WhatsApp follow-ups:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                            <div className="rounded-xl bg-white border border-black/10 p-4">
                                <div className="font-mono text-[10px] uppercase text-black/50">One-Time Build</div>
                                <div className="text-xl font-black text-black mt-1">₹55,000 – ₹1,20,000</div>
                                <div className="text-xs text-black/60 mt-1">Multi-source capture, dedupe, Zoho routing, follow-ups &amp; QA</div>
                            </div>
                            <div className="rounded-xl bg-white border border-black/10 p-4">
                                <div className="font-mono text-[10px] uppercase text-black/50">Monthly Running</div>
                                <div className="text-xl font-black text-[#ff6b00] mt-1">₹3,500 – ₹9,000 / mo</div>
                                <div className="text-xs text-black/60 mt-1">Self-hosted n8n VPS + LLM tokens + Meta WhatsApp utility/marketing msgs</div>
                            </div>
                            <div className="rounded-xl bg-white border border-black/10 p-4">
                                <div className="font-mono text-[10px] uppercase text-black/50">Approx. Time Saved</div>
                                <div className="text-xl font-black text-emerald-700 mt-1">~80–120 hrs / mo</div>
                                <div className="text-xs text-black/60 mt-1">Less copy-paste CRM hygiene &amp; faster first response</div>
                            </div>
                        </div>
                        <p className="text-xs text-black/60">
                            Check exact Meta India message fees in our{" "}
                            <Link href="/whatsapp-api-pricing-india" className="text-[#ff6b00] underline font-semibold">
                                WhatsApp API Pricing Calculator
                            </Link>{" "}
                            before launching outbound templates.
                        </p>
                    </section>

                    <N8nLeadGenProof />

                    <LeadAutomationCostCalculator />

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 steps to roll out AI lead automation cleanly
                        </h2>
                        <ol className="space-y-3">
                            {rolloutSteps.map((step, i) => (
                                <li key={step} className="rounded-xl border border-black/10 bg-white p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base">
                                    <span className="font-mono text-xs font-extrabold text-[#ff6b00] bg-[#ff6b00]/10 px-2.5 py-1 rounded shrink-0">
                                        {`0${i + 1}`}
                                    </span>
                                    <span className="text-black/85">{step}</span>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common mistakes that inflate lead-automation bills
                        </h2>
                        <div className="space-y-3">
                            {mistakes.map((item) => (
                                <div key={item.mistake} className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5">
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="faq" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Frequently asked questions</h2>
                        {faqs.map((faq) => (
                            <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our AI Lead Pipeline Scope & Cost Checklist"
                        bonusDescription="Receive the exact 10-point scoping checklist covering lead sources, dedupe rules, CRM field mapping, and monthly API cost caps."
                        bonusSummaryText="AI Lead Automation Budget Summary: Basic capture ₹10k–₹25k, CRM + routing + follow-ups ₹25k–₹65k, Full AI scoring + WhatsApp + PDF quotes ₹65k–₹1.5L+. Always keep n8n/Make, OpenAI, CRM & Meta accounts owned directly by your company."
                        guideUrl={PAGE_URL}
                        whatsappHref={whatsappHref}
                        defaultFocus="AI Automation"
                    />

                    <BlogDisclaimer type="pricing" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
