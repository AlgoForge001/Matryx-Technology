import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    ArrowUpRight,
    Check,
    Factory,
    FileSpreadsheet,
    FileText,
    MessageCircle,
    ShieldCheck,
    Zap,
} from "lucide-react";
import { IndiamartQuotationDemo } from "@/components/tools/IndiamartQuotationDemo";

const PAGE_URL = "https://www.matryxtechnology.com/indiamart-lead-automation";

export const metadata: Metadata = {
    title: "IndiaMART Lead & Quotation Automation for Manufacturers",
    description:
        "Automate IndiaMART leads into Google Sheets or Zoho CRM, draft GST PDF quotations & send follow-up reminders. Try our live demo & view INR pricing.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "IndiaMART Lead & Quotation Automation for Manufacturers | Matryx",
        description:
            "Turn IndiaMART enquiries into organized CRM leads, GST quotation drafts, and timely sales follow-ups with self-hosted n8n or Make workflows.",
        url: PAGE_URL,
        type: "website",
        images: [
            {
                url: "/og-indiamart-lead-automation.jpg",
                width: 1200,
                height: 630,
                alt: "IndiaMART lead and quotation automation workflow for manufacturers by Matryx Technology",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "IndiaMART Lead & Quotation Automation for Manufacturers",
        description:
            "Capture IndiaMART leads automatically, sync to Sheets/Zoho CRM, draft GST quotes & follow up faster. View live demo & INR pricing.",
        images: ["/og-indiamart-lead-automation.jpg"],
    },
};

const workflowSteps = [
    {
        num: "01",
        title: "Instant Lead Capture",
        detail:
            "IndiaMART Lead Manager Push/Pull API sends new buyer enquiries (name, company, phone, city, product, and message) directly into your n8n or webhook endpoint — no manual CSV downloads.",
    },
    {
        num: "02",
        title: "Spam Filter & Deduplication",
        detail:
            "Normalize +91 phone numbers, flag repeat enquiries from the same buyer, filter out irrelevant test queries, and assign territory or product-line owners automatically.",
    },
    {
        num: "03",
        title: "Google Sheets or CRM Sync",
        detail:
            "Append clean lead records to Google Sheets, Zoho CRM, HubSpot, or your internal dashboard with source tags, enquiry timestamps, and follow-up due dates.",
    },
    {
        num: "04",
        title: "Automated GST Quotation Draft",
        detail:
            "Look up SKU rates, MOQ, HSN code, and GST slab from your own pricing sheet to assemble a formatted PDF quotation draft ready for quick sales review or instant dispatch.",
    },
    {
        num: "05",
        title: "Alerts & Structured Follow-Ups",
        detail:
            "Notify your sales team immediately via WhatsApp/email/Slack so hot buyers hear back in minutes, then trigger polite follow-up reminders if no response comes after 24–72 hours.",
    },
];

const crmOptions = [
    {
        destination: "Google Sheets + Email/WhatsApp Alert",
        bestFor: "Small manufacturers (1–5 sales reps) wanting zero CRM license fees",
        setupNotes: "Live lead log, status dropdown, duplicate flag, and daily pending-quote summary",
    },
    {
        destination: "Zoho CRM",
        bestFor: "Growing Indian B2B sales teams needing pipelines, roles & GST invoicing ties",
        setupNotes: "Automatic Lead creation, owner round-robin assignment, and follow-up task creation",
    },
    {
        destination: "HubSpot / Pipedrive",
        bestFor: "Export-oriented manufacturers handling domestic & global RFQs together",
        setupNotes: "Deal stage sync, custom SKU/qty properties, and quote-sent tracking",
    },
    {
        destination: "Custom Internal Portal",
        bestFor: "Units with custom rate cards, dealer tiers, or approval hierarchies",
        setupNotes: "Manager approval queue before PDF quotes go out + full audit trail",
    },
];

const pricingTiers = [
    {
        tier: "Starter Lead Capture",
        setup: "₹12,000 – ₹22,000",
        monthly: "₹600 – ₹1,500 / mo",
        timeline: "4 – 7 days",
        includes: [
            "IndiaMART Push/Pull API connection",
            "Duplicate & phone cleanup",
            "Google Sheets log + instant team email/alert",
            "Failure alert & basic handover doc",
        ],
    },
    {
        tier: "Lead + CRM + Follow-Up",
        setup: "₹25,000 – ₹45,000",
        monthly: "₹1,500 – ₹4,000 / mo",
        timeline: "1 – 2 weeks",
        highlight: true,
        includes: [
            "Everything in Starter",
            "Zoho CRM / HubSpot two-way field mapping",
            "Owner routing by city or product category",
            "Automated email & 24h/72h follow-up reminders",
        ],
    },
    {
        tier: "Full Quotation & WhatsApp Suite",
        setup: "₹40,000 – ₹75,000",
        monthly: "₹2,500 – ₹6,500 / mo",
        timeline: "2 – 3 weeks",
        includes: [
            "Everything in CRM + Follow-Up",
            "Branded GST PDF quotation draft from your rate sheet",
            "Optional manager approval step before dispatch",
            "Meta-approved WhatsApp Business API follow-ups (opt-in)",
        ],
    },
];

const faqs = [
    {
        q: "Do I need a paid IndiaMART plan for lead automation?",
        a: "Yes. Automated real-time syncing uses IndiaMART's official Lead Manager CRM Push/Pull API, which is available on eligible paid seller plans. We verify API access availability during your kickoff call before you commit.",
    },
    {
        q: "Can quotations require manual price approval before going to the buyer?",
        a: "Yes — and for custom-machined or bulk orders, we recommend it. The workflow prepares the complete GST PDF quotation draft and posts a one-click approval alert for your sales manager, while standard catalog SKUs can be sent automatically if desired.",
    },
    {
        q: "Does this support Zoho CRM, Google Sheets, and WhatsApp?",
        a: "Yes. We connect IndiaMART to Google Sheets, Zoho CRM, HubSpot, Pipedrive, and email alerts. Official WhatsApp Business API messaging follows Meta's template-approval and buyer opt-in rules, while internal team alerts can run anytime.",
    },
    {
        q: "What are the ongoing monthly costs after setup?",
        a: "We deploy self-hosted n8n or Make inside accounts registered under your own company email. Typical running costs are ₹600–₹1,500/month for a VPS/hosting plus any optional WhatsApp API conversation charges and OpenAI/Claude tokens you actually consume (plus GST).",
    },
    {
        q: "Do we keep ownership of the workflows, price list, and lead data?",
        a: "100%. All API keys, n8n/Make instances, Google Sheets, CRM accounts, and PDF quotation templates remain owned directly by your business — zero vendor lock-in.",
    },
    {
        q: "Can the same workflow handle website enquiries and emailed RFQs too?",
        a: "Yes. Once the lead table and quotation generator are built, website contact forms, TradeIndia/Justdial exports, and emailed RFQs can route into the exact same pipeline with source labels.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "IndiaMART Lead & Quotation Automation for Manufacturers",
            serviceType: "B2B Lead Management & Quotation Automation",
            url: PAGE_URL,
            description:
                "Custom IndiaMART API lead capture, deduplication, Google Sheets/Zoho CRM sync, GST PDF quotation drafting, and follow-up automation for Indian manufacturers and B2B suppliers.",
            provider: {
                "@id": "https://www.matryxtechnology.com/#organization",
            },
            areaServed: {
                "@type": "Country",
                name: "India",
            },
            offers: {
                "@type": "AggregateOffer",
                priceCurrency: "INR",
                lowPrice: "12000",
                highPrice: "75000",
                offerCount: "3",
            },
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "AI Automation",
                    item: "https://www.matryxtechnology.com/services/ai-automation",
                },
                { "@type": "ListItem", position: 3, name: "IndiaMART Lead Automation", item: PAGE_URL },
            ],
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.a,
                },
            })),
        },
    ],
};

export default function IndiamartLeadAutomationPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20want%20to%20book%20a%20demo%20for%20IndiaMART%20lead%20and%20quotation%20automation%20for%20our%20business.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Top Breadcrumb */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/services/ai-automation"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>AI Automation Services</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    solutions / indiamart-lead-automation
                </span>
            </div>

            {/* Hero */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="max-w-[1040px] mx-auto space-y-8">
                    <div className="space-y-5">
                        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                            <Factory size={14} />
                            <span>B2B MANUFACTURING &amp; SUPPLIER AUTOMATION // INDIA</span>
                        </div>
                        <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            IndiaMART Lead &amp; Quotation Automation for Manufacturers
                        </h1>
                        <p className="text-base sm:text-xl text-black/75 leading-relaxed max-w-[780px]">
                            Stop losing hot IndiaMART buyers while your sales team copies numbers into Excel and builds
                            quotations manually. Capture every enquiry automatically, sync it to Google Sheets or Zoho
                            CRM, generate GST quotation drafts, and trigger timely follow-ups — all inside accounts you own.
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link
                                href="/contact?focus=AI%20Automation"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_16px_rgba(255,107,0,0.22)]"
                            >
                                <span>Book a Free Workflow Demo</span>
                                <ArrowUpRight size={16} />
                            </Link>
                            <a
                                href="#live-demo"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-black/20 bg-white hover:border-black text-black text-sm font-bold transition-colors"
                            >
                                <span>Try Interactive Demo</span>
                            </a>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-bold transition-colors"
                            >
                                <MessageCircle size={16} />
                                <span>WhatsApp Us</span>
                            </a>
                        </div>
                    </div>

                    {/* Crisp Workflow Hero Diagram */}
                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/15 bg-[#0A0A0A]">
                        <Image
                            src="/hero-indiamart-lead-automation.svg"
                            alt="Five-step IndiaMART lead capture, CRM sync, GST quotation draft, and follow-up workflow"
                            fill
                            priority
                            unoptimized
                            className="object-contain"
                        />
                    </div>
                </div>
            </section>

            <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12 py-12 sm:py-16 space-y-16">
                {/* Why Speed & Quote Accuracy Win */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                        {
                            icon: Zap,
                            title: "Minutes, Not Next Morning",
                            detail:
                                "IndiaMART buyers typically send the same enquiry to 3–5 suppliers. Routing leads and quote drafts instantly puts your reply at the top.",
                        },
                        {
                            icon: FileText,
                            title: "Consistent GST Quotations",
                            detail:
                                "Pull unit pricing, HSN codes, MOQ, and dispatch terms directly from your approved sheet so sales reps stop sending typo-ridden PDFs.",
                        },
                        {
                            icon: ShieldCheck,
                            title: "100% Account Ownership",
                            detail:
                                "Self-hosted n8n or Make workflows run under your own company accounts — no locked SaaS middleman controlling your buyer list.",
                        },
                    ].map((card) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.title}
                                className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3"
                            >
                                <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center">
                                    <Icon size={20} />
                                </div>
                                <h2 className="text-lg font-extrabold text-black">{card.title}</h2>
                                <p className="text-sm text-black/70 leading-relaxed">{card.detail}</p>
                            </div>
                        );
                    })}
                </section>

                {/* Interactive Demo */}
                <IndiamartQuotationDemo />

                {/* 5-Step Workflow Breakdown */}
                <section className="space-y-6">
                    <div className="space-y-2">
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                            01 // HOW THE AUTOMATION WORKS
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            End-to-End IndiaMART Enquiry Workflow
                        </h2>
                        <p className="text-sm sm:text-base text-black/70 max-w-[700px]">
                            Built cleanly on{" "}
                            <Link href="/n8n-vs-make-vs-zapier-india" className="text-[#ff6b00] underline font-semibold">
                                self-hosted n8n or Make
                            </Link>{" "}
                            so you keep predictable monthly bills even when enquiry volume spikes.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {workflowSteps.map((step) => (
                            <div
                                key={step.num}
                                className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4 hover:border-black/25 transition-colors"
                            >
                                <span className="font-mono text-xs font-extrabold text-[#ff6b00] bg-[#ff6b00]/10 px-3 py-1.5 rounded-md shrink-0 w-fit">
                                    STEP {step.num}
                                </span>
                                <div className="space-y-1">
                                    <h3 className="text-base sm:text-lg font-bold text-black">{step.title}</h3>
                                    <p className="text-sm text-black/70 leading-relaxed">{step.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Google Sheets & CRM Integration Matrix */}
                <section className="space-y-5">
                    <div className="space-y-2">
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <FileSpreadsheet size={13} />
                            <span>02 // INTEGRATIONS</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Google Sheets &amp; CRM Integration Options
                        </h2>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-black/15">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                    <th className="p-4">Destination</th>
                                    <th className="p-4">Best Fit</th>
                                    <th className="p-4">What Gets Synced</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/10 bg-white">
                                {crmOptions.map((row) => (
                                    <tr key={row.destination} className="hover:bg-neutral-50">
                                        <td className="p-4 font-bold text-black">{row.destination}</td>
                                        <td className="p-4 text-black/75">{row.bestFor}</td>
                                        <td className="p-4 text-black/70">{row.setupNotes}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Implementation Pricing */}
                <section className="space-y-6">
                    <div className="space-y-2">
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                            03 // TRANSPARENT INR PRICING
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Implementation Packages &amp; Running Costs
                        </h2>
                        <p className="text-sm sm:text-base text-black/70">
                            Indicative 2027 setup ranges (excluding GST). Compare against our full{" "}
                            <Link href="/ai-automation-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                AI Automation Cost in India guide
                            </Link>{" "}
                            or estimate live WhatsApp charges via our{" "}
                            <Link href="/whatsapp-api-pricing-india" className="text-[#ff6b00] underline font-semibold">
                                WhatsApp API Pricing Calculator
                            </Link>
                            .
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {pricingTiers.map((pkg) => (
                            <div
                                key={pkg.tier}
                                className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
                                    pkg.highlight
                                        ? "border-2 border-[#ff6b00] bg-white shadow-[0_6px_28px_rgba(255,107,0,0.12)]"
                                        : "border-black/15 bg-neutral-50/50"
                                }`}
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-lg font-extrabold text-black">{pkg.tier}</h3>
                                        {pkg.highlight && (
                                            <span className="font-mono text-[10px] font-bold uppercase bg-[#ff6b00] text-white px-2 py-0.5 rounded">
                                                Popular
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <div className="text-2xl font-black text-black">{pkg.setup}</div>
                                        <div className="font-mono text-xs text-[#ff6b00] font-bold mt-1">
                                            Est. running: {pkg.monthly}
                                        </div>
                                        <div className="font-mono text-[11px] text-black/55 mt-0.5">
                                            Timeline: {pkg.timeline}
                                        </div>
                                    </div>
                                    <ul className="space-y-2.5 text-xs sm:text-sm text-black/80">
                                        {pkg.includes.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <Check size={15} className="text-[#ff6b00] shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    href="/contact?focus=AI%20Automation"
                                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
                                        pkg.highlight
                                            ? "bg-[#ff6b00] hover:bg-[#e85e00] text-white"
                                            : "bg-black hover:bg-[#ff6b00] text-white"
                                    }`}
                                >
                                    <span>Request Fixed Quote</span>
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        ))}
                    </div>

                    <p className="text-xs text-black/60 leading-relaxed">
                        <strong>Requirements note:</strong> Real-time IndiaMART integration requires an eligible paid
                        IndiaMART seller plan with CRM Push/Pull API enabled. Outbound WhatsApp follow-ups require Meta
                        Business API template approval and buyer opt-in; email replies and internal team alerts work
                        immediately without template fees.
                    </p>
                </section>

                {/* FAQs */}
                <section className="space-y-5">
                    <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                        04 // FREQUENTLY ASKED QUESTIONS
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                        Common Integration Questions
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((faq) => (
                            <div
                                key={faq.q}
                                className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2"
                            >
                                <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Final Demo CTA */}
                <section className="rounded-2xl bg-black text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b-4 border-[#ff6b00]">
                    <div className="space-y-2 max-w-[600px]">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold tracking-wider">
                            READY TO AUTOMATE YOUR ENQUIRIES?
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                            See Your Own IndiaMART Lead Flow Live
                        </h2>
                        <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                            Share 1 sample enquiry and your quotation format. We&apos;ll map out the exact Sheets/CRM
                            fields, API requirements, and a fixed INR setup quote within 24 hours.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <Link
                            href="/contact?focus=AI%20Automation"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors"
                        >
                            <span>Book a Demo</span>
                            <ArrowUpRight size={16} />
                        </Link>
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 hover:border-white text-white text-sm font-bold transition-colors"
                        >
                            <MessageCircle size={16} />
                            <span>WhatsApp Nashit</span>
                        </a>
                    </div>
                </section>
            </div>
        </main>
    );
}
