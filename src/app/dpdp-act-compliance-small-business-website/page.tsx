import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User, ShieldAlert, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LaunchQaChecklistTool } from "@/components/blog/tools/LaunchQaChecklistTool";

export const metadata: Metadata = {
    title: "DPDP Act Website & Chatbot Compliance: 7 Duties Before 2027",
    description:
        "Follow our 7-duty technical DPDP Act checklist for Indian websites, forms, WhatsApp & AI chatbots ahead of the 13 May 2027 deadline.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/dpdp-act-compliance-small-business-website",
    },
    openGraph: {
        title: "DPDP Act Compliance for Websites and Chatbots (2027)",
        description:
            "Does the DPDP Act apply to your website? Plain-language checklist for forms, consent, chatbots and WhatsApp before the 13 May 2027 deadline.",
        url: "https://www.matryxtechnology.com/dpdp-act-compliance-small-business-website",
        type: "article",
        images: [{ url: "/custom.jpg", alt: "DPDP compliant contact form with consent checkbox" }],
    },
};

const shortVersionPoints = [
    "The Digital Personal Data Protection (DPDP) Act, 2023 and the DPDP Rules, 2025 regulate how businesses collect and use personal data of people in India.",
    "The Rules were notified on 13 November 2025. Most business duties apply after an 18-month phase-in, around 13 May 2027.",
    "A website falls under the law as soon as it collects personal data, even through a basic contact form.",
    "Sources reviewed during research reported no blanket exemption for small businesses. Check the official text and ask a lawyer about your case.",
    "Most websites don't need a full rebuild. They need focused technical fixes: notices, consent checkboxes, retention settings, a rights-request route, and a breach plan.",
];

const keyDates = [
    {
        date: "13 Nov 2025",
        event: "DPDP Rules notified",
        meaning: "Start of the 18-month phase-in",
    },
    {
        date: "13 Nov 2026",
        event: "Consent Manager rules begin",
        meaning: "Optional platforms that help people manage consent. Not your main deadline",
    },
    {
        date: "13 May 2027",
        event: "Main duties apply: notice, consent, security, breach reporting, rights, children's data",
        meaning: "Your real compliance deadline",
        highlight: true,
    },
];

const plainDuties = [
    {
        num: "1",
        title: "Tell people clearly what you collect and why.",
        detail: "Before or when you ask for data, show a notice that makes sense on its own, listing the data collected, the purpose, how to withdraw consent, how to use their rights, and how to complain.",
    },
    {
        num: "2",
        title: "Get real consent.",
        detail: "Consent must be free, specific, informed and unambiguous, given by a clear affirmative action, and limited to data needed for the stated purpose.",
    },
    {
        num: "3",
        title: "Make withdrawal easy.",
        detail: "Taking consent back should be about as easy as giving it.",
    },
    {
        num: "4",
        title: "Protect the data.",
        detail: "Use reasonable security safeguards: encryption, access control, backups and activity logs. Keep relevant logs for at least a year.",
    },
    {
        num: "5",
        title: "Report breaches.",
        detail: "If personal data is breached, affected people must be told, and the Data Protection Board must be informed, with a detailed report due within 72 hours of becoming aware.",
    },
    {
        num: "6",
        title: "Let people use their rights.",
        detail: "Publish how a person can ask to access, correct or erase their data, and publish a contact person for questions. Respond within the period the Rules allow.",
    },
    {
        num: "7",
        title: "Be careful with children's data.",
        detail: "Data of under-18s generally needs verifiable parental consent.",
    },
];

const consentSnippet = `const [agreed, setAgreed] = useState(false);

<label>
  <input
    type="checkbox"
    checked={agreed}
    onChange={(e) => setAgreed(e.target.checked)}
  />
  I agree that Matryx Technology may use my name, phone number and
  email to contact me about my enquiry. I can withdraw consent at any
  time. <a href="/your-data">Learn how</a>
</label>

<button type="submit" disabled={!agreed}>Send enquiry</button>`;

const aiChatbotChecks = [
    {
        label: "What does the chatbot collect?",
        detail: "Names, phone numbers, questions, sometimes health or financial details. Collect only what the task needs.",
    },
    {
        label: "Does the customer get a notice?",
        detail: "Show a short notice at the start of the chat, with a link to your full privacy policy and how to withdraw consent.",
    },
    {
        label: "Is there consent for follow-up messages?",
        detail: 'Get clear opt-in before sending marketing or reminder messages, and make opting out easy (for example, "Reply STOP").',
    },
    {
        label: "Where do the messages go?",
        detail: "Chat text may be sent to an AI provider, a WhatsApp API provider and your automation platform. Each is a Data Processor. Read their data terms and keep proper agreements in place.",
    },
    {
        label: "Is customer data used to train AI models?",
        detail: "Check your provider's API data policy and workspace settings. Never assume training is off by default.",
    },
    {
        label: "How long are chat logs kept?",
        detail: "Set a clear retention period, and make sure you can delete a person's chat history on request.",
    },
    {
        label: "Can a human take over?",
        detail: "Always offer a clear path to reach a person for sensitive issues.",
    },
    {
        label: "Are you putting sensitive details into prompts?",
        detail: "Avoid sending health, payment or ID details to an LLM prompt unless strictly necessary and properly protected.",
    },
];

const otherToolsTable = [
    {
        tool: "Contact form plugin or builder",
        data: "Name, phone, email, message",
        check: "Where entries are stored, who can see them, how long they stay",
    },
    {
        tool: "CRM or spreadsheet",
        data: "Lead history, notes",
        check: "Access roles, exports, deletion process",
    },
    {
        tool: "Email and WhatsApp tools",
        data: "Email, phone, consent status",
        check: "Separate marketing consent, working opt-out",
    },
    {
        tool: "Analytics and ad tags",
        data: "Device and behaviour data",
        check: "What fires on your site and what your notice says",
    },
    {
        tool: "Hosting and backups",
        data: "Everything on the server",
        check: "Encryption, access logs, contract terms",
    },
    {
        tool: "AI chatbot provider",
        data: "Chat messages",
        check: "Data terms, retention, model training policy",
    },
];

const myths = [
    {
        myth: '"We\'re too small for this."',
        reality: "Sources reviewed during research reported no blanket small-business exemption. Check the official text for your situation.",
    },
    {
        myth: '"A privacy policy page is enough."',
        reality: "The notice needs to be clear right at the point where you collect data, not hidden in a footer link.",
    },
    {
        myth: '"Every website needs a Data Protection Officer."',
        reality: "That role is tied to Significant Data Fiduciaries (larger or higher-risk businesses). Other businesses should still publish a contact person for data questions.",
    },
    {
        myth: '"The deadline will certainly be extended."',
        reality: "Don't count on an extension. Plan for 13 May 2027, and monitor MeitY for any official updates.",
    },
    {
        myth: '"A developer can make you 100% compliant."',
        reality: 'A developer can fix the technical side. Full legal compliance depends on your entire business, so be cautious of anyone promising a blanket guarantee or a "DPDP certificate."',
    },
];

const costRanges = [
    {
        work: "Basic fixes for a small site",
        range: "₹8,000 to ₹25,000",
        includes: 'Consent checkbox and notice on forms, "Your data" page, privacy policy update, access clean-up',
    },
    {
        work: "Website plus CRM and forms",
        range: "₹25,000 to ₹75,000",
        includes: "Above plus proof-of-consent logging, retention settings, vendor review, breach plan template",
    },
    {
        work: "Website plus AI chatbot & WhatsApp automation",
        range: "₹40,000 to ₹1,50,000",
        includes: "Above plus chatbot notice and opt-in flows, data-flow review, chat log retention, deletion workflow",
    },
    {
        work: "Outdated or unmanageable site",
        range: "Custom Rebuild",
        includes: "Sometimes cleaner and cheaper than patching legacy code nobody can safely edit",
    },
];

const sixWeekPlan = [
    { week: "Week 1", task: "List every form, tool and spreadsheet that holds personal data, and who can access each" },
    { week: "Week 1 to 2", task: "Take ownership of domain, hosting and admin accounts. Remove old vendor or staff access" },
    { week: "Week 2 to 3", task: "Rewrite form notices. Add unticked consent checkboxes. Remove unneeded fields" },
    { week: "Week 3 to 4", task: 'Build the "Your data" page and a working rights-request route' },
    { week: "Week 4 to 5", task: "Set retention periods, logging and encrypted backups. Review vendor data terms" },
    { week: "Week 6", task: "Write the one-page breach plan. Have a lawyer review your notice and policy" },
];

const faqs = [
    {
        q: "Does the DPDP Act apply to a small business website?",
        a: "It applies to businesses that process digital personal data of people in India, and a contact form collecting names and phone numbers counts. Sources reviewed reported no blanket exemption for small businesses. Confirm your situation with a lawyer.",
    },
    {
        q: "What is the DPDP compliance deadline for websites?",
        a: "The Rules were notified on 13 November 2025, and the main business duties are due to apply after an 18-month phase-in, around 13 May 2027. Check MeitY for any later changes.",
    },
    {
        q: "Is a privacy policy page enough?",
        a: "No, not on its own. You need a clear notice where you collect data, valid consent, a way to withdraw it and a way to exercise rights.",
    },
    {
        q: "Do I need to host my website in India?",
        a: "Generally, the law does not require every website to be hosted in India, though cross-border transfers can be restricted by government notification and specific sectors may have their own rules. Ask a lawyer if you handle sensitive or regulated data.",
    },
    {
        q: "Does the DPDP Act apply to my WhatsApp chatbot?",
        a: "If it collects or uses personal data such as names, phone numbers or messages, yes. Give a clear notice, get opt-in consent for follow-ups, protect the data, and set retention and deletion rules.",
    },
    {
        q: 'Can a developer make my website "DPDP compliant"?',
        a: "A developer can implement the technical changes (forms, consent records, security, logs, data-request pages, chatbot flows). Full legal compliance also depends on your internal policies and operations, so combine technical fixes with qualified legal advice.",
    },
    {
        q: "What if I do nothing?",
        a: "If your business is covered, failing to meet the duties after the deadline can lead to complaints and penalties. The highest penalties are tied to serious failures such as security lapses and unreported breaches. Starting early is far cheaper than fixing things in a hurry.",
    },
];

const dpdpMistakes = [
    {
        mistake: "Pre-ticking consent checkboxes or hiding \"by submitting you agree\" in 9px gray text",
        example: "Under India's DPDP Rules, consent must be free, specific, informed, and unambiguous via clear affirmative action before submission.",
    },
    {
        mistake: "Sending user chatbot transcripts to overseas LLM endpoints without disabling model training",
        example: "A clinic or CA website pasting client financial/medical chats into misconfigured chatbots risks violating processor safeguards.",
    },
    {
        mistake: "Having a Privacy Policy page with zero actual deletion or rights-request mechanism",
        example: "You need an accessible contact route and retention policy so users can request access, correction, or erasure of their form/CRM records.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "DPDP Act Compliance for Websites & Chatbots: 7 Duties Before 13 May 2027",
            description:
                "Follow our 7-duty technical DPDP Act checklist for Indian websites, forms, WhatsApp & AI chatbots ahead of the 13 May 2027 deadline.",
            image: "https://www.matryxtechnology.com/custom.jpg",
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
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/dpdp-act-compliance-small-business-website",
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

export default function DpdpComplianceGuidePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20DPDP%20Act%20website%20%26%20chatbot%20guide%20and%20want%20a%20free%20technical%20readiness%20check.";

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
                    guide / dpdp-act-compliance-small-business-website
                </span>
            </div>

            {/* Article Header */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        DPDP READINESS // DECEMBER 2026
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        DPDP Act Compliance for Websites &amp; Chatbots: 7 Duties Before 13 May 2027
                    </h1>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>Last updated: December 2026</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>10 min read · Developer guide</span>
                        </span>
                    </div>

                    {/* Legal Disclaimer Notice */}
                    <div className="mb-8 rounded-xl border border-black/15 bg-neutral-50 p-4 sm:p-5 flex items-start gap-3">
                        <ShieldAlert size={18} className="text-[#ff6b00] shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-black/75 leading-relaxed">
                            <strong>Important notice:</strong> This article is general technical information, not legal advice. Verify dates and rules against the official MeitY sources listed at the bottom and consult a qualified lawyer for legal advice tailored to your business.
                        </p>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative w-full h-[260px] sm:h-[360px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                        <Image
                            src="/custom.jpg"
                            alt="DPDP compliant contact form with consent checkbox"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 920px) 100vw, 920px"
                        />
                    </div>
                </div>
            </header>

            {/* Article Body */}
            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Per the Digital Personal Data Protection (DPDP) Act 2023 and DPDP Rules notified 13 November 2025, core website duties apply around 13 May 2027 whenever a business collects Indian customer data through contact forms, WhatsApp buttons, or AI chatbots. Most small-business sites only need targeted engineering fixes: clear collection notices, unticked affirmative consent checkboxes, timestamped consent logs, Data Rights pages (/your-data), and processor retention rules."
                        metrics={[
                            { label: "Main Deadline", value: "13 May 2027" },
                            { label: "Rules Notified", value: "13 Nov 2025 (MeitY)" },
                            { label: "Core Fix", value: "Notice + Unticked Consent" },
                        ]}
                    />

                    <BlogQuickJump />

                    {/* Intro / Problem */}
                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why small business websites are asking what DPDP actually requires
                        </h2>
                        <p>
                            If your website has a contact form, a WhatsApp button, a newsletter box or an AI chatbot, you are collecting personal data. And from <strong>13 May 2027</strong>, India&apos;s new data protection rules are due to apply to most businesses that do this.
                        </p>
                        <p>
                            The question we hear most from business owners is simple: <strong>&ldquo;What exactly do I need to change on my website?&rdquo;</strong>
                        </p>
                        <p>
                            This guide answers that in plain language, from a builder&apos;s point of view. You&apos;ll learn who is affected, what the main duties are, what to change in your forms, CRM and hosting, how AI chatbots and WhatsApp automation fit in, and what to do before the deadline. We&apos;re <strong>Matryx Technology</strong>, an independent development studio building websites, SaaS products, mobile apps and AI automations for businesses in India and worldwide.
                        </p>

                        {/* CTA #1 */}
                        <div className="mt-6 rounded-2xl border-2 border-[#ff6b00]/40 bg-[#ff6b00]/5 p-5 sm:p-6 space-y-3">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase mb-1">
                                        TECHNICAL READINESS CHECK
                                    </div>
                                    <p className="text-sm sm:text-base font-medium text-black">
                                        Want to know where your website stands? Send your link for a free readiness check of your forms, notices and tools, listed in priority order.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2.5 shrink-0">
                                    <Link
                                        href="/contact?focus=Website+Building"
                                        className="inline-flex items-center gap-1.5 rounded-full bg-[#ff6b00] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold hover:bg-black transition-colors"
                                    >
                                        <span>Get a Free Readiness Check</span>
                                        <ArrowUpRight size={15} />
                                    </Link>
                                    <a
                                        href={whatsappHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white text-black px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-black transition-colors"
                                    >
                                        <MessageCircle size={15} />
                                        <span>Chat on WhatsApp</span>
                                    </a>
                                </div>
                            </div>
                            <p className="text-xs text-black/60">
                                A technical readiness check identifies implementation gaps in forms, notices, and workflows. It is not legal certification.
                            </p>
                        </div>
                    </section>

                    {/* The short version */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                            The short version
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base">
                            {shortVersionPoints.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Key dates */}
                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Key DPDP Act &amp; Rules dates (per MeitY Gazette Notification)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Date</th>
                                        <th className="p-4 font-bold">What happens</th>
                                        <th className="p-4 font-bold">What it means for you</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {keyDates.map((row) => (
                                        <tr
                                            key={row.date}
                                            className={`border-t border-black/10 ${row.highlight ? "bg-[#ff6b00]/10" : "bg-white"}`}
                                        >
                                            <td className="p-4 font-mono font-bold text-black whitespace-nowrap">
                                                {row.date}
                                            </td>
                                            <td className="p-4 font-semibold text-black">{row.event}</td>
                                            <td className="p-4 font-semibold text-[#ff6b00]">{row.meaning}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-black/65">
                            Check the Ministry of Electronics and Information Technology (MeitY) website for any later notification before finalising your timeline. Dates can change.
                        </p>
                    </section>

                    {/* Who is affected */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Who is affected?
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            In the law&apos;s language, the business that decides why and how personal data is used is the <strong>Data Fiduciary</strong>. That&apos;s usually you, the business owner. Your web studio, hosting company, CRM and chatbot provider are often <strong>Data Processors</strong> working on your behalf.
                        </p>
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                            <div className="font-bold text-black text-sm sm:text-base">
                                You are likely affected if your business does any of the following:
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-black/80">
                                {[
                                    "Have a contact or enquiry form",
                                    "Collect emails for a newsletter",
                                    "Run an online store or take bookings",
                                    "Use WhatsApp or a chatbot to talk to customers",
                                    "Store leads in a spreadsheet or CRM",
                                    "Use customer phone numbers for follow-ups",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <Check size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* What the law asks in plain words */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What the law asks, in plain words
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {plainDuties.map((duty) => (
                                <div
                                    key={duty.num}
                                    className="rounded-xl border border-black/10 bg-white p-5 space-y-2"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">
                                            0{duty.num}
                                        </span>
                                        <h3 className="text-base font-bold text-black">{duty.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{duty.detail}</p>
                                </div>
                            ))}
                        </div>
                        <div className="rounded-xl border border-black/15 bg-neutral-50 p-5 text-sm text-black/80">
                            Penalties can be heavy. The Act&apos;s schedule allows penalties of up to <strong>₹250 crore</strong> for failing to take reasonable security safeguards. That headline number is for serious failures, but it shows why basic security and consent hygiene should not be ignored.
                        </div>
                    </section>

                    {/* 7 website fixes */}
                    <section className="space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            7 website fixes that cover most small businesses
                        </h2>

                        <div className="space-y-5">
                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-2">
                                <h3 className="text-lg font-bold text-black">
                                    1. Add a short notice next to every form
                                </h3>
                                <p className="text-sm text-black/75">
                                    A privacy policy link in the footer is not enough on its own. Next to each form, show a short notice: what data you collect (name, phone, email), why (&ldquo;to call you back about your quote&rdquo;), and where to withdraw consent or complain.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-4">
                                <div className="space-y-2">
                                    <h3 className="text-lg font-bold text-black">
                                        2. Use an unticked consent checkbox
                                    </h3>
                                    <p className="text-sm text-black/75">
                                        Don&apos;t pre-tick the box. If you also want to send a newsletter, use a <strong>separate</strong> checkbox for that purpose. Here is a simple React pattern:
                                    </p>
                                </div>

                                <pre className="overflow-x-auto rounded-xl bg-neutral-950 text-neutral-100 p-4 sm:p-5 text-xs sm:text-sm font-mono leading-relaxed border border-black/15">
                                    <code>{consentSnippet}</code>
                                </pre>

                                <p className="text-sm text-black/75">
                                    When the form is submitted, also save <strong>proof of consent</strong> along with the lead: the date and time, the wording version shown, and the purpose — for example <code className="font-mono text-xs bg-neutral-100 px-1.5 py-0.5 rounded">consentGivenAt</code>, <code className="font-mono text-xs bg-neutral-100 px-1.5 py-0.5 rounded">noticeVersion</code>, and <code className="font-mono text-xs bg-neutral-100 px-1.5 py-0.5 rounded">purpose</code>.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-2">
                                <h3 className="text-lg font-bold text-black">
                                    3. Remove form fields you don&apos;t need
                                </h3>
                                <p className="text-sm text-black/75">
                                    If you can&apos;t name the purpose of a field, remove it. Asking for date of birth, address or ID numbers &ldquo;just in case&rdquo; creates unnecessary risk and extra duties.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-2">
                                <h3 className="text-lg font-bold text-black">
                                    4. Build a &ldquo;Your data&rdquo; page
                                </h3>
                                <p className="text-sm text-black/75">
                                    Create a simple page linked from the footer and from every form notice. It should explain how to ask for access, correction, erasure or withdrawal of consent, what you need to verify the person, and who to contact. Keep one working route, such as a short form or a monitored email address, and log each request with the dates received and closed.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-2">
                                <h3 className="text-lg font-bold text-black">
                                    5. Own your accounts and tighten access
                                </h3>
                                <p className="text-sm text-black/75">
                                    You should own your domain, hosting, CMS, CRM and form tool accounts. Give each person a named login, turn on two-step verification, and remove old staff and old vendors. If a former contractor still holds your hosting password, fix that first.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-2">
                                <h3 className="text-lg font-bold text-black">
                                    6. Set retention and logs
                                </h3>
                                <p className="text-sm text-black/75">
                                    Decide how long you keep form submissions, CRM leads, chat logs and backups. &ldquo;Keep everything forever&rdquo; is not a safe default. Keep the logs the Rules require (at least a year), delete data you no longer need, and make sure deletion reaches every copy: form tool, CRM, email lists and spreadsheets.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-6 space-y-2">
                                <h3 className="text-lg font-bold text-black">
                                    7. Write a one-page breach plan
                                </h3>
                                <p className="text-sm text-black/75">
                                    Write down who decides that a breach has happened, who contacts hosting and CRM vendors, who writes to affected customers, and who prepares the report for the Data Protection Board. A 72-hour window is short if nobody owns the steps.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Mid Visual Banner + AI Chatbots Section */}
                    <section className="space-y-6">
                        <div className="relative w-full h-[220px] sm:h-[280px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                            <Image
                                src="/ai-docs.jpg"
                                alt="AI chatbot data flow and DPDP"
                                fill
                                className="object-cover"
                                sizes="(max-width: 920px) 100vw, 920px"
                            />
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                AI chatbots and WhatsApp automation: the part most guides skip
                            </h2>
                            <p className="text-sm sm:text-base text-black/75">
                                If you use an AI chatbot or WhatsApp automation (see our guide to{" "}
                                <Link
                                    href="/automate-whatsapp-customer-support-with-ai"
                                    className="text-[#ff6b00] underline font-semibold"
                                >
                                    automating WhatsApp customer support with AI
                                </Link>
                                ), you add more places where personal data flows. Ask these eight questions:
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {aiChatbotChecks.map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5 text-sm"
                                    >
                                        <div className="font-bold text-black">{item.label}</div>
                                        <p className="text-black/75">{item.detail}</p>
                                    </div>
                                ))}
                            </div>

                            <p className="text-sm text-black/75">
                                Also check our guide to the{" "}
                                <Link
                                    href="/best-ai-model-for-business-automation"
                                    className="text-[#ff6b00] underline font-semibold"
                                >
                                    best AI model for business automation
                                </Link>{" "}
                                for token cost and model choices — privacy settings and monthly cost go hand in hand.
                            </p>
                        </div>
                    </section>

                    {/* CTA #2 */}
                    <section className="rounded-2xl border border-black bg-black text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="space-y-1.5">
                            <div className="font-mono text-xs text-[#ff6b00] uppercase">
                                FORMS · CHATBOTS · WHATSAPP FLOWS
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                                Want a practical DPDP technical check on your stack?
                            </h3>
                            <p className="text-sm text-white/75">
                                We inspect your contact forms, AI chatbot flows, consent logs, and tool permissions and give you a clean action list.
                            </p>
                        </div>
                        <Link
                            href="/contact?focus=Website+Building"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-5 py-3 text-sm font-semibold hover:bg-white hover:text-black transition-colors shrink-0"
                        >
                            <span>Request Readiness Check</span>
                            <ArrowUpRight size={16} />
                        </Link>
                    </section>

                    {/* Other tools that handle personal data */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Other tools that handle personal data
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Tool</th>
                                        <th className="p-4 font-bold">Personal data it may hold</th>
                                        <th className="p-4 font-bold">What to check</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {otherToolsTable.map((row) => (
                                        <tr key={row.tool} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-semibold text-black">{row.tool}</td>
                                            <td className="p-4 text-black/75">{row.data}</td>
                                            <td className="p-4 text-black/75">{row.check}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Myths to avoid */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Myths to avoid
                        </h2>
                        <div className="space-y-3">
                            {myths.map((m) => (
                                <div
                                    key={m.myth}
                                    className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 text-sm space-y-1"
                                >
                                    <div className="font-bold text-black">{m.myth}</div>
                                    <p className="text-black/75">{m.reality}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* What it costs */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What DPDP technical fixes cost in India
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Scope of work</th>
                                        <th className="p-4 font-bold">Typical range (INR)</th>
                                        <th className="p-4 font-bold">What it includes</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {costRanges.map((row) => (
                                        <tr key={row.work} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-semibold text-black">{row.work}</td>
                                            <td className="p-4 font-mono font-bold text-[#ff6b00] whitespace-nowrap">
                                                {row.range}
                                            </td>
                                            <td className="p-4 text-black/75">{row.includes}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-black/75">
                            For legal review of your notices and privacy policies, budget separately for a qualified lawyer. For broader project pricing, see our guides on{" "}
                            <Link
                                href="/website-cost-in-india"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                website cost in India
                            </Link>{" "}
                            and{" "}
                            <Link
                                href="/ai-automation-cost-in-india"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                AI automation cost in India
                            </Link>
                            .
                        </p>
                    </section>

                    {/* 6-week action plan */}
                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Your 6-week technical action plan
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Week</th>
                                        <th className="p-4 font-bold">Task</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sixWeekPlan.map((row) => (
                                        <tr key={row.week} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-mono font-bold text-[#ff6b00] whitespace-nowrap">
                                                {row.week}
                                            </td>
                                            <td className="p-4 text-black/80">{row.task}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-black/70">
                            If you start in January, you&apos;ll finish well ahead of May 2027 with plenty of buffer to fix surprises.
                        </p>
                    </section>

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common DPDP form &amp; chatbot mistakes
                        </h2>
                        <div className="space-y-3">
                            {dpdpMistakes.map((item) => (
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

                    <LaunchQaChecklistTool
                        title="Interactive DPDP Website & Chatbot Readiness Checker"
                        subtitle="Score your website forms, privacy links, and chatbot processors before 13 May 2027."
                        items={[
                            { label: "Short collection notice visible right inside forms" },
                            { label: "Unticked affirmative consent checkbox before submit" },
                            { label: "Consent timestamp & notice version logged" },
                            { label: "Published Privacy Policy + Data Rights (/your-data) route" },
                            { label: "API training disabled on LLM chatbot providers" },
                            { label: "Written deletion & 72-hour breach plan documented" },
                        ]}
                        externalTools={[
                            { name: "DPDP Rules 2025 (MeitY PDF)", href: "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf" },
                            { name: "DPDP Act 2023 (MeitY PDF)", href: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf" },
                        ]}
                    />

                    {/* FAQ */}
                    <section id="faq" className="scroll-mt-24 space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently asked questions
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

                    {/* Related Reading + Official Sources */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                            <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                                RELATED READING
                            </div>
                            <div className="flex flex-col gap-2.5 text-sm font-semibold">
                                <Link
                                    href="/n8n-vs-make-vs-zapier-india"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    n8n vs Make vs Zapier in India (DPDP &amp; Cost Guide) →
                                </Link>
                                <Link
                                    href="/website-and-ai-automation-checklist-2027"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Website and AI Automation Checklist for 2027 →
                                </Link>
                                <Link
                                    href="/automate-whatsapp-customer-support-with-ai"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    How to Automate WhatsApp Customer Support with AI →
                                </Link>
                                <Link
                                    href="/best-ai-model-for-business-automation"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Best AI Model for Business Automation →
                                </Link>
                                <Link
                                    href="/ai-automation-cost-in-india"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    AI Automation Cost in India →
                                </Link>
                                <Link
                                    href="/services/websites"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Our Website &amp; AI Services →
                                </Link>
                            </div>
                        </div>

                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                            <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                                OFFICIAL SOURCES
                            </div>
                            <div className="flex flex-col gap-2.5 text-sm font-semibold">
                                <a
                                    href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    DPDP Rules, 2025 (MeitY Gazette Notification PDF) ↗
                                </a>
                                <a
                                    href="https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Digital Personal Data Protection Act, 2023 (MeitY PDF) ↗
                                </a>
                                <a
                                    href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    PIB Explainer on the DPDP Rules, 2025 (PDF) ↗
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Conclusion + Bonus CTA + Disclaimer + Author */}
                    <BlogLeadCapture
                        bonusTitle="Get Our 6-Week DPDP Website Technical Checklist"
                        bonusDescription="Get our developer checklist covering form notice copy, unticked checkbox snippets, /your-data page structure, and chatbot processor checks."
                        bonusSummaryText="DPDP Technical Summary (Before 13 May 2027): 1) Add itemized collection notice on forms/chatbots 2) Use unticked consent checkboxes + timestamp logging 3) Publish accessible /your-data request contact 4) Verify LLM API non-training + retention settings 5) Maintain backups & 72-hr breach reporting plan."
                        guideUrl="https://www.matryxtechnology.com/dpdp-act-compliance-small-business-website"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="compliance" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
