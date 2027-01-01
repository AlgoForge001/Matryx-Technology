import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { AiAutomationRoiTool } from "@/components/blog/tools/AiAutomationRoiTool";

export const metadata: Metadata = {
    title: "Automate WhatsApp Support with AI: 9 Steps & Cost (2027)",
    description:
        "Follow 9 practical steps to automate WhatsApp customer support with AI in India: Business App vs API, n8n/Make workflows, pricing, and pitfalls.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/automate-whatsapp-customer-support-with-ai",
    },
    openGraph: {
        title: "Automate WhatsApp Customer Support with AI: 2027 Guide",
        description:
            "Learn how to automate WhatsApp customer support with AI: tools, setup steps, costs in India, and mistakes to avoid. Step-by-step guide.",
        url: "https://www.matryxtechnology.com/automate-whatsapp-customer-support-with-ai",
        type: "article",
        images: [{ url: "/ai-booking.jpg", alt: "WhatsApp AI chatbot answering customer question" }],
    },
};

const whatToAutomate = [
    { task: "Answer FAQs", example: "Prices, timings, location, delivery, refund policy" },
    { task: "Capture leads", example: "Ask name, need, and budget, then save to CRM or Google Sheets" },
    { task: "Book appointments", example: "Clinic, salon, coaching, or consultation slots" },
    { task: "Order updates", example: "Order confirmed, shipped, out for delivery" },
    { task: "Payment reminders", example: "Invoice links and due-date reminders" },
    { task: "Follow-ups", example: "Message leads who did not reply after 24–48 hours" },
    { task: "Feedback & reviews", example: "Ask for a rating or Google review after a visit or order" },
    { task: "Handoff to a human", example: "Pass complex chats to your team with full conversation history" },
];

const appVsApi = [
    {
        feature: "Cost",
        app: "Free",
        api: "Provider fee + Meta per-conversation charges",
    },
    {
        feature: "Automation",
        app: "Basic only (greeting, away message, quick replies)",
        api: "Full AI chatbots, workflows & custom integrations",
    },
    {
        feature: "Team access",
        app: "Limited devices",
        api: "Multiple team agents on one verified number",
    },
    {
        feature: "Integrations",
        app: "Almost none",
        api: "CRM, Google Sheets, Razorpay, Calendar & order systems",
    },
    {
        feature: "Best for",
        app: "Very small shops replying manually",
        api: "Growing businesses wanting real automation",
    },
];

const setupSteps = [
    {
        step: "01",
        title: "List your most common questions",
        detail: "Look at your last 100 customer WhatsApp chats and write down the top 15–20 repeated questions. These become your bot's knowledge base.",
    },
    {
        step: "02",
        title: "Decide what the bot should and should not do",
        detail: "Let it answer pricing/timings, book appointments, and collect leads. Escalate complaints, refunds, and medical/legal edge cases straight to a human.",
    },
    {
        step: "03",
        title: "Prepare your verified business document",
        detail: "Put FAQs, current prices, timings, and policies into one clean document. Accurate input data prevents wrong AI replies.",
    },
    {
        step: "04",
        title: "Get WhatsApp Business API access",
        detail: "Pick an official Business Solution Provider, connect your number, and complete Meta business verification (allow a few days).",
    },
    {
        step: "05",
        title: "Choose your automation engine",
        detail: "Use n8n (flexible, self-hostable), Make (visual builder), Zapier (quick app connectors), or custom Node/Python code for high-volume workflows.",
    },
    {
        step: "06",
        title: "Build the conversation flow",
        detail: "Design the welcome greeting, quick-action buttons, AI knowledge lookup, lead capture questions, and human handoff button.",
    },
    {
        step: "07",
        title: "Connect your CRM, Calendar & payments",
        detail: "Sync leads into Google Sheets or HubSpot/Zoho, connect Google Calendar/Cal.com for bookings, and plug in Razorpay links where needed.",
    },
    {
        step: "08",
        title: "Test with 50+ messy real messages",
        detail: "Test typos, Hindi/Hinglish queries, impatient messages, and off-topic prompts before letting live customers use it.",
    },
    {
        step: "09",
        title: "Launch small and review weekly",
        detail: "Start with one core flow (like FAQ + booking), read chat logs weekly, and refine prompts based on real customer questions.",
    },
];

const pricingTable = [
    {
        setup: "Basic auto-replies and menus",
        cost: "₹10,000 – ₹25,000",
        ongoing: "Small or minimal",
    },
    {
        setup: "WhatsApp chatbot with AI replies",
        cost: "₹25,000 – ₹80,000",
        ongoing: "API provider, Meta charges & AI token usage",
    },
    {
        setup: "Full flow (leads, booking, payments, reminders)",
        cost: "₹60,000 – ₹1,50,000",
        ongoing: "Higher message volume & tool subscriptions",
    },
];

const faqs = [
    {
        q: "Can I automate WhatsApp customer support for free?",
        a: "Partly. The free WhatsApp Business App includes greeting messages, away messages, and manual quick replies. For AI replies, CRM sync, and real workflow automation, you need the WhatsApp Business API, which has provider and Meta usage fees.",
    },
    {
        q: "Is WhatsApp automation allowed?",
        a: "Yes, when built on the official WhatsApp Business API and following Meta's policies — including getting customer opt-in and using approved templates for outbound notifications.",
    },
    {
        q: "Can an AI chatbot reply in Hindi and Hinglish?",
        a: "Yes. Modern AI models understand English, Hindi, and mixed Hinglish naturally. Testing with real customer phrasing in your niche is still important before launch.",
    },
    {
        q: "Will customers know they are talking to a bot?",
        a: "It is best to be transparent. Introduce the assistant clearly and always give a quick option to talk to a human. Customers care most about fast, accurate answers.",
    },
    {
        q: "How long does it take to set up?",
        a: "A basic automated menu takes 1 to 2 weeks. An AI chatbot connected to your CRM, knowledge base, and calendar bookings typically takes 2 to 4 weeks plus Meta verification time.",
    },
    {
        q: "Will it replace my support team?",
        a: "Usually no. It removes repetitive pricing, timing, and status questions so your team can focus on complex issues, high-value calls, and customer relationships.",
    },
    {
        q: "Can I use my existing WhatsApp number?",
        a: "Often yes, though a number currently used on the regular WhatsApp app usually needs to be migrated to the Business API (and cannot be logged into the standard app simultaneously).",
    },
];

const whatsappMistakes = [
    {
        mistake: "Using unofficial bulk WhatsApp automation extensions instead of Meta's Business API",
        example: "A clinic lost its main WhatsApp number permanently for violating Meta automation terms with browser scripts.",
    },
    {
        mistake: "Sending outbound follow-up blasts without explicit user opt-in",
        example: "Messaging leads who only submitted a basic callback form without WhatsApp marketing consent triggers blocks and policy penalties.",
    },
    {
        mistake: "Letting AI guess product prices or refund dates instead of grounding in a verified sheet",
        example: "A coaching business quoted outdated course fees until prices were read live from a clean FAQ knowledge sheet.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How to Automate WhatsApp Customer Support with AI (9-Step Guide & India Costs)",
            description:
                "Follow 9 practical steps to automate WhatsApp customer support with AI in India: Business App vs API, n8n/Make workflows, pricing, and pitfalls.",
            image: "https://www.matryxtechnology.com/ai-booking.jpg",
            author: {
                "@type": "Person",
                name: "Nashit Ansari",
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
            datePublished: "2026-12-16",
            dateModified: "2026-12-30",
            mainEntityOfPage: "https://www.matryxtechnology.com/automate-whatsapp-customer-support-with-ai",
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

export default function AutomateWhatsappSupportPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20WhatsApp%20AI%20support%20guide%20and%20want%20to%20set%20up%20automation%20for%20my%20business.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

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
                    guide / whatsapp-ai-support
                </span>
            </div>

            {/* Article Header */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        WHATSAPP AUTOMATION GUIDE // 2027
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Automate WhatsApp Customer Support with AI: 9 Steps &amp; Real Costs in India
                    </h1>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>Updated Dec 30, 2026</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>8 min read</span>
                        </span>
                    </div>

                    {/* Featured Visual */}
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-black/10 bg-neutral-900">
                        <Image
                            src="/ai-booking.jpg"
                            alt="WhatsApp AI chatbot answering customer question"
                            fill
                            priority
                            className="object-cover object-center"
                        />
                    </div>
                </div>
            </header>

            {/* Article Body */}
            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[820px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="To automate WhatsApp customer support reliably in India, move from the manual WhatsApp Business App to the official WhatsApp Business API connected via n8n, Make, or custom code and an efficient LLM (OpenAI/Claude) grounded in your verified FAQ document. Setup ranges ₹10,000–₹25,000 for structured menus or ₹25,000–₹80,000 for AI replies with CRM sync and human handoff."
                        metrics={[
                            { label: "Setup Cost Range", value: "₹25,000 – ₹80,000" },
                            { label: "Launch Timeline", value: "2 to 4 Weeks" },
                            { label: "Safe Infrastructure", value: "Official Meta API" },
                        ]}
                    />

                    <BlogQuickJump />

                    {/* Intro / Problem */}
                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why manual WhatsApp support drops warm Indian leads
                        </h2>
                        <p>
                            If your customers message you on WhatsApp all day, you already know the bottleneck: repeated pricing questions, late-night inquiries, missed leads, and a team spending hours typing the same replies while hot prospects move on to competitors.
                        </p>
                        <p>
                            At{" "}
                            <Link href="/about" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                Matryx Technology
                            </Link>
                            , we build official WhatsApp API + AI customer support pipelines so routine FAQs and bookings resolve instantly while complex requests reach your team cleanly.
                        </p>
                    </section>

                    {/* Why WhatsApp */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why WhatsApp is the best channel to automate in India
                        </h2>
                        <p className="text-sm sm:text-base">
                            In India, buyers prefer WhatsApp over email forms and cold calls. They expect quick replies — and if you respond an hour late, many prospects have already messaged your competitor. Automating WhatsApp customer support helps you:
                        </p>
                        <ul className="space-y-2.5 text-sm sm:text-base">
                            {[
                                "Reply instantly, 24/7 — even late at night and on holidays",
                                "Never lose a warm lead because someone forgot to follow up",
                                "Save staff hours wasted on answering the same 10 questions",
                                "Handle higher inquiry volume without expanding headcount",
                                "Share accurate, consistent prices, timings, and policies every time",
                            ].map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                    <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* What Can You Automate */}
                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What can you automate on WhatsApp? (8 use cases &amp; data)
                        </h2>
                        <p className="text-xs sm:text-sm text-black/65">
                            Capability comparison per{" "}
                            <a href="https://whatsappbusiness.com/policy/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Meta WhatsApp Business Messaging Policy
                            </a>{" "}
                            &amp;{" "}
                            <a href="https://developers.facebook.com/docs/whatsapp/pricing" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                WhatsApp Platform Pricing Docs
                            </a>
                            :
                        </p>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Task</th>
                                        <th className="p-4">Example</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {whatToAutomate.map((row) => (
                                        <tr key={row.task} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black whitespace-nowrap">{row.task}</td>
                                            <td className="p-4 text-black/75">{row.example}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-black/60">
                            Tip: Start with the 2 or 3 tasks that eat up the most daily time right now.
                        </p>
                    </section>

                    {/* Rule-Based vs AI */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Rule-based chatbot vs AI chatbot: what&apos;s the difference?
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-black/10 p-6 bg-neutral-50/50 space-y-2">
                                <span className="font-mono text-[11px] font-bold text-black/50 uppercase">OPTION 01</span>
                                <h3 className="text-lg font-bold text-black">Rule-Based Chatbot</h3>
                                <p className="text-sm text-black/70 leading-relaxed">
                                    Follows fixed menus and buttons (&ldquo;Press 1 for pricing, 2 for support&rdquo;). Affordable and predictable, but breaks when customers type free-form questions.
                                </p>
                            </div>
                            <div className="rounded-xl border border-black/10 p-6 bg-white space-y-2">
                                <span className="font-mono text-[11px] font-bold text-[#ff6b00] uppercase">OPTION 02</span>
                                <h3 className="text-lg font-bold text-black">WhatsApp AI Chatbot</h3>
                                <p className="text-sm text-black/70 leading-relaxed">
                                    Understands natural questions in English, Hindi, or Hinglish and replies from your verified business knowledge — handling far more variety cleanly.
                                </p>
                            </div>
                        </div>
                        <p className="text-sm sm:text-base">
                            <strong>Best approach for most businesses:</strong> combine both. Use quick buttons for main actions (Book Call, Pricing, Track Order) and AI for open-ended questions, with a clean human handoff option.
                        </p>
                    </section>

                    {/* Business App vs API */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            WhatsApp Business App vs WhatsApp Business API
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Feature</th>
                                        <th className="p-4">WhatsApp Business App</th>
                                        <th className="p-4">WhatsApp Business API</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {appVsApi.map((row) => (
                                        <tr key={row.feature} className="hover:bg-neutral-50">
                                            <td className="p-4 font-semibold text-black">{row.feature}</td>
                                            <td className="p-4 text-black/70">{row.app}</td>
                                            <td className="p-4 font-medium text-black">{row.api}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-black/65">
                            If you want AI replies, CRM sync, or calendar bookings, you need the official <strong>WhatsApp Business API</strong> via a Business Solution Provider (Meta conversation charges vary by category and region).
                        </p>
                    </section>

                    {/* How AI WhatsApp Support Works + Diagram */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            How AI WhatsApp support works (simple flow)
                        </h2>

                        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-black/10 bg-neutral-900">
                            <Image
                                src="/ai-automation.jpg"
                                alt="WhatsApp customer support automation workflow"
                                fill
                                className="object-cover object-center"
                            />
                        </div>

                        <ol className="space-y-2.5 text-sm sm:text-base list-decimal pl-5">
                            <li>A customer sends a WhatsApp message to your business number.</li>
                            <li>The message hits your automation pipeline (such as n8n or Make) via the WhatsApp API.</li>
                            <li>The AI checks <strong>your verified business knowledge</strong> (FAQs, price sheet, timings, policies) — not random guesses.</li>
                            <li>It replies immediately or asks a qualifying follow-up question.</li>
                            <li>If it is a new lead, details are saved straight into Google Sheets or your CRM.</li>
                            <li>If the issue is complex or sensitive, the chat is escalated to a human agent with full context.</li>
                        </ol>
                    </section>

                    {/* 9-Step Setup */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Step-by-step: how to set up WhatsApp customer support automation
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {setupSteps.map((s) => (
                                <div
                                    key={s.step}
                                    className="rounded-xl border border-black/10 bg-neutral-50/60 p-5 space-y-2"
                                >
                                    <span className="font-mono text-[11px] font-bold text-[#ff6b00]">
                                        {`STEP ${s.step}`}
                                    </span>
                                    <h3 className="text-sm sm:text-base font-bold text-black">{s.title}</h3>
                                    <p className="text-xs text-black/70 leading-relaxed">{s.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Cost Section + CTA #2 */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            How much does WhatsApp automation cost in India?
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Setup</th>
                                        <th className="p-4">One-Time Cost (INR)</th>
                                        <th className="p-4">Ongoing Costs</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {pricingTable.map((row) => (
                                        <tr key={row.setup} className="hover:bg-neutral-50">
                                            <td className="p-4 font-semibold text-black">{row.setup}</td>
                                            <td className="p-4 font-mono font-bold text-[#ff6b00] whitespace-nowrap">
                                                {row.cost}
                                            </td>
                                            <td className="p-4 text-black/70">{row.ongoing}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm sm:text-base">
                            For a complete breakdown of n8n, Make, OpenAI token costs, and monthly budgeting, read our{" "}
                            <Link href="/ai-automation-cost-in-india" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                AI Automation Cost in India (2027 Price Guide)
                            </Link>
                            .
                        </p>

                        {/* CTA #2 */}
                        <div className="my-6 p-6 rounded-xl bg-black text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <div className="font-mono text-[11px] text-[#ff6b00] uppercase font-bold mb-1">
                                    CUSTOM WHATSAPP WORKFLOW
                                </div>
                                <p className="text-sm sm:text-base font-bold">
                                    Want WhatsApp connected to your Google Sheets, CRM, or appointment calendar?
                                </p>
                            </div>
                            <Link
                                href="/contact?focus=AI+Automation"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
                            >
                                <span>Scope Your Bot</span>
                                <ArrowUpRight size={15} />
                            </Link>
                        </div>
                    </section>

                    {/* Industry Examples + Mistakes + Ready-made vs Custom */}
                    <section className="space-y-6">
                        <div className="space-y-3">
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                Real examples by industry
                            </h2>
                            <ul className="space-y-2.5 text-sm sm:text-base">
                                <li className="flex items-start gap-2.5">
                                    <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                    <span><strong>Clinics &amp; doctors:</strong> Answer timings and fees, book appointments, and send visit reminders to reduce no-shows.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                    <span><strong>Real estate:</strong> Qualify buyer leads (budget, location, BHK), share brochures, and schedule site visits.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                    <span><strong>E-commerce:</strong> Share order tracking, return policy answers, and abandoned cart nudges.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                    <span><strong>Coaching &amp; schools:</strong> Answer admissions/course FAQs and send fee or session reminders.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                    <span><strong>Restaurants &amp; service centers:</strong> Share menus/packages, confirm bookings, and send status updates.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            <div className="rounded-xl border border-black/10 p-6 space-y-3 bg-white">
                                <h2 className="text-xl font-extrabold text-black tracking-tight">
                                    Common mistakes to avoid
                                </h2>
                                <ul className="space-y-2 text-xs sm:text-sm text-black/75">
                                    <li>1. No human handoff option when the user gets stuck.</li>
                                    <li>2. Letting AI guess prices instead of reading verified docs.</li>
                                    <li>3. Sending unsolicited spam (risks WhatsApp number bans).</li>
                                    <li>4. Writing long paragraphs instead of crisp mobile replies.</li>
                                    <li>5. Launching without testing Hindi/Hinglish and typos.</li>
                                </ul>
                            </div>

                            <div className="rounded-xl border border-black/10 p-6 space-y-3 bg-neutral-50/60">
                                <h2 className="text-xl font-extrabold text-black tracking-tight">
                                    Ready-made tool vs custom build?
                                </h2>
                                <p className="text-xs sm:text-sm text-black/75 leading-relaxed">
                                    <strong>Ready-made chatbot tools</strong> work fine for simple button menus, though monthly per-seat fees add up.
                                </p>
                                <p className="text-xs sm:text-sm text-black/75 leading-relaxed">
                                    <strong>A custom build</strong> with <Link href="/services/ai-automation" className="font-semibold text-[#ff6b00] underline">Matryx Technology</Link> fits your exact process, connects your CRM, Sheets, and calendar directly, and gives you full ownership of your setup.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            9 actionable steps to build WhatsApp AI support
                        </h2>
                        <div className="space-y-3">
                            {setupSteps.map((item) => (
                                <div key={item.step} className="rounded-xl border border-black/10 bg-white p-4 sm:p-5 flex items-start gap-3">
                                    <span className="font-mono text-xs font-extrabold text-[#ff6b00] bg-[#ff6b00]/10 px-2.5 py-1 rounded shrink-0">
                                        {item.step}
                                    </span>
                                    <div className="space-y-1">
                                        <h3 className="text-sm sm:text-base font-bold text-black">{item.title}</h3>
                                        <p className="text-xs sm:text-sm text-black/75">{item.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common WhatsApp automation mistakes
                        </h2>
                        <div className="space-y-3">
                            {whatsappMistakes.map((item) => (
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

                    <AiAutomationRoiTool />

                    {/* FAQs */}
                    <section id="faq" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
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

                    {/* Related Reading */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                            RELATED READING
                        </div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link
                                href="/whatsapp-api-pricing-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                WhatsApp API Pricing in India (2027 Rate Card &amp; Calculator) →
                            </Link>
                            <Link
                                href="/automate-website-leads-whatsapp-google-sheets"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Automate Website Leads: Form to Sheets &amp; WhatsApp →
                            </Link>
                            <Link
                                href="/n8n-vs-make-vs-zapier-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                n8n vs Make vs Zapier in India: Cost &amp; DPDP Guide →
                            </Link>
                            <Link
                                href="/website-and-ai-automation-checklist-2027"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website &amp; AI Automation Checklist for 2027 →
                            </Link>
                            <Link
                                href="/dpdp-act-compliance-small-business-website"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                DPDP Act Compliance for Websites &amp; Chatbots →
                            </Link>
                            <Link
                                href="/ai-automation-cost-in-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                AI Automation Cost in India (2027 Price Guide) →
                            </Link>
                            <Link
                                href="/best-ai-model-for-business-automation"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Best AI Model for Business Automation (2027 Cost Guide) →
                            </Link>
                            <Link
                                href="/website-cost-in-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website Cost in India (2027 Price Guide) →
                            </Link>
                            <Link
                                href="/services/ai-automation"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Our AI Automation Services →
                            </Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 9-Step WhatsApp AI Setup & FAQ Blueprint"
                        bonusDescription="Get our WhatsApp Business API readiness list, Meta opt-in wording guide, and FAQ document template emailed to you."
                        bonusSummaryText="WhatsApp AI Support Blueprint: 1) Audit top 15–20 customer chats 2) Verify WhatsApp Business API number 3) Ground LLM on verified FAQ sheet 4) Add opt-in consent & human handoff 5) Connect CRM/Google Sheets."
                        guideUrl="https://www.matryxtechnology.com/automate-whatsapp-customer-support-with-ai"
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
