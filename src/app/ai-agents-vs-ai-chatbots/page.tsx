import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump, type QuickJumpItem } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";

const PAGE_URL = "https://www.matryxtechnology.com/ai-agents-vs-ai-chatbots";

export const metadata: Metadata = {
    title: "AI Agents vs AI Chatbots: What Businesses Should Pick",
    description:
        "Clear breakdown of AI agents vs AI chatbots: real capability gaps, failure risks, India & global costs, and how to pick the simpler tool that works.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "AI Agents vs AI Chatbots: Which One Actually Fits Your Work?",
        description:
            "Honest comparison of AI agents vs AI chatbots — what each can and cannot safely do, testing effort, monthly API spend, and practical business examples.",
        url: PAGE_URL,
        type: "article",
        images: [
            {
                url: "/og-ai-agents-vs-chatbots.jpg",
                width: 1200,
                height: 630,
                alt: "Side-by-side comparison of AI chatbots and AI agents for businesses",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Agents vs AI Chatbots: What Businesses Should Pick",
        description:
            "Stop paying agent prices for chatbot problems. Compare autonomy, failure risks, testing time, and India setup costs side by side.",
        images: ["/og-ai-agents-vs-chatbots.jpg"],
    },
};

const quickJumpItems: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#difference", label: "Core Difference" },
    { href: "#comparison", label: "Side-by-Side Table" },
    { href: "#examples", label: "Real Examples" },
    { href: "#when-not-to-use", label: "When NOT to Build" },
    { href: "#costs", label: "Costs in India" },
    { href: "#faq", label: "FAQs" },
];

const comparisonRows = [
    {
        factor: "Main job",
        chatbot: "Answer questions, collect lead details, share links",
        agent: "Plan steps, call APIs, read files, update software records",
    },
    {
        factor: "Who controls the flow?",
        chatbot: "Mostly fixed conversation paths + your FAQ/docs",
        agent: "Model chooses which tool to call next based on the input",
    },
    {
        factor: "What breaks when it's wrong?",
        chatbot: "A clunky reply (annoying, usually caught by the user)",
        agent: "Bad CRM edits, wrong quote numbers, duplicate emails or API loops",
    },
    {
        factor: "Testing effort",
        chatbot: "Low–medium (test 30–50 common questions)",
        agent: "High (test tool failures, permissions, bad PDFs & spend caps)",
    },
    {
        factor: "Setup cost (India)",
        chatbot: "₹15,000 – ₹60,000",
        agent: "₹45,000 – ₹2,50,000+",
    },
    {
        factor: "Monthly API / token bill",
        chatbot: "₹500 – ₹3,500 / mo (often single LLM call per turn)",
        agent: "₹2,500 – ₹15,000+ / mo (multiple tool-calling turns per job)",
    },
];

const scenarios = [
    {
        business: "Dental or Skin Clinic",
        pick: "AI Chatbot (plus booking link)",
        why: "Patients ask timings, consultation fees, location, and available slots. A simple WhatsApp bot grounded in your clinic sheet handles 80% of messages and hands reschedules to your receptionist. An autonomous agent adds cost without helping patients faster.",
    },
    {
        business: "Manufacturing Supplier",
        pick: "Workflow / Light Agent",
        why: "Enquiries arrive from IndiaMART, email, and WhatsApp with varied quantities and specs. You need OCR/text parsing, CRM deduplication, HSN/GST lookup, and a drafted PDF quote waiting for manager approval. That is multi-step action work, not a chat widget.",
    },
    {
        business: "Accounting or CA Team",
        pick: "Document Agent + Human Review",
        why: "Reading vendor bills from Gmail, checking totals against GST, mapping Tally ledgers, and flagging blurry scans requires tool calls and validation rules — while an accountant still signs off before final ledger import.",
    },
    {
        business: "Local Gym or Coaching Centre",
        pick: "AI Chatbot / Fixed Menus",
        why: "Most prospects only want batch timings, fees, trial class registration, and directions. Fixed WhatsApp quick-reply buttons plus a short FAQ fallback often cost zero tokens and rarely make mistakes.",
    },
];

const redFlags = [
    {
        mistake: "Calling a normal ChatGPT wrapper an 'AI agent'",
        example: "Plenty of quotes add ₹80,000 just for saying 'autonomous agent' when the build is actually a single prompt connected to a website chat bubble.",
    },
    {
        mistake: "Letting an agent touch money, refunds, or live invoices unattended",
        example: "Even good models occasionally misread a discount or decimal. Keep writes into Tally, payment gateways, or customer-facing quotes behind a human approval step.",
    },
    {
        mistake: "Forgetting max-step limits and spend caps",
        example: "A looping agent retrying a broken webhook overnight can eat an entire month's API balance in hours. Hard step caps and alert emails stop runaway bills.",
    },
];

const faqs = [
    {
        q: "Is an AI agent always better than an AI chatbot?",
        a: "No. If your task only needs Q&A, lead collection, or sharing a booking link, a chatbot is faster to build, cheaper to run, and much easier to keep accurate. Move up to an agent only when software has to inspect multiple sources and perform real actions across apps.",
    },
    {
        q: "Can a chatbot later be upgraded to trigger actions like an agent?",
        a: "Yes — in fact, that's usually the safest rollout. Start by collecting clean structured fields (name, city, service, budget), save them to Google Sheets or CRM via deterministic webhooks, and only add autonomous tool-calling once you see real bottlenecks.",
    },
    {
        q: "Why do AI agents cost more per month on OpenAI or Claude APIs?",
        a: "A chatbot typically makes one model call per user message. An agent often loops through 3 to 8 calls per task (plan step → read tool output → retry or format → check result), multiplying input and output tokens quickly.",
    },
    {
        q: "What should a small business ask before paying for an AI agent?",
        a: "Ask three concrete questions: Which exact API actions will it execute? What stops it if it gets confused or a third-party app times out? And which steps still require a human click to approve?",
    },
    {
        q: "Are n8n workflows considered AI agents?",
        a: "Most reliable n8n setups are hybrid workflows: deterministic branches handle routing, math, and permissions, while one or two LLM nodes read messy messages or draft replies. That gives you most of the value of an agent with far fewer surprises.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "AI Agents vs AI Chatbots: What Businesses Should Actually Pick",
            description:
                "Clear breakdown of AI agents vs AI chatbots: real capability gaps, failure risks, India & global costs, and how to pick the simpler tool that works.",
            image: "https://www.matryxtechnology.com/og-ai-agents-vs-chatbots.jpg",
            author: { "@type": "Person", name: "Nashit Ansari", url: "https://www.matryxtechnology.com/about" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2027-01-01",
            dateModified: "2027-01-01",
            mainEntityOfPage: PAGE_URL,
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "AI Agents vs AI Chatbots", item: PAGE_URL },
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

export default function AiAgentsVsChatbotsPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%27m%20deciding%20between%20a%20simple%20chatbot%20and%20an%20AI%20agent%20for%20our%20business.%20Can%20we%20look%20at%20what%20fits%20best%3F";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / ai-agents-vs-ai-chatbots
                </span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        AI ARCHITECTURE // 2027 COMPARISON
                    </div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        AI Agents vs AI Chatbots: What Businesses Should Actually Pick
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>Published Jan 1, 2027</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read</span></span>
                    </div>

                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/10 bg-[#0A0A0A]">
                        <Image
                            src="/hero-ai-agents-vs-chatbots.svg"
                            alt="Comparison diagram of AI chatbots versus AI agents for businesses"
                            fill
                            priority
                            unoptimized
                            className="object-contain"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[840px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="The practical difference between AI agents vs AI chatbots comes down to talking versus acting. An AI chatbot answers questions, qualifies visitors, and shares booking or pricing links inside predictable boundaries. An AI agent decides which steps to take, calls external tools/APIs, parses files, and updates records across CRM, Sheets, or email. Most small businesses should start with a simple chatbot or rule-based workflow first — agents cost more to test and only pay off when multi-step actions genuinely save hours."
                        metrics={[
                            { label: "AI Chatbot (India)", value: "₹15k – ₹60k" },
                            { label: "AI Agent (India)", value: "₹45k – ₹2.5L+" },
                            { label: "Safer Default", value: "Simple Hybrid Flow" },
                        ]}
                    />

                    <BlogQuickJump items={quickJumpItems} />

                    <section id="difference" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Forget the hype — here is the plain difference
                        </h2>
                        <p>
                            Half the &ldquo;AI agents&rdquo; sold online right now are just renamed chatbots with a
                            heftier price tag. The easiest way to separate them is to ask what happens after a message
                            arrives.
                        </p>
                        <p>
                            If the software reads a question, checks your FAQ document, replies nicely, and maybe emails
                            you the user&apos;s phone number, that is a <strong>chatbot</strong>. If it reads an
                            incoming purchase order PDF, checks SKU pricing in your sheet, creates or updates a deal in
                            Zoho CRM, flags a missing GSTIN, and drafts a formatted quote waiting for your approval, that
                            is <strong>agent-style workflow automation</strong>.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            If you haven&apos;t picked your first automation project yet, start with our full{" "}
                            <Link href="/ai-automation-for-small-business" className="text-[#ff6b00] underline font-semibold">
                                AI automation guide for small businesses
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="comparison" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            AI agents vs AI chatbots side by side
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Factor</th>
                                        <th className="p-4">AI Chatbot</th>
                                        <th className="p-4">AI Agent</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {comparisonRows.map((row) => (
                                        <tr key={row.factor} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black">{row.factor}</td>
                                            <td className="p-4 text-black/75">{row.chatbot}</td>
                                            <td className="p-4 text-black/75">{row.agent}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-black/65">
                            Official usage docs worth checking before estimating monthly bills:{" "}
                            <a href="https://openai.com/api/pricing/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                OpenAI API Pricing
                            </a>
                            ,{" "}
                            <a href="https://www.anthropic.com/pricing" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Anthropic Pricing
                            </a>
                            , and{" "}
                            <a href="https://docs.n8n.io/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                n8n Documentation
                            </a>
                            . Also see our{" "}
                            <Link href="/best-ai-model-for-business-automation" className="text-[#ff6b00] underline font-semibold">
                                INR token-routing breakdown
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="examples" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Four real businesses — what I&apos;d actually build for each
                        </h2>
                        <div className="space-y-4">
                            {scenarios.map((item) => (
                                <div key={item.business} className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 sm:p-6 space-y-1.5">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.business}</h3>
                                        <span className="font-mono text-[11px] font-bold uppercase text-[#ff6b00] bg-[#ff6b00]/10 px-2.5 py-1 rounded">
                                            {item.pick}
                                        </span>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.why}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            See live examples of those action pipelines on our{" "}
                            <Link href="/indiamart-lead-automation" className="text-[#ff6b00] underline font-semibold">
                                IndiaMART lead automation
                            </Link>{" "}
                            and{" "}
                            <Link href="/ai-document-processing-services" className="text-[#ff6b00] underline font-semibold">
                                PDF document processing
                            </Link>{" "}
                            pages, or our{" "}
                            <Link href="/automate-whatsapp-customer-support-with-ai" className="text-[#ff6b00] underline font-semibold">
                                WhatsApp AI support guide
                            </Link>{" "}
                            if you mainly want faster replies.
                        </p>
                    </section>

                    <section id="when-not-to-use" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Three times an AI agent is a bad idea
                        </h2>
                        <div className="space-y-3">
                            {redFlags.map((item) => (
                                <div key={item.mistake} className="rounded-xl border border-black/10 bg-white p-5 space-y-1.5">
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="costs" className="scroll-mt-24 rounded-xl border border-black/15 bg-neutral-50/80 p-6 space-y-3">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                            How we price them transparently
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            In most Indian projects, a <strong>hybrid workflow</strong> beats both extremes: deterministic{" "}
                            <Link href="/n8n-vs-make-vs-zapier-india" className="text-[#ff6b00] underline font-semibold">
                                n8n or Make steps
                            </Link>{" "}
                            move the data reliably, and an LLM only handles the messy human text inside one node. Explore
                            exact ranges in our{" "}
                            <Link href="/ai-automation-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                AI Automation Cost in India guide
                            </Link>{" "}
                            or view our{" "}
                            <Link href="/services/ai-automation" className="text-[#ff6b00] underline font-semibold">
                                AI Automation Services
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="faq" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently asked questions
                        </h2>
                        {faqs.map((faq) => (
                            <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Chatbot vs Agent Decision Sheet"
                        bonusDescription="Quick 6-question checklist to decide whether your workflow needs fixed menus, a doc-grounded chatbot, or a guarded AI agent."
                        bonusSummaryText="Chatbot vs Agent Rule: Pick fixed menus for predictable choices, an FAQ chatbot for Q&A and lead intake, and a guarded hybrid workflow/agent only when software must read messy files and call APIs across multiple apps (with human approval on money/quotes)."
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
