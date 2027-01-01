import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    ArrowUpRight,
    Calendar,
    Clock,
    User,
    AlertTriangle,
    ExternalLink,
    CheckCircle2,
} from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump, type QuickJumpItem } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { WhatsappApiPricingCalculator } from "@/components/blog/tools/WhatsappApiPricingCalculator";

export const metadata: Metadata = {
    title: "WhatsApp API Pricing in India (2027): Rates & Calculator",
    description:
        "WhatsApp API pricing in India: ₹0.8631 per marketing and ₹0.115 per utility message. See Meta's rate card, GST, provider fees and a free calculator.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/whatsapp-api-pricing-india",
    },
    openGraph: {
        title: "WhatsApp API Pricing in India (2027): Meta Rates, Provider Fees & Calculator",
        description:
            "Full WhatsApp Business API rate card for India (+91): ₹0.8631 marketing, ₹0.115 utility/authentication, 1,000 free monthly service replies, 18% GST, and interactive calculator.",
        url: "https://www.matryxtechnology.com/whatsapp-api-pricing-india",
        type: "article",
        images: [
            {
                url: "/og-whatsapp-api-pricing-india.jpg",
                width: 1200,
                height: 630,
                alt: "WhatsApp API pricing in India 2027 Meta INR rate card breakdown",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "WhatsApp API Pricing in India (2027): Rates & Calculator",
        description:
            "Meta India INR rates (₹0.8631 marketing, ₹0.115 utility/OTP, 1,000 free service replies), 18% GST, BSP markups & free calculator.",
        images: ["/og-whatsapp-api-pricing-india.jpg"],
    },
};

const quickJumpItems: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#how-it-works", label: "How Billing Works" },
    { href: "#rate-card", label: "India Rate Card" },
    { href: "#provider-fees", label: "Provider Markups" },
    { href: "#tools", label: "Cost Calculator" },
    { href: "#worked-examples", label: "Worked Examples" },
    { href: "#step-by-step", label: "7 Ways to Lower Cost" },
    { href: "#common-mistakes", label: "Common Mistakes" },
    { href: "#faq", label: "FAQs" },
    { href: "#bonus-checklist", label: "Free Checklist" },
];

const quickRateSummary = [
    { category: "Marketing", metaRate: "0.8631", withGst: "1.0185" },
    { category: "Utility", metaRate: "0.115", withGst: "0.1357" },
    { category: "Authentication", metaRate: "0.115", withGst: "0.1357" },
    { category: "Service (after 1,000 free per number/month)", metaRate: "0.115", withGst: "0.1357" },
];

const detailedRateCard = [
    {
        category: "Marketing",
        typicalUse: "Offers, launches, festival greetings, cart reminders, re-engagement",
        ratePerMsg: "₹0.8631",
        perThousand: "₹863.10",
        perThousandGst: "₹1,018.46",
        highlight: true,
    },
    {
        category: "Utility",
        typicalUse: "Order updates, payment receipts, delivery alerts, appointment reminders",
        ratePerMsg: "₹0.115",
        perThousand: "₹115.00",
        perThousandGst: "₹135.70",
    },
    {
        category: "Authentication",
        typicalUse: "OTPs and login codes",
        ratePerMsg: "₹0.115",
        perThousand: "₹115.00",
        perThousandGst: "₹135.70",
    },
    {
        category: "Service",
        typicalUse: "Replies to a customer who messaged you first (inside the 24-hour window)",
        ratePerMsg: "₹0.115 after 1,000 free per number each month",
        perThousand: "₹0 for first 1,000",
        perThousandGst: "₹0 for first 1,000",
    },
];

const providerModels = [
    {
        model: "Monthly subscription",
        howItWorks: "Fixed fee for the platform, inbox, chatbot builder and a number of agent seats",
        watchFor: "Seat limits and feature tiers that force an upgrade",
    },
    {
        model: "Per-message markup",
        howItWorks: "A small amount added to Meta's rate on every message",
        watchFor:
            "Published examples from Indian providers list marketing at roughly ₹0.95 to ₹0.99 and utility at roughly ₹0.13 to ₹0.14 per message, against Meta's ₹0.8631 and ₹0.115",
    },
    {
        model: "Pass-through",
        howItWorks: "Meta's rate charged at cost, with the provider earning from the subscription",
        watchFor: "Often cheaper at high volume, but check the monthly subscription price",
    },
    {
        model: "One-time setup",
        howItWorks: "Fee for onboarding, number verification or templates",
        watchFor: "Whether it is refundable or already included",
    },
];

const workedExamples = [
    {
        title: "Example 1: Small online store",
        subtitle: "Mixed promos, order alerts, OTP logins & 4,000 service replies (1 phone number)",
        rows: [
            { type: "Marketing", volume: "2,000", cost: "1,726.20" },
            { type: "Utility", volume: "1,500", cost: "172.50" },
            { type: "Authentication", volume: "500", cost: "57.50" },
            { type: "Service", volume: "4,000 (3,000 billable)", cost: "345.00" },
        ],
        subtotal: "2,301.20",
        gst: "414.22",
        total: "₹2,715.42",
        note: "The 2,000 marketing messages cost 75% of Meta's bill. This is why a smaller, better-targeted marketing list saves more than anything else.",
    },
    {
        title: "Example 2: Clinic with appointment reminders",
        subtitle: "Utility-heavy appointment reminders & confirmations (1 phone number)",
        rows: [
            { type: "Marketing", volume: "300", cost: "258.93" },
            { type: "Utility", volume: "2,500", cost: "287.50" },
            { type: "Service", volume: "1,500 (500 billable)", cost: "57.50" },
        ],
        subtotal: "603.93",
        gst: "108.71",
        total: "₹712.64",
        note: "Reminders and confirmations are utility messages, so this business pays well under ₹1,000 a month to Meta.",
    },
    {
        title: "Example 3: High-volume broadcast business",
        subtitle: "Large-scale campaigns + order updates (1 phone number, 44,000 billable msgs)",
        rows: [
            { type: "Marketing", volume: "20,000", cost: "17,262.00" },
            { type: "Utility", volume: "10,000", cost: "1,150.00" },
            { type: "Authentication", volume: "5,000", cost: "575.00" },
            { type: "Service", volume: "10,000 (9,000 billable)", cost: "1,035.00" },
        ],
        subtotal: "20,022.00",
        gst: "3,603.96",
        total: "₹23,625.96",
        note: "At this size, a markup of even ₹0.10 per message from your provider would add about ₹4,400 before GST (44,000 billable messages × ₹0.10). Compare providers on the per-message markup, not only the monthly fee.",
    },
];

const costSavingSteps = [
    {
        title: "Message people who want to hear from you",
        detail: "Marketing is the expensive category. Send offers to opted-in customers who have engaged recently, not to your whole list.",
    },
    {
        title: "Keep utility templates purely transactional",
        detail: "Do not add promotions or discount codes to order or appointment messages, or Meta can reclassify and bill them as marketing.",
    },
    {
        title: "Use free entry point windows",
        detail: "Send customers to WhatsApp from Click-to-WhatsApp ads and Facebook/Instagram page buttons, and respond inside the free entry point window (up to 72 hours per Meta's rules).",
    },
    {
        title: "Answer inside the 24-hour customer service window",
        detail: "Replying as a service message (₹0.115 after 1,000 free/month) is ~7.5x cheaper than sending a new marketing template later. Instant AI or n8n replies keep chats inside the window.",
    },
    {
        title: "Use WhatsApp for OTPs only where it makes sense",
        detail: "At ₹0.115 an OTP is inexpensive, though it only reaches users who have active WhatsApp and mobile data on that phone number.",
    },
    {
        title: "Compare exact provider markups in rupees per message",
        detail: "Ask BSP vendors for their per-message markup in rupees and plug both markup and monthly subscription into the calculator above before signing.",
    },
    {
        title: "Watch quality rating and opt-ins closely",
        detail: "Frequent blocks and spam reports lower your messaging limits and force you to send less. Collect explicit DPDP-compliant opt-in before sending marketing messages.",
    },
];

const commonMistakes = [
    {
        mistake: "Budgeting only for Meta's fee",
        example: "Add your provider's monthly subscription or per-message markup and 18% GST before comparing quotes.",
    },
    {
        mistake: "Assuming utility messages are free",
        example:
            "Utility templates cost ₹0.115 each in India. Some were free inside the 24-hour window before 1 October 2026, so older blog posts may be out of date.",
    },
    {
        mistake: "Mixing promotions into utility templates",
        example: "Including a coupon code in an order-confirmation message can trigger Meta category reclassification to ₹0.8631 marketing.",
    },
    {
        mistake: "Ignoring the per-number allowance",
        example: "The 1,000 free monthly service messages apply per business phone number, not across your entire portfolio.",
    },
    {
        mistake: "Counting sent attempts instead of delivered messages",
        example: "Meta bills for delivered messages, so your monthly spend follows actual deliveries rather than queued attempts.",
    },
    {
        mistake: "Picking a provider based purely on the lowest monthly subscription",
        example: "A cheap ₹999/month plan carrying a ₹0.10–₹0.15 per-message markup costs far more at scale than a flat-fee pass-through provider.",
    },
];

const faqs = [
    {
        q: "How much does the WhatsApp API cost in India?",
        a: "Meta charges ₹0.8631 per delivered marketing message and ₹0.115 per utility or authentication message in India, plus 18% GST. Service replies cost ₹0.115 after the first 1,000 free each month per business phone number. Providers add their own platform fee or markup on top.",
    },
    {
        q: "What is the WhatsApp API pricing per message?",
        a: "Per-message pricing depends on category and recipient country. For a +91 number: marketing ₹0.8631, utility ₹0.115, authentication ₹0.115, service ₹0.115 after the free allowance. These are Meta's INR list rates effective 1 October 2026, before GST.",
    },
    {
        q: "Is the WhatsApp Business API free?",
        a: "No. The Cloud API itself is free to use, but Meta charges for each delivered template message, and for service messages beyond the free allowance. Messages your customers send you are free. The WhatsApp Business app is free but is not the API.",
    },
    {
        q: "What is the difference between WhatsApp Business API pricing and WhatsApp Cloud API pricing?",
        a: "There is no difference in Meta's message rates. The Cloud API is Meta's hosted version of the Business API, and both use the same per-message rate card. The difference is in who hosts the connection and any fees your provider adds.",
    },
    {
        q: "How much does a WhatsApp marketing message cost in India?",
        a: "A WhatsApp marketing message to an Indian number costs ₹0.8631 on Meta's rate card, or about ₹1.02 with 18% GST. A provider markup, if any, is added on top. Sending 1,000 marketing messages costs about ₹1,018 with GST before provider fees.",
    },
    {
        q: "Do I have to pay GST on WhatsApp API charges?",
        a: "Yes. Indian businesses are charged 18% GST on Meta's message fees, and on provider fees. Add GST when you compare quotes.",
    },
    {
        q: "Are WhatsApp service replies free?",
        a: "Replies inside the 24-hour customer service window are free for the first 1,000 per business phone number each month. After that, each service message costs ₹0.115. Messages inside a free entry point window, such as one opened by a Click-to-WhatsApp ad, are not charged.",
    },
    {
        q: "Does a WhatsApp API provider charge extra?",
        a: "Most do. Providers charge a monthly platform fee, a per-message markup, or both. Some pass Meta's rate through at cost and earn from the subscription. Ask each provider for the markup in rupees per message so you can compare.",
    },
    {
        q: "What is the cheapest way to send WhatsApp messages at scale?",
        a: "Use utility templates for transactional messages, send marketing only to opted-in and engaged customers, reply inside the 24-hour window, and choose a provider with a low per-message markup. Compare total monthly cost with the calculator above.",
    },
    {
        q: "Will WhatsApp API pricing in India change in 2027?",
        a: "Meta's 1 January 2027 INR rate card keeps India's marketing rate at ₹0.8631 and utility and authentication at ₹0.115. Mandatory INR billing for Indian WhatsApp Business Accounts is now in effect as of 1 January 2027, so confirm your account currency is set to INR.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "WhatsApp API Pricing in India (2027): Meta Rates, Provider Fees and a Cost Calculator",
            description:
                "WhatsApp API pricing in India: ₹0.8631 per marketing and ₹0.115 per utility message. See Meta's rate card, GST, provider fees and a free calculator.",
            image: "https://www.matryxtechnology.com/hero-whatsapp-api-pricing-india.svg",
            author: {
                "@type": "Person",
                name: "Nashit Ansari",
                url: "https://www.matryxtechnology.com/about",
            },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: {
                    "@type": "ImageObject",
                    url: "https://www.matryxtechnology.com/icon.png",
                },
            },
            datePublished: "2026-12-23",
            dateModified: "2026-12-23",
            mainEntityOfPage: "https://www.matryxtechnology.com/whatsapp-api-pricing-india",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.matryxtechnology.com",
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Blogs & Guides",
                    item: "https://www.matryxtechnology.com/blogs",
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "WhatsApp API Pricing in India (2027)",
                    item: "https://www.matryxtechnology.com/whatsapp-api-pricing-india",
                },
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

export default function WhatsappApiPricingIndiaPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20WhatsApp%20API%20Pricing%20in%20India%20guide%20and%20want%20help%20choosing%20a%20provider%20or%20setting%20up%20WhatsApp%20automation.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / whatsapp-api-pricing-india
                </span>
            </div>

            {/* Header */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        WHATSAPP BUSINESS API // 2027 INDIA PRICING GUIDE
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        WhatsApp API Pricing in India (2027): Meta Rates, Provider Fees and a Cost Calculator
                    </h1>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>Last updated 23 December 2026</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>9 min read · Rate card + calculator</span>
                        </span>
                    </div>

                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/10 bg-[#0A0A0A]">
                        <Image
                            src="/hero-whatsapp-api-pricing-india.svg"
                            alt="WhatsApp API pricing in India 2027 Meta INR rate card breakdown"
                            fill
                            priority
                            className="object-contain"
                        />
                    </div>
                </div>
            </header>

            {/* Body */}
            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="WhatsApp API pricing in India is charged per delivered message. On Meta's INR rate card effective 1 October 2026 (maintained on the 1 January 2027 card), a marketing message costs ₹0.8631 and a utility or authentication message costs ₹0.115, both before 18% GST. Service replies are free for the first 1,000 per business phone number each month, then ₹0.115 each. On top of Meta's fee, most businesses pay a provider (BSP) a monthly platform subscription or per-message markup."
                        metrics={[
                            { label: "Marketing Rate (+91)", value: "₹0.8631 (₹1.0185 w/ GST)" },
                            { label: "Utility / Auth OTP", value: "₹0.115 (₹0.1357 w/ GST)" },
                            { label: "Free Service Replies", value: "1,000 / mo / number" },
                        ]}
                    />

                    {/* Quick Rate Summary Table */}
                    <div className="overflow-x-auto rounded-xl border border-black/15">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-neutral-50 border-b border-black/10 font-mono text-xs uppercase text-black/60">
                                    <th className="p-4">Message Type</th>
                                    <th className="p-4">Meta Rate (₹)</th>
                                    <th className="p-4">With 18% GST (₹)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/10 bg-white">
                                {quickRateSummary.map((row) => (
                                    <tr key={row.category}>
                                        <td className="p-4 font-bold text-black">{row.category}</td>
                                        <td className="p-4 font-mono">₹{row.metaRate}</td>
                                        <td className="p-4 font-mono font-semibold text-[#ff6b00]">₹{row.withGst}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs sm:text-sm text-black/65 -mt-6">
                        Rates checked on 23 December 2026 against Meta&apos;s INR rate card and several Indian
                        providers. India&apos;s rates stay the same on the 1 January 2027 INR card. Always confirm on{" "}
                        <a
                            href="https://developers.facebook.com/docs/whatsapp/pricing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#ff6b00] underline font-semibold"
                        >
                            Meta&apos;s official pricing page
                        </a>{" "}
                        before finalizing a budget.
                    </p>

                    <BlogQuickJump items={quickJumpItems} />

                    {/* Section 1: How Billing Works */}
                    <section id="how-it-works" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            1. How WhatsApp API pricing works in India
                        </h2>
                        <p className="text-sm sm:text-base">
                            Since <strong>1 July 2025</strong>, Meta charges the WhatsApp Business Platform{" "}
                            <strong>per delivered message</strong>. The older model, which billed per 24-hour
                            conversation, is gone. Today, the price of a message depends on two things:
                        </p>
                        <ul className="space-y-2 list-disc pl-5 text-sm sm:text-base">
                            <li>
                                <strong>The message category:</strong> marketing, utility, authentication, or service.
                            </li>
                            <li>
                                <strong>The country of the person receiving it:</strong> a message delivered to a{" "}
                                <code>+91</code> number uses the India INR rate card.
                            </li>
                        </ul>
                        <p className="text-sm sm:text-base">
                            The WhatsApp Cloud API is free to access — Meta charges for the messages you deliver
                            through it, not for API access. That is why &ldquo;WhatsApp Cloud API pricing&rdquo; and
                            &ldquo;WhatsApp Business API pricing&rdquo; follow the same rate card.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            <div className="rounded-xl border border-black/15 bg-white p-5 space-y-1.5">
                                <div className="font-mono text-xs font-bold uppercase text-[#ff6b00]">
                                    Bill 01 // Meta&apos;s Per-Message Fee
                                </div>
                                <p className="text-sm text-black/80">
                                    Direct INR per-delivered-message rate based on category and recipient country.
                                </p>
                            </div>
                            <div className="rounded-xl border border-black/15 bg-white p-5 space-y-1.5">
                                <div className="font-mono text-xs font-bold uppercase text-[#ff6b00]">
                                    Bill 02 // Provider (BSP) Fee or Markup
                                </div>
                                <p className="text-sm text-black/80">
                                    A monthly platform subscription, a per-message markup, or both — unless developers
                                    connect your workspace directly to Meta&apos;s Cloud API via custom code or{" "}
                                    <Link
                                        href="/n8n-vs-make-vs-zapier-india"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        self-hosted n8n workflows
                                    </Link>
                                    .
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Detailed Rate Card + Categories + Free Allowances */}
                    <section id="rate-card" className="scroll-mt-24 space-y-8">
                        <div className="space-y-3">
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                2. Meta&apos;s WhatsApp API rate card for India (+91)
                            </h2>
                            <p className="text-sm sm:text-base">
                                Meta&apos;s list rates per delivered message to an Indian number, in Indian rupees,
                                effective <strong>1 October 2026</strong>:
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-neutral-50 border-b border-black/10 font-mono text-xs uppercase text-black/60">
                                        <th className="p-4">Category</th>
                                        <th className="p-4">Typical Use</th>
                                        <th className="p-4">Rate / Msg</th>
                                        <th className="p-4">Per 1,000</th>
                                        <th className="p-4">Per 1,000 + 18% GST</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {detailedRateCard.map((row) => (
                                        <tr
                                            key={row.category}
                                            className={row.highlight ? "bg-[#ff6b00]/5" : "bg-white"}
                                        >
                                            <td className="p-4 font-bold text-black">{row.category}</td>
                                            <td className="p-4 text-black/75">{row.typicalUse}</td>
                                            <td className="p-4 font-mono">{row.ratePerMsg}</td>
                                            <td className="p-4 font-mono">{row.perThousand}</td>
                                            <td className="p-4 font-mono font-bold text-[#ff6b00]">
                                                {row.perThousandGst}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-2 text-xs sm:text-sm">
                            <p>
                                <strong>Authentication-international:</strong> A higher rate of{" "}
                                <strong>₹2.4971</strong> applies to authentication messages sent to Indian users by
                                eligible businesses operating outside India.
                            </p>
                            <p>
                                <strong>Volume tiers:</strong> Utility stays at ₹0.115 until 25 million messages/month
                                and authentication stays at ₹0.115 until 750,000/month. Marketing has no volume tiers,
                                so small and mid-size teams rarely trigger tier discounts.
                            </p>
                        </div>

                        {/* Categories */}
                        <div className="space-y-3">
                            <h3 className="text-lg sm:text-xl font-bold text-black">
                                Which category does your message fall into?
                            </h3>
                            <p className="text-sm sm:text-base">
                                Meta assigns the category from your template wording — not from your label. That distinction
                                matters because a marketing message costs roughly <strong>7.5x</strong> as much as a
                                utility message. Keeping promotional copy out of order updates avoids surprise
                                reclassification.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                <div className="rounded-xl border border-black/10 bg-white p-4">
                                    <div className="font-bold text-black mb-1">Utility (₹0.115)</div>
                                    <p className="text-black/75">
                                        Transactional updates the user triggered: &ldquo;Order #4821 shipped&rdquo;,
                                        &ldquo;Appointment tomorrow at 5 pm&rdquo;, &ldquo;Payment of ₹2,499 received&rdquo;.
                                    </p>
                                </div>
                                <div className="rounded-xl border border-black/10 bg-white p-4">
                                    <div className="font-bold text-black mb-1">Marketing (₹0.8631)</div>
                                    <p className="text-black/75">
                                        Anything that promotes, upsells, or re-engages: discounts, product launches,
                                        cart reminders carrying offers, or festive broadcasts.
                                    </p>
                                </div>
                                <div className="rounded-xl border border-black/10 bg-white p-4">
                                    <div className="font-bold text-black mb-1">Authentication (₹0.115)</div>
                                    <p className="text-black/75">One-time passwords (OTPs) and login verification codes.</p>
                                </div>
                                <div className="rounded-xl border border-black/10 bg-white p-4">
                                    <div className="font-bold text-black mb-1">Service (1,000 free/mo/number)</div>
                                    <p className="text-black/75">
                                        Free-form human or AI chatbot replies inside the 24-hour window after a customer
                                        messages first.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Free allowances */}
                        <div className="rounded-xl border border-black/15 bg-white p-6 space-y-2.5">
                            <h3 className="text-lg font-bold text-black">What is free on the WhatsApp API</h3>
                            <ul className="space-y-2 list-disc pl-5 text-sm text-black/80">
                                <li>
                                    <strong>Incoming customer messages:</strong> Meta never charges for messages sent to
                                    you.
                                </li>
                                <li>
                                    <strong>First 1,000 service replies per month per phone number:</strong> Resets
                                    monthly without rollover; ₹0.115 per reply after 1,000.
                                </li>
                                <li>
                                    <strong>Free entry point windows:</strong> Chats started from Click-to-WhatsApp ads
                                    or Facebook Page CTA buttons open a 72-hour free messaging window under Meta&apos;s
                                    conditions.
                                </li>
                                <li>
                                    <strong>Cloud API access:</strong> Zero licence fee from Meta (unlike the phone-only
                                    WhatsApp Business app, which is free but lacks API automation and multi-agent sync).
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 3: Provider Fees */}
                    <section id="provider-fees" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3. Provider fees: the second bill to budget for
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-neutral-50 border-b border-black/10 font-mono text-xs uppercase text-black/60">
                                        <th className="p-4">Provider Model</th>
                                        <th className="p-4">How It Works</th>
                                        <th className="p-4">What to Watch For</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {providerModels.map((item) => (
                                        <tr key={item.model}>
                                            <td className="p-4 font-bold text-black">{item.model}</td>
                                            <td className="p-4">{item.howItWorks}</td>
                                            <td className="p-4 text-black/75">{item.watchFor}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-2 text-sm">
                            <div className="font-bold text-black">
                                5 questions to ask any WhatsApp BSP before signing:
                            </div>
                            <ol className="list-decimal pl-5 space-y-1 text-black/80">
                                <li>
                                    Do you pass Meta&apos;s rate through at cost, or add a rupee markup per message?
                                </li>
                                <li>What agent seats and features are included in the base monthly tier?</li>
                                <li>Is 18% GST billed on both Meta fees and platform subscriptions?</li>
                                <li>Do you add any surcharge on customer-initiated service replies?</li>
                                <li>Can I export contacts, templates, and chat histories cleanly if we switch?</li>
                            </ol>
                        </div>
                    </section>

                    {/* Section 4: Native Interactive Calculator */}
                    <WhatsappApiPricingCalculator />

                    {/* Formula Box */}
                    <div className="rounded-xl border border-black/15 bg-neutral-950 text-white p-6 space-y-2">
                        <div className="font-mono text-xs uppercase tracking-wider text-[#ff6b00] font-bold">
                            BILLING FORMULA BEHIND THE CALCULATOR
                        </div>
                        <pre className="text-xs sm:text-sm font-mono text-white/90 overflow-x-auto leading-relaxed">
{`Meta cost = (marketing × ₹0.8631)
          + (utility × ₹0.115)
          + (authentication × ₹0.115)
          + ((service − 1,000 × numbers) × ₹0.115)

Provider cost = (billable messages × markup per message) + monthly platform fee
Total monthly bill = (Meta cost + Provider cost) × 1.18  (18% GST)`}
                        </pre>
                    </div>

                    {/* Section 5: Worked Examples */}
                    <section id="worked-examples" className="scroll-mt-24 space-y-5">
                        <div className="space-y-2">
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                5. Worked monthly cost examples (1 number + 18% GST)
                            </h2>
                            <p className="text-sm sm:text-base">
                                All three scenarios below use Meta&apos;s 1 October 2026 INR list rates, 1 business phone
                                number, and 18% GST before adding any provider markup or platform fee:
                            </p>
                        </div>

                        <div className="space-y-5">
                            {workedExamples.map((ex) => (
                                <div key={ex.title} className="rounded-xl border border-black/15 bg-white overflow-hidden">
                                    <div className="px-5 py-4 bg-neutral-50 border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                        <div>
                                            <h3 className="text-base sm:text-lg font-bold text-black">{ex.title}</h3>
                                            <p className="text-xs text-black/60">{ex.subtitle}</p>
                                        </div>
                                        <span className="font-mono text-sm font-extrabold text-[#ff6b00]">
                                            Total: {ex.total} / mo
                                        </span>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                            <thead>
                                                <tr className="border-b border-black/10 font-mono text-[11px] uppercase text-black/55">
                                                    <th className="px-5 py-3">Category</th>
                                                    <th className="px-5 py-3">Messages / Mo</th>
                                                    <th className="px-5 py-3 text-right">Meta Cost (₹)</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-black/10">
                                                {ex.rows.map((r) => (
                                                    <tr key={r.type}>
                                                        <td className="px-5 py-2.5 font-medium text-black">{r.type}</td>
                                                        <td className="px-5 py-2.5 font-mono">{r.volume}</td>
                                                        <td className="px-5 py-2.5 text-right font-mono">₹{r.cost}</td>
                                                    </tr>
                                                ))}
                                                <tr className="bg-neutral-50/70">
                                                    <td className="px-5 py-2.5 font-semibold text-black" colSpan={2}>
                                                        Meta subtotal (before GST)
                                                    </td>
                                                    <td className="px-5 py-2.5 text-right font-mono font-semibold">
                                                        ₹{ex.subtotal}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="px-5 py-2.5 text-black/70" colSpan={2}>
                                                        GST at 18%
                                                    </td>
                                                    <td className="px-5 py-2.5 text-right font-mono">₹{ex.gst}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="px-5 py-3.5 bg-neutral-50 border-t border-black/10 text-xs sm:text-sm text-black/75">
                                        {ex.note}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2027 INR Billing Rule Callout */}
                    <section className="rounded-2xl border-2 border-[#ff6b00] bg-[#ff6b00]/5 p-6 space-y-3">
                        <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                            IMPORTANT COMPLIANCE // EFFECTIVE 1 JANUARY 2027
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                            Mandatory INR billing &amp; 1 January 2027 rate card update
                        </h2>
                        <ul className="space-y-2 text-sm text-black/80 list-disc pl-5">
                            <li>
                                <strong>Mandatory INR billing (effective 1 January 2027):</strong> Businesses whose
                                Sold-To country is India must bill every WhatsApp Business Account in their Meta
                                portfolio in INR; from 1 January 2027, Meta halts delivery on eligible non-INR
                                accounts.
                            </li>
                            <li>
                                <strong>1 January 2027 rates stay unchanged in India:</strong> While Meta aligns USD,
                                INR, and IDR FX tables, India&apos;s INR rates stay at <strong>₹0.8631</strong>{" "}
                                (marketing) and <strong>₹0.115</strong> (utility/authentication).
                            </li>
                            <li>
                                <strong>Six-month notice window:</strong> Meta provides at least six months&apos; notice
                                prior to changing rate cards.
                            </li>
                        </ul>
                    </section>

                    {/* Section 6: Step-by-Step Ways to Lower Cost */}
                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            6. 7 practical ways to lower your monthly WhatsApp API bill
                        </h2>
                        <ol className="space-y-3">
                            {costSavingSteps.map((step, i) => (
                                <li
                                    key={step.title}
                                    className="rounded-xl border border-black/10 bg-white p-5 flex items-start gap-3.5"
                                >
                                    <span className="font-mono text-xs font-extrabold text-[#ff6b00] bg-[#ff6b00]/10 px-2.5 py-1 rounded shrink-0 mt-0.5">
                                        {`0${i + 1}`}
                                    </span>
                                    <div className="space-y-1">
                                        <h3 className="text-sm sm:text-base font-bold text-black">{step.title}</h3>
                                        <p className="text-xs sm:text-sm text-black/70 leading-relaxed">
                                            {step.detail}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* Section 7: Common Mistakes */}
                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            7. 6 common WhatsApp API budgeting mistakes
                        </h2>
                        <div className="space-y-3">
                            {commonMistakes.map((item) => (
                                <div
                                    key={item.mistake}
                                    className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5"
                                >
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* FAQ */}
                    <section id="faq" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently asked questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                    <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Related Reading & Matryx Help */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-4">
                        <div className="space-y-2">
                            <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                                NEED HELP SETTING UP WHATSAPP AUTOMATION?
                            </div>
                            <p className="text-sm text-black/80">
                                Matryx Technology builds WhatsApp automations for lead follow-up, order updates,
                                appointment reminders, and customer support using n8n, Make, and official WhatsApp APIs
                                — always estimating monthly Meta + BSP fees transparently before launch.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold pt-2 border-t border-black/10">
                            <Link
                                href="/automate-whatsapp-customer-support-with-ai"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Automate WhatsApp Support with AI (9 Steps) →
                            </Link>
                            <Link
                                href="/automate-website-leads-whatsapp-google-sheets"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Automate Website Leads to WhatsApp &amp; Sheets →
                            </Link>
                            <Link
                                href="/ai-automation-cost-in-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                AI Automation Cost in India (2026) →
                            </Link>
                            <Link
                                href="/dpdp-act-compliance-small-business-website"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                DPDP Act Consent &amp; Opt-In Rules →
                            </Link>
                            <Link
                                href="/services/ai-automation"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4 inline-flex items-center gap-1"
                            >
                                <span>Explore AI Automation Services</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </section>

                    <div id="bonus-checklist" className="scroll-mt-24">
                        <BlogLeadCapture
                            bonusTitle="2027 WhatsApp API Cost & BSP Audit Checklist"
                            bonusDescription="Get our email summary covering Meta's India rate card, 5 BSP negotiation questions, and transactional template hygiene rules."
                            bonusSummaryText="WhatsApp API India 2027 Quick Sheet: Marketing ₹0.8631 (₹1.0185 w/ GST), Utility/Auth ₹0.115 (₹0.1357 w/ GST), first 1,000 service replies free per business number per month, plus mandatory INR billing effective 1 Jan 2027."
                            guideUrl="https://www.matryxtechnology.com/whatsapp-api-pricing-india"
                            whatsappHref={whatsappHref}
                            defaultFocus="AI Automation"
                        />
                    </div>

                    <BlogDisclaimer
                        type="pricing"
                        customNote="This guide is for general informational purposes and is not financial or legal advice. Meta's per-message rates (checked 23 December 2026 against Meta's INR rate card effective 1 October 2026), free allowances, INR billing rules, and BSP markups can change — always verify live figures on Meta's official pricing documentation before committing to a budget."
                    />

                    <BlogAuthorBox />

                    {/* Sources */}
                    <section className="rounded-xl border border-black/10 bg-white p-6 space-y-3">
                        <div className="font-mono text-xs font-bold uppercase tracking-wider text-black/55">
                            SOURCES &amp; OFFICIAL DOCUMENTATION
                        </div>
                        <ul className="space-y-2 text-xs sm:text-sm text-black/75">
                            <li>
                                <a
                                    href="https://developers.facebook.com/docs/whatsapp/pricing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 hover:text-[#ff6b00] underline underline-offset-2"
                                >
                                    <span>Meta for Developers: Pricing on the WhatsApp Business Platform (INR Rate Card)</span>
                                    <ExternalLink size={12} />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://developers.facebook.com/docs/whatsapp/pricing/updates-to-pricing/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 hover:text-[#ff6b00] underline underline-offset-2"
                                >
                                    <span>Meta for Developers: 1 January 2027 Pricing Updates &amp; INR Billing</span>
                                    <ExternalLink size={12} />
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-black/65">
                                <CheckCircle2 size={14} className="text-[#ff6b00] shrink-0 mt-0.5" />
                                <span>
                                    Published Indian BSP rate guides cross-checked 23 December 2026 for provider markup
                                    examples and GST billing behavior.
                                </span>
                            </li>
                        </ul>
                    </section>
                </div>
            </article>
        </main>
    );
}
