import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Development Quote Checklist: What to Compare",
    description:
        "Compare website quotes by scope, pages, design, content, integrations, testing, ownership, payment milestones and post-launch support.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-development-quote-checklist",
    },
    openGraph: {
        title: "Website Development Quote Checklist: What to Compare",
        description:
            "Compare website quotes by scope, pages, design, content, integrations, testing, ownership, payment milestones and post-launch support.",
        url: "https://www.matryxtechnology.com/website-development-quote-checklist",
        type: "article",
        images: [
            {
                url: "/website-quote-checklist.jpg",
                alt: "Website development quote checklist with scope and support items.",
            },
        ],
    },
};

const quoteChecklistSections = [
    {
        section: "1. Business Goal & Exact Page List",
        mustInclude: "Named pages (Home, About, individual Service pages, Contact, Policy) plus whether blog/CMS templates are included.",
        redFlag: '"5 to 10 pages" with no list of unique layouts vs. repeated sections.',
    },
    {
        section: "2. Design Approach & Revision Rounds",
        mustInclude: "Custom UI design vs. pre-built theme, responsive mobile/tablet views, and how many feedback revision rounds are included.",
        redFlag: '"Unlimited revisions" without milestone sign-off rules or clear UI scope.',
    },
    {
        section: "3. Copywriting, Photos & Assets Responsibility",
        mustInclude: "Explicit statement on who provides text copy, team photos, logos, and paid stock/font licences.",
        redFlag: "Silence on content writing — often the #1 cause of launch delays and surprise extras.",
    },
    {
        section: "4. Features & Third-Party Integrations",
        mustInclude: "Contact forms, email SMTP/Google Sheets routing, WhatsApp buttons, booking calendars, Razorpay/Stripe, or login portals listed individually.",
        redFlag: 'Vague lines like "full automation" or "all integrations included."',
    },
    {
        section: "5. Technical QA, Speed & Basic Launch Setup",
        mustInclude: "Real mobile/desktop testing, form error states, XML sitemap, robots.txt, Search Console setup, and HTTPS check.",
        redFlag: 'Promising "#1 Google ranking" inside a basic build quote.',
    },
    {
        section: "6. Ownership, Payment Milestones & Exclusions",
        mustInclude: "Who owns domain/hosting/source code upon completion, split milestone dates, out-of-scope change request billing, and post-launch bug-fix window.",
        redFlag: "100% upfront payment or no written confirmation of source repository/domain access.",
    },
];

const faqs = [
    {
        q: "Why are two website development quotes for the same business so different?",
        a: "Headline prices rarely reflect the same scope. One quote may adapt an off-the-shelf template with placeholder text, while another includes custom UI, individual service pages, CRM form routing, mobile QA, and clean source-code ownership.",
    },
    {
        q: "Should domain and hosting costs be inside the development quote?",
        a: "It is safer to pay your domain registrar and host directly under your company's account so you keep full legal and billing control, with any setup assistance listed separately in the proposal.",
    },
    {
        q: "What payment milestone split is standard for website projects?",
        a: "Milestone splits protect both client and builder — for example 40% to start, 30%–40% at staging design/functional preview, and the remaining balance on verified launch and handover.",
    },
    {
        q: "What counts as an out-of-scope change request?",
        a: "Any new page, payment integration, portal feature, or complete layout direction added after signing off on the agreed scope should be estimated separately before coding begins.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "What Should a Website Development Quote Include?",
            description:
                "Compare website quotes by scope, pages, design, content, integrations, testing, ownership, payment milestones and post-launch support.",
            image: "https://www.matryxtechnology.com/website-quote-checklist.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-development-quote-checklist",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Development Quote Checklist", item: "https://www.matryxtechnology.com/website-development-quote-checklist" },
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

export default function WebsiteQuoteChecklistPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Quote%20Checklist%20and%20want%20an%20itemized%20proposal%20for%20our%20website.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-development-quote-checklist</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">PROPOSAL REVIEW // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        What Should a Website Development Quote Include?
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Scope &amp; comparison guide</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/website-quote-checklist.jpg"
                            alt="Website development quote checklist with scope and support items."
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
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            Comparing two website quotes purely by the final price at the bottom of the PDF is the fastest way to buy the wrong build. Without a clear <strong>website development quote checklist</strong>, a lower quote can turn expensive once exclusions like copywriting, mobile fixes, form integrations, or source-code handover charges appear later.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            (This checklist focuses purely on evaluating proposal scope; for India build budget ranges, read our{" "}
                            <Link href="/website-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                website cost in India guide
                            </Link>
                            . Note that this is a practical buying guide, not formal legal or tax advice.)
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Annotated website quote breakdown checklist
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Scope Section</th>
                                        <th className="p-4 font-bold">What Must Be Written Explicitly</th>
                                        <th className="p-4 font-bold">Vague Red Flag</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {quoteChecklistSections.map((row) => (
                                        <tr key={row.section} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.section}</td>
                                            <td className="p-4 text-black/75">{row.mustInclude}</td>
                                            <td className="p-4 text-[#ff6b00] font-medium">{row.redFlag}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Pre-signature verification questions
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Are taxes (such as 18% GST where applicable) shown separately from the base build fee?",
                                "Does the timeline explicitly separate developer build time from client content/feedback turnaround?",
                                "Does the proposal confirm full business access to the domain, hosting, analytics, and Git repository at handover?",
                                "What post-launch bug-fix window (e.g., 15–30 days) is included after deployment?",
                            ].map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{q}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="space-y-6">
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
                            <Link href="/website-development-brief-template" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Brief Template →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/freelancer-vs-agency-website-development" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Solo Developer vs Agency Comparison →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Want an itemized, jargon-free website quote?</h2>
                        <p className="text-sm sm:text-base text-black/75">Share your required pages and goals — Matryx Technology sends written line-by-line scope breakdowns, clear milestones, and full ownership terms within 24 hours.</p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Request an Itemized Quote</span>
                                <ArrowUpRight size={16} />
                            </Link>
                            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-black text-black px-6 py-3.5 text-sm font-semibold hover:bg-black hover:text-white transition-colors">
                                <MessageCircle size={16} />
                                <span>Chat on WhatsApp</span>
                            </a>
                        </div>
                    </section>
                </div>
            </article>
        </main>
    );
}
