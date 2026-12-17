import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { WebsiteScopeEstimator } from "@/components/blog/tools/WebsiteScopeEstimator";

export const metadata: Metadata = {
    title: "Solo Developer vs Agency vs Studio: 5 Criteria to Pick Right",
    description:
        "Compare solo contractors, full-service agencies, and founder-led studios across 5 key factors: overhead, communication, continuity, code quality & ownership.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/freelancer-vs-agency-website-development",
    },
    openGraph: {
        title: "Solo Developer vs Agency for Website Development: How to Choose",
        description:
            "Compare hiring an independent solo developer vs a website development agency by complexity, communication, specialist coverage, continuity, ownership and support.",
        url: "https://www.matryxtechnology.com/freelancer-vs-agency-website-development",
        type: "article",
        images: [
            {
                url: "/solo-vs-agency-website.jpg",
                alt: "Comparison of independent developer and agency options for website projects.",
            },
        ],
    },
};

const decisionMatrix = [
    {
        criteria: "Budget & Overhead",
        solo: "Leaner budgets go straight into design and code without multi-layer office overhead.",
        agency: "Higher fees cover account managers, QA staff, brand strategists, and larger teams.",
        studio: "Predictable boutique budgets without agency bloat, focused cleanly on shipped software.",
    },
    {
        criteria: "Communication Path",
        solo: "Direct conversation with the builder writing the code — fast feedback loops.",
        agency: "Usually routed through project managers or account coordinators.",
        studio: "Direct founder and lead engineer communication from discovery through launch.",
    },
    {
        criteria: "Specialist Coverage",
        solo: "Best when UI, code, and deployment fit one well-scoped stack.",
        agency: "Strong for simultaneous brand film, copywriting, paid ads, and enterprise systems.",
        studio: "Focused coverage across Next.js/React, mobile apps, SEO/GEO setup, and AI workflows.",
    },
    {
        criteria: "Continuity & Documentation",
        solo: "Risky if the contractor vanishes and holds domain/hosting logins privately.",
        agency: "Structured multi-person staffing reduces single-person dependency.",
        studio: "Clean Git repository, written deployment notes, and 100% client account ownership.",
    },
    {
        criteria: "Post-Launch Support",
        solo: "Can fluctuate if they get booked into a full-time role or large project.",
        agency: "Formal monthly care retainers, though small edits often wait in ticket queues.",
        studio: "Responsive ad-hoc updates or clear maintenance scopes without lock-in.",
    },
];

const interviewQuestions = [
    "Who actually writes the code and builds the pages — the person I am speaking with today, or an outsourced junior team?",
    "Will my company directly own the domain registrar, hosting dashboard, and Git repository from day one?",
    "Can you walk me through 2–3 live websites you built recently and explain how inquiries or forms were tested?",
    "What happens if I need small copy changes or urgent troubleshooting 6 months after launch?",
];

const faqs = [
    {
        q: "When is an independent solo developer the better fit?",
        a: "For tightly defined landing pages, straightforward service websites, or budget-conscious launches where working directly with one builder speeds up decisions — provided ownership of all accounts stays in your business name.",
    },
    {
        q: "When should a business hire a full-service web agency?",
        a: "When you have a complex multi-department rollout requiring dedicated UX researchers, enterprise DevOps, multi-language copywriters, and strict multi-person SLA continuity simultaneously.",
    },
    {
        q: "What is an independent software studio model?",
        a: "A founder-led development studio (like Matryx Technology) bridges the gap: you communicate directly with the lead engineer building your site while still receiving documented code, structured QA, and reliable ownership transfer.",
    },
    {
        q: "How do I protect my business regardless of who builds the site?",
        a: "Use a written scope quote before starting, keep domain and hosting billing under your company email, and verify every item on a handover checklist before closing the final milestone payment.",
    },
    {
        q: "Why do agency quotes cost more than a direct founder-led studio?",
        a: "Full-service agencies include dedicated account coordinators, sales staff, office overhead, and multi-tier management in project rates, whereas a direct studio channels budget straight into engineering and UI execution.",
    },
];

const hiringSteps = [
    "Clarify your internal requirement first using a 1-page website brief before asking for proposals.",
    "Ask directly who writes the production code vs. whether work is subcontracted.",
    "Inspect 2–3 live recent builds for mobile layout speed, HTTPS, and working contact forms.",
    "Require all domain, hosting, analytics, and GitHub accounts to stay registered under your company email.",
    "Agree on milestone payment gates and post-launch bug-fix/support response expectations upfront.",
];

const hiringMistakes = [
    {
        mistake: "Hiring the lowest-priced solo contractor with zero handover documentation",
        example: "When the builder stopped responding after taking a full-time job, the business had no Git repo or registrar recovery path.",
    },
    {
        mistake: "Paying enterprise agency retainers for a 6-page business site",
        example: "Minor copy updates waited 5 business days passing through account managers instead of getting shipped directly.",
    },
    {
        mistake: "Evaluating mockups only instead of live mobile-tested websites",
        example: "Pretty Figma slides looked strong, but the live site shipped with broken mobile navigation and unindexed pages.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Solo Developer vs Agency vs Boutique Studio: 5 Criteria to Choose Right",
            description:
                "Compare solo contractors, full-service agencies, and founder-led studios across 5 key factors: overhead, communication, continuity, code quality & ownership.",
            image: "https://www.matryxtechnology.com/solo-vs-agency-website.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/freelancer-vs-agency-website-development",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Developer vs Agency Comparison", item: "https://www.matryxtechnology.com/freelancer-vs-agency-website-development" },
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

export default function ProviderFitComparisonPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20website%20provider%20comparison%20guide%20and%20want%20to%20discuss%20our%20project%20with%20Matryx%20Technology.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / provider-selection</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">PROVIDER FIT // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Solo Developer vs Agency vs Studio: 5 Criteria to Choose Your Website Partner
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Decision matrix</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                        <Image
                            src="/solo-vs-agency-website.jpg"
                            alt="Comparison of independent developer and agency options for website projects."
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 920px) 100vw, 920px"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Pick a solo contractor only for small, well-contained edits when you keep 100% domain/repo ownership. Pick a full-service agency for large cross-functional ad, PR, and enterprise rollouts. Pick an independent founder-led studio (like Matryx Technology) when you want direct communication with the lead engineer building your Next.js site, SaaS MVP, or automation — without agency layers or silent contractor lock-in."
                        metrics={[
                            { label: "Comparison Criteria", value: "5 Core Dimensions" },
                            { label: "Fastest Feedback", value: "Direct Engineer Access" },
                            { label: "Safety Baseline", value: "Own Domain & Git Repo" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why businesses feel stuck between cheap contractors and bloated agencies
                        </h2>
                        <p>
                            Almost every business owner commissioning a site hits the same question: is it better to risk an informal solo contractor who might disappear mid-project, pay 3x overhead to an agency where an account manager relays messages to unknown juniors, or work with a direct founder-led boutique studio?
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Side-by-side decision matrix (5 vendor criteria)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Criteria</th>
                                        <th className="p-4 font-bold">Solo Contractor</th>
                                        <th className="p-4 font-bold">Full-Service Agency</th>
                                        <th className="p-4 font-bold">Boutique Studio (e.g., Matryx)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {decisionMatrix.map((row) => (
                                        <tr key={row.criteria} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.criteria}</td>
                                            <td className="p-4 text-black/75">{row.solo}</td>
                                            <td className="p-4 text-black/75">{row.agency}</td>
                                            <td className="p-4 text-black font-medium bg-[#ff6b00]/5">{row.studio}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-black/60">
                            Source: Vendor comparison framework per Matryx Technology client onboarding &amp; rescue-migration audits across Mumbai &amp; global SMB builds.
                        </p>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 steps to vet and hire your development partner safely
                        </h2>
                        <ol className="space-y-3">
                            {hiringSteps.map((step, i) => (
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
                            3 common hiring mistakes
                        </h2>
                        <div className="space-y-3">
                            {hiringMistakes.map((item) => (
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

                    <WebsiteScopeEstimator />

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Questions to ask either provider before hiring
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {interviewQuestions.map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{q}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="faq" className="scroll-mt-24 space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Frequently asked questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                    <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-development-quote-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Quote Checklist →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover &amp; Ownership Checklist →</Link>
                            <Link href="/about" className="text-black hover:text-[#ff6b00] underline underline-offset-4">About Matryx Technology &amp; Past Work →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Development Services →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 4-Question Vendor Vetting Script"
                        bonusDescription="Get our email scorecard of the 4 technical questions to ask before paying any agency or solo contractor."
                        bonusSummaryText="Vendor Vetting Questions: 1) Who writes the actual production code? 2) Do we retain day-one domain, host, and Git ownership? 3) Share 2–3 live recent builds to test on mobile. 4) How are urgent post-launch fixes handled?"
                        guideUrl="https://www.matryxtechnology.com/freelancer-vs-agency-website-development"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="general" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
