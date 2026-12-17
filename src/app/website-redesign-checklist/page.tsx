import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Redesign Checklist: Plan Before You Rebuild",
    description:
        "Plan a website redesign around business goals, content, analytics, URLs, forms, accessibility, testing and launch responsibilities.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-redesign-checklist",
    },
    openGraph: {
        title: "Website Redesign Checklist: Plan Before You Rebuild",
        description:
            "Plan a website redesign around business goals, content, analytics, URLs, forms, accessibility, testing and launch responsibilities.",
        url: "https://www.matryxtechnology.com/website-redesign-checklist",
        type: "article",
        images: [
            {
                url: "/website-redesign-hero.jpg",
                alt: "Website redesign checklist including content, URLs and testing.",
            },
        ],
    },
};

const redesignSteps = [
    {
        num: "01",
        title: "Decide what the redesign must fix",
        detail: "Start with measurable pain points — slow mobile loading, outdated brand copy, unclear service navigation, or broken enquiry paths — rather than rebuilding just for fresh colors.",
    },
    {
        num: "02",
        title: "Audit existing traffic, analytics, and conversion pages",
        detail: "Export your current pages and check Search Console queries and impressions before touching any layout so high-performing pages aren't accidentally removed.",
    },
    {
        num: "03",
        title: "Preserve useful URLs and working content",
        detail: "Where an existing URL already answers customer questions or draws organic clicks, keeping the exact URL slug avoids unnecessary search disruptions.",
    },
    {
        num: "04",
        title: "Build an old-URL to new-URL redirect map",
        detail: "If navigation paths change, create a 1-to-1 spreadsheet mapping each legacy URL to its closest equivalent destination with proper 301 redirects.",
    },
    {
        num: "05",
        title: "Verify forms, accessibility, analytics, and rollback",
        detail: "Test every contact form, WhatsApp link, keyboard navigation flow, and tracking script on staging before cutting over DNS, and keep a tested backup ready.",
    },
    {
        num: "06",
        title: "Resubmit sitemap and monitor Search Console after launch",
        detail: "Submit your updated XML sitemap, run URL Inspection on priority service pages, and check 404/indexing reports over the following weeks.",
    },
];

const faqs = [
    {
        q: "Does redesigning a website hurt Google rankings?",
        a: "Keeping important URLs unchanged — or implementing clean 1-to-1 301 redirects, updating internal links, and monitoring Search Console — helps preserve search continuity during a redesign.",
    },
    {
        q: "What is the difference between a website redesign and a website handover?",
        a: "A redesign focuses on improving visual UX, content clarity, code architecture, and SEO continuity before relaunch, whereas a website handover covers transferring ownership of domain, hosting, repository, and accounts.",
    },
    {
        q: "Should we rebuild on a new platform or patch our old site?",
        a: "Patching works when your layout and codebase are healthy; a clean rebuild makes sense if legacy plugins break updates, mobile usability fails, or editing simple offers requires fragile workarounds.",
    },
    {
        q: "What backup checks should happen before switching DNS?",
        a: "Take a full file and database snapshot of the old live site, test every form on the new staging domain, and verify MX/email DNS records won't be overwritten during cutover.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Redesign Checklist for a Business Website",
            description:
                "Plan a website redesign around business goals, content, analytics, URLs, forms, accessibility, testing and launch responsibilities.",
            image: "https://www.matryxtechnology.com/website-redesign-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-redesign-checklist",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Redesign Checklist", item: "https://www.matryxtechnology.com/website-redesign-checklist" },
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

export default function WebsiteRedesignChecklistPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Redesign%20Checklist%20and%20want%20to%20plan%20a%20safe%20rebuild%20without%20losing%20SEO.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-redesign-checklist</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">REBUILD &amp; SEO CONTINUITY // GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Redesign Checklist for a Business Website
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Redesign &amp; URL safety</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/website-redesign-hero.jpg"
                            alt="Website redesign checklist including content, URLs and testing."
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
                            Rebuilding an outdated business site should improve speed, lead clarity, and mobile conversion — not accidentally wipe out existing search traffic or break live contact forms. Following a disciplined <strong>website redesign checklist</strong> keeps your redesign tied to measurable business goals from day one.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before starting, review whether you are switching from{" "}
                            <Link href="/wordpress-vs-custom-website-india" className="text-[#ff6b00] underline font-semibold">
                                WordPress to a custom stack
                            </Link>
                            , check what a realistic{" "}
                            <Link href="/business-website-development-timeline" className="text-[#ff6b00] underline font-semibold">
                                website timeline
                            </Link>{" "}
                            looks like, and confirm account access via our{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                website handover checklist
                            </Link>{" "}
                            (handover covers account transfer, while redesign covers planning and SEO continuity).
                        </p>
                    </section>

                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Six steps to plan before launching a redesign
                        </h2>
                        <div className="space-y-4">
                            {redesignSteps.map((step) => (
                                <div key={step.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{step.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{step.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{step.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Map old URLs to new URLs cleanly
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Google&apos;s official{" "}
                            <a
                                href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                site move guidance with URL changes
                            </a>{" "}
                            recommends preparing a clear URL inventory, setting redirects for every changed path, updating internal links and your XML sitemap, and verifying pages via Google&apos;s{" "}
                            <a
                                href="https://support.google.com/webmasters/answer/9012289?hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                Search Console URL Inspection tool
                            </a>
                            .
                        </p>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-redesign-urls.svg"
                                alt="Old URL to new URL 301 redirect mapping diagram for website redesigns"
                                width={1200}
                                height={500}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Pre-cutover launch &amp; testing checklist
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Full backup of old site files, database, and DNS records exported before launch.",
                                "All forms tested end-to-end on real phones (see our mobile responsive checklist).",
                                "Analytics, conversion tracking, and DPDP consent notices verified on staging.",
                                "301 redirects tested on every legacy high-impression URL.",
                                "Updated sitemap.xml uploaded and submitted in Search Console.",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs sm:text-sm text-black/70 pt-2">
                            Don&apos;t forget post-launch testing on real phones via our{" "}
                            <Link href="/responsive-website-mobile-checklist" className="text-[#ff6b00] underline font-semibold">
                                mobile usability checklist
                            </Link>{" "}
                            and ongoing upkeep budgeting in our{" "}
                            <Link href="/website-maintenance-cost-india" className="text-[#ff6b00] underline font-semibold">
                                website maintenance guide
                            </Link>
                            .
                        </p>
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; SOURCES</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/google-search-console-new-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Search Console Setup After Launch →</Link>
                            <Link href="/website-speed-core-web-vitals-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Speed &amp; Core Web Vitals Checklist →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/responsive-website-mobile-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Mobile Website Checklist →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Fix Low Enquiry Conversion →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                            <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Google Site Move Guide ↗</a>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Ready to modernize an outdated website safely?</h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Send your current domain link — we&apos;ll audit performance, URL structure, and conversion gaps and scope a clean redesign via our{" "}
                            <Link href="/services/websites" className="text-[#ff6b00] underline font-semibold">
                                website building service
                            </Link>
                            .
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Plan Your Redesign</span>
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
