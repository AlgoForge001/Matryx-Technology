import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Google Search Console for a New Website: Setup and Checks",
    description:
        "Verify a new website, submit its sitemap, inspect URLs and track impressions, clicks, queries and indexing issues in Search Console.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/google-search-console-new-website",
    },
    openGraph: {
        title: "Google Search Console for a New Website: Setup and Checks",
        description:
            "Verify a new website, submit its sitemap, inspect URLs and track impressions, clicks, queries and indexing issues in Search Console.",
        url: "https://www.matryxtechnology.com/google-search-console-new-website",
        type: "article",
        images: [
            {
                url: "/hero-search-console-setup.svg",
                alt: "Google Search Console workflow for checking a newly launched website.",
            },
        ],
    },
};

const setupSteps = [
    {
        num: "01",
        title: "Verify the right domain property via DNS",
        detail: "Choose a Domain property (rather than only a single URL prefix) and add the verification TXT record inside your DNS provider so Google tracks both http/https and www/non-www variations together under an official business login.",
    },
    {
        num: "02",
        title: "Submit and check your XML sitemap",
        detail: "Open Indexing → Sitemaps and submit sitemap.xml (for example https://yourdomain.com/sitemap.xml). Verify that the status updates cleanly and discovered URLs match your active pages.",
    },
    {
        num: "03",
        title: "Inspect priority service and homepage URLs",
        detail: "Use Search Console's URL Inspection tool on your homepage and top service pages to check live crawl status, canonical detection, and request indexing right after launch or material updates.",
    },
    {
        num: "04",
        title: "Monitor Page Indexing reports",
        detail: "Review Pages → Why pages aren't indexed over the first few weeks. Catch accidental 404s, legacy URL redirect chains, or unintended noindex flags quickly.",
    },
    {
        num: "05",
        title: "Use Performance queries and pages reports",
        detail: "As impressions accumulate, open Performance → Search results to compare Queries and Pages across clicks, impressions, average CTR, and average position.",
    },
];

const limitedDataChecks = [
    "New domains normally start with near-zero data while Google discovers, crawls, and evaluates pages over days or weeks.",
    "Do not manually search your own company keyword once on your phone and treat that personal snapshot as a rank report — results vary by location, device, and browsing history.",
    "Watch impressions first: rising impressions without clicks highlight pages whose title tags or meta descriptions need clearer wording.",
    "Always verify that an authorized business owner email has Owner permission inside Search Console during handover.",
];

const faqs = [
    {
        q: "How quickly does Google Search Console start showing data for a new website?",
        a: "Property verification completes as soon as DNS propagates, while Search Console clicks and impressions accumulate gradually after Google crawls and begins showing your pages in results. Expect early reports to look sparse initially.",
    },
    {
        q: "Does submitting a sitemap or clicking Request Indexing guarantee ranking on Google?",
        a: "No. Requesting indexing informs Google that a URL exists or changed; it does not force instant indexing or guarantee search rankings.",
    },
    {
        q: "What is the difference between Domain property and URL-prefix property?",
        a: "A Domain property covers all protocols and subdomains via DNS verification, whereas a URL-prefix property only tracks one exact protocol/host combination.",
    },
    {
        q: "Why does Search Console show 'Crawled - currently not indexed'?",
        a: "It means Google fetched the page cleanly yet hasn't added it to the index yet — often because the page is brand new, overlaps closely with another page on the site, or lacks internal links and clear value.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How to Use Google Search Console After Your Website Launch",
            description:
                "Verify a new website, submit its sitemap, inspect URLs and track impressions, clicks, queries and indexing issues in Search Console.",
            image: "https://www.matryxtechnology.com/hero-search-console-setup.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            mainEntityOfPage: "https://www.matryxtechnology.com/google-search-console-new-website",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Google Search Console New Website Setup", item: "https://www.matryxtechnology.com/google-search-console-new-website" },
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

export default function GoogleSearchConsoleNewWebsitePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Google%20Search%20Console%20setup%20guide%20and%20want%20help%20configuring%20Search%20Console%20or%20fixing%20indexing%20errors.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / google-search-console-new-website</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">MEASUREMENT &amp; INDEXING // GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        How to Use Google Search Console After Your Website Launch
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Setup &amp; query review</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                        <Image
                            src="/hero-search-console-setup.svg"
                            alt="Google Search Console workflow for checking a newly launched website."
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
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            Publishing a website without setting up Search Console is like opening a shop and never checking whether the street sign is visible. Completing a proper <strong>Google Search Console new website setup</strong> lets you verify indexing health, spot crawl errors early, and read actual search queries visitors type to find you.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before verifying your property, make sure you finished the checks in our{" "}
                            <Link href="/website-seo-checklist-before-launch" className="text-[#ff6b00] underline font-semibold">
                                pre-launch SEO checklist
                            </Link>
                            , and if you replaced an existing site, verify your redirect map using our{" "}
                            <Link href="/website-redesign-checklist" className="text-[#ff6b00] underline font-semibold">
                                website redesign checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                ownership handover record
                            </Link>
                            .
                        </p>
                    </section>

                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Five steps right after your site goes live
                        </h2>
                        <div className="space-y-4">
                            {setupSteps.map((step) => (
                                <div key={step.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{step.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{step.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{step.detail}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            Google documents exact URL status rules in its{" "}
                            <a href="https://support.google.com/webmasters/answer/9012289?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                URL Inspection Tool documentation
                            </a>{" "}
                            and query/page metric definitions inside the{" "}
                            <a href="https://support.google.com/webmasters/answer/7576553?hl=en" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                Search Console Performance report guide
                            </a>
                            .
                        </p>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                            <Image
                                src="/diagram-search-console-flow.svg"
                                alt="Search Console monitoring loop: Verify domain, submit sitemap, check indexing, and refine titles"
                                width={1200}
                                height={460}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            What to check when early Search Console data is limited
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {limitedDataChecks.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs sm:text-sm text-black/70 pt-1">
                            Pairing Search Console query trends with our{" "}
                            <Link href="/website-visitors-no-enquiries" className="text-[#ff6b00] underline font-semibold">
                                conversion audit checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/services/seo-geo" className="text-[#ff6b00] underline font-semibold">
                                SEO &amp; GEO optimization services
                            </Link>{" "}
                            helps refine titles based on real search impressions rather than guesswork.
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; OFFICIAL DOCS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-seo-checklist-before-launch" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Pre-Launch SEO Checklist →</Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Redesign Checklist →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/services/seo-geo" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx SEO &amp; GEO Services →</Link>
                            <a href="https://support.google.com/webmasters/answer/7576553?hl=en" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Search Console Performance Docs ↗</a>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Need help fixing Search Console indexing or sitemap warnings?</h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Share your domain — we diagnose canonical mismatches, sitemap errors, and crawl blocks cleanly under our{" "}
                            <Link href="/services/seo-geo" className="text-[#ff6b00] underline font-semibold">SEO &amp; GEO services</Link>.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=SEO+%26+GEO+Optimization" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Fix Indexing Issues</span>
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
