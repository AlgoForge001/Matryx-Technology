import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LaunchQaChecklistTool } from "@/components/blog/tools/LaunchQaChecklistTool";

export const metadata: Metadata = {
    title: "Local SEO in India: 5 Website & Google Business Basics",
    description:
        "Follow 5 honest local SEO practices for Indian service businesses: consistent NAP details, Google Business Profile sync, entity schema, and zero doorway spam.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/local-seo-small-business-website-india",
    },
    openGraph: {
        title: "Local SEO for Small Businesses in India: Website Basics",
        description:
            "Align your service-area pages, contact details and Google Business Profile so local customers can understand where and how you work.",
        url: "https://www.matryxtechnology.com/local-seo-small-business-website-india",
        type: "article",
        images: [
            {
                url: "/hero-local-seo-india.svg",
                alt: "Local SEO basics linking a service business website and Google Business Profile.",
            },
        ],
    },
};

const localBasics = [
    {
        num: "01",
        title: "Keep business details 100% consistent everywhere",
        detail: "Display the exact same business name, primary phone number, email, and city address (or service region) in your website footer, Contact page, About page, and Google Business Profile.",
    },
    {
        num: "02",
        title: "Connect Google Business Profile cleanly to the right landing page",
        detail: "Link your Google Business Profile to your homepage or dedicated regional service page rather than a broken anchor, and mirror the exact services you offer inside GBP's Services list.",
    },
    {
        num: "03",
        title: "Publish location or service pages ONLY for areas you genuinely serve",
        detail: "Creating 40 doorway pages with identical copy swapping city names triggers Google spam policies and reads poorly to real local customers.",
    },
    {
        num: "04",
        title: "Show authentic proof and industry experience",
        detail: "Highlight real client verticals, team details, verified collaborations, and customer reviews mentioning your services so buyers trust your local presence.",
    },
    {
        num: "05",
        title: "Add clean Organization / LocalBusiness structured data",
        detail: "Include JSON-LD markup stating your business URL, location, contact number, service reach, and verified profiles (`sameAs`) so search engines and AI tools connect your website and Business Profile cleanly.",
    },
];

const faqs = [
    {
        q: "Does creating a Google Business Profile replace needing a business website?",
        a: "No. Google Business Profile drives strong local Map/Search discovery, while your website provides full pricing context, service depth, case studies, FAQs, and lead forms that turn local clicks into serious enquiries.",
    },
    {
        q: "Are 'doorway' city pages good for local SEO in India?",
        a: "No. Publishing repetitive city-swapped pages for cities where you have no actual presence or tailored case evidence violates Google Search spam policies and does not guarantee local rankings.",
    },
    {
        q: "What should a service business without a walk-in storefront display?",
        a: "If you serve clients remotely or visit client sites across a metro area, state your headquarters city clearly and configure verified service areas cleanly inside Google Business Profile.",
    },
    {
        q: "Does local SEO also help AI search assistants (GEO) recommend a business?",
        a: "Yes. Clear website copy paired with verified Google Business Profile listings, reviews, and structured JSON-LD schema helps both traditional Search and Generative Engine Optimization (GEO).",
    },
    {
        q: "Should a service business link its Google Business Profile to the homepage or a city page?",
        a: "Point Google Business Profile cleanly to your canonical homepage or dedicated regional service landing page (for example /web-development-agency-mumbai) ensuring phone, hours, and service categories match identically.",
    },
];

const localComparisonRows = [
    {
        signal: "Name, Address/City & Phone (NAP)",
        safePractice: "Exact match across site footer, Contact page, schema, and Google Business Profile.",
        spamRisk: "Different phone numbers or unverified virtual offices listed inconsistently.",
    },
    {
        signal: "Location & Service Area Pages",
        safePractice: "1–3 focused regional or core service pages with genuine projects and proof.",
        spamRisk: "30+ doorway pages copying text with only the city keyword swapped.",
    },
    {
        signal: "Structured Entity Schema (JSON-LD)",
        safePractice: "Organization / ProfessionalService schema linking verified sameAs social & B2B directory URLs.",
        spamRisk: "Stuffing hidden cities or fake aggregate rating stars into JSON-LD.",
    },
];

const localMistakes = [
    {
        mistake: "Publishing 40 city-swapped pages across India when you only operate from 1 city",
        example: "Google Spam Policies classify thin location-swapped pages as doorway abuse, undermining domain trust.",
    },
    {
        mistake: "Linking Google Business Profile to an uncanonical non-www or HTTP redirect URL",
        example: "Using inconsistent domain prefixes splits crawling signals across redirects — use your exact canonical HTTPS domain.",
    },
    {
        mistake: "Ignoring Bing Places and B2B directories (Clutch, LinkedIn) alongside Google Business Profile",
        example: "AI search engines like ChatGPT rely heavily on Bing and third-party B2B consensus, not just Google Maps.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Local SEO Basics in India: 5 Website & Google Business Signals That Rank",
            description:
                "Follow 5 honest local SEO practices for Indian service businesses: consistent NAP details, Google Business Profile sync, entity schema, and zero doorway spam.",
            image: "https://www.matryxtechnology.com/hero-local-seo-india.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/local-seo-small-business-website-india",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Local SEO Small Business India", item: "https://www.matryxtechnology.com/local-seo-small-business-website-india" },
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

export default function LocalSeoSmallBusinessIndiaPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Local%20SEO%20Basics%20guide%20and%20want%20help%20aligning%20our%20website%20and%20Google%20Business%20Profile.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / local-seo-small-business-website-india</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">LOCAL VISIBILITY // INDIA SEO &amp; GEO GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Local SEO for Small Businesses in India: 5 Clean Website &amp; GBP Basics
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Website + GBP alignment</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                        <Image
                            src="/hero-local-seo-india.svg"
                            alt="Local SEO basics linking a service business website and Google Business Profile."
                            width={1200}
                            height={630}
                            priority
                            unoptimized
                            className="w-full h-auto block"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Strong local SEO in India comes from matching five foundational signals cleanly rather than doorway-page spam: 100% consistent business name/phone/city across your footer and Google Business Profile, linking GBP cleanly to your canonical HTTPS domain, dedicated pages only for areas and services you actually serve, visible real work & client reviews, and verified Organization/ProfessionalService JSON-LD structured schema connecting your site and Bing/B2B directories."
                        metrics={[
                            { label: "Core Local Pillars", value: "5 Aligned Signals" },
                            { label: "Spam Risk to Avoid", value: "City Doorway Pages" },
                            { label: "AI Search Link", value: "Schema + Bing + Reviews" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why local Indian service websites struggle to show up in Google &amp; AI answers
                        </h2>
                        <p>
                            Good <strong>local SEO for small business India</strong> websites comes down to clarity and consistency — not spammy city-keyword tricks. When someone searches in your city for a clinic, CA firm, school, or software partner, Google and modern AI assistants verify whether your website details match your{" "}
                            <a href="https://business.google.com/in/business-profile/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                official Google Business Profile
                            </a>{" "}
                            cleanly.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before diving into local optimization, make sure your site covers the{" "}
                            <Link href="/small-business-website-pages-india" className="text-[#ff6b00] underline font-semibold">
                                essential pages for a small-business website
                            </Link>
                            , follows our{" "}
                            <Link href="/website-seo-checklist-before-launch" className="text-[#ff6b00] underline font-semibold">
                                pre-launch SEO checklist
                            </Link>
                            , and avoids deceptive tactics listed in{" "}
                            <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                Google Search spam policies
                            </a>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Safe local SEO signals vs spam risks (per Google Search Policies)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Local Signal</th>
                                        <th className="p-4 font-bold">Recommended Standard</th>
                                        <th className="p-4 font-bold">Spam Risk to Avoid</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {localComparisonRows.map((row) => (
                                        <tr key={row.signal} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.signal}</td>
                                            <td className="p-4 text-black/80">{row.safePractice}</td>
                                            <td className="p-4 text-[#ff6b00]">{row.spamRisk}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                            <Image
                                src="/diagram-local-gbp.svg"
                                alt="Safe local SEO signals vs risky spam practices to avoid"
                                width={1200}
                                height={480}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Five actionable steps to align local SEO on your site
                        </h2>
                        <div className="space-y-4">
                            {localBasics.map((item) => (
                                <div key={item.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{item.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Check local website basics in 10 minutes
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Footer and Contact page list identical business name, phone number, city, and email.",
                                "Every verified service offered locally has clear headings and real project examples.",
                                "Google Business Profile points to the canonical HTTPS domain and matches operating hours.",
                                "Site metrics and search queries are monitored via Google Search Console after launch.",
                            ].map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs sm:text-sm text-black/70 pt-1">
                            Explore how we combine technical Google optimization with AI answer visibility on our{" "}
                            <Link href="/services/seo-geo" className="text-[#ff6b00] underline font-semibold">
                                SEO &amp; GEO Services page
                            </Link>{" "}
                            and check our{" "}
                            <Link href="/about" className="text-[#ff6b00] underline font-semibold">
                                About page
                            </Link>{" "}
                            for how Matryx structures its own Mumbai + Worldwide studio entity details.
                        </p>
                    </section>

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common local SEO mistakes in India
                        </h2>
                        <div className="space-y-3">
                            {localMistakes.map((item) => (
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
                        title="Local SEO & GBP Alignment Scorer"
                        subtitle="Check your site, Google Business Profile, Bing Places, and schema consistency."
                        items={[
                            { label: "Exact NAP match across footer, Contact & GBP" },
                            { label: "GBP points to canonical HTTPS domain" },
                            { label: "Zero repetitive city doorway pages" },
                            { label: "Verified ProfessionalService JSON-LD schema" },
                            { label: "LinkedIn / Clutch profiles linked via sameAs" },
                            { label: "Real client reviews mentioning service & city" },
                        ]}
                    />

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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; OFFICIAL GUIDES</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-seo-checklist-before-launch" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Pre-Launch SEO Checklist →</Link>
                            <Link href="/google-search-console-new-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Search Console Setup Guide →</Link>
                            <Link href="/small-business-website-pages-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Essential Business Website Pages →</Link>
                            <Link href="/services/seo-geo" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx SEO &amp; GEO Services →</Link>
                            <a href="https://business.google.com/in/business-profile/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Google Business Profile India ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Local SEO & Google Profile Sync Checklist"
                        bonusDescription="Get our email sheet covering NAP alignment, JSON-LD ProfessionalService fields, Bing Places, and authentic review prompts."
                        bonusSummaryText="Local SEO Sync Summary: 1) Match Name, Phone, City identically across website & GBP 2) Avoid doorway pages 3) Use ProfessionalService JSON-LD with verified sameAs links 4) Verify Bing Places & B2B directories 5) Collect real service+city client reviews."
                        guideUrl="https://www.matryxtechnology.com/local-seo-small-business-website-india"
                        whatsappHref={whatsappHref}
                        defaultFocus="SEO & GEO Optimization"
                    />

                    <BlogDisclaimer type="general" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
