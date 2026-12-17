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
    title: "Google Search Console Setup: 5 Steps for Any New Website",
    description:
        "Follow 5 Google Search Console setup steps right after launch: verify DNS Domain property, submit sitemap.xml, inspect key URLs, and monitor impressions vs CTR.",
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
    {
        q: "Should we also verify Bing Webmaster Tools alongside Google Search Console?",
        a: "Yes. Importing your Google Search Console property into Bing Webmaster Tools takes a minute and helps both Bing Search and ChatGPT Search discover your sitemap faster.",
    },
];

const gscMetricTable = [
    { report: "URL Inspection", shows: "Canonical URL Google selected + live crawl status", whenToCheck: "Immediately after launching or editing pages" },
    { report: "Indexing -> Sitemaps", shows: "Discovered URL count & fetch status", whenToCheck: "Day 1 + after publishing new blogs" },
    { report: "Indexing -> Pages", shows: "Indexed vs 404 / redirect / duplicate warnings", whenToCheck: "Weekly during first 90 days" },
    { report: "Performance -> Queries", shows: "Real search phrases, impressions & click-through rate", whenToCheck: "Monthly to refine page titles & headings" },
];

const gscMistakes = [
    {
        mistake: "Submitting a non-www sitemap URL when your live Vercel domain redirects to www",
        example: "Verify whether your live production domain serves www.yourdomain.com or apex, then submit matching sitemap URLs.",
    },
    {
        mistake: "Leaving Search Console under the developer's private Google login",
        example: "Always grant Owner permissions to your business company email during website handover.",
    },
    {
        mistake: "Panicking when impressions read zero during Week 1 on a brand-new domain",
        example: "Early Search Console charts lag real crawling by several days while Google evaluates new domains.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Google Search Console Setup for a New Website: 5 Steps Right After Launch",
            description:
                "Follow 5 Google Search Console setup steps right after launch: verify DNS Domain property, submit sitemap.xml, inspect key URLs, and monitor impressions vs CTR.",
            image: "https://www.matryxtechnology.com/hero-search-console-setup.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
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
                        Google Search Console Setup for a New Website: 5 Steps &amp; Key Reports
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
                    <BlogAtAGlance
                        summary="Right after launching a new website, complete five Google Search Console steps: verify a full DNS Domain property (covering both www and non-www), submit your canonical XML sitemap, run URL Inspection on your homepage and top service pages, watch the Pages indexing report for accidental 404 or canonical mismatches, and track Queries & CTR in Performance over the following weeks. Also import into Bing Webmaster Tools for AI Search visibility."
                        metrics={[
                            { label: "Setup Sequence", value: "5 Post-Launch Steps" },
                            { label: "Recommended Verification", value: "DNS Domain Property" },
                            { label: "Bonus AI Tip", value: "Import to Bing Tools" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why new websites get ignored or mis-indexed without Search Console
                        </h2>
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

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Search Console reports breakdown (per Google Help Docs)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Report</th>
                                        <th className="p-4 font-bold">What It Shows</th>
                                        <th className="p-4 font-bold">Review Cadence</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {gscMetricTable.map((row) => (
                                        <tr key={row.report} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.report}</td>
                                            <td className="p-4 text-black/75">{row.shows}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-semibold">{row.whenToCheck}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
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

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common Search Console setup mistakes
                        </h2>
                        <div className="space-y-3">
                            {gscMistakes.map((item) => (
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
                        title="Post-Launch Search Console Scorer"
                        subtitle="Confirm your Google Search Console & Bing tracking setup cleanly."
                        items={[
                            { label: "Verified DNS Domain property under company Google account" },
                            { label: "Submitted live canonical sitemap.xml URL" },
                            { label: "Ran URL Inspection on Home & Services pages" },
                            { label: "Checked Pages report for canonical or 404 flags" },
                            { label: "Imported Search Console into Bing Webmaster Tools" },
                            { label: "Verified Performance Queries & CTR cadence" },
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; OFFICIAL DOCS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-seo-checklist-before-launch" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Pre-Launch SEO Checklist →</Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Redesign Checklist →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/services/seo-geo" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx SEO &amp; GEO Services →</Link>
                            <a href="https://support.google.com/webmasters/answer/7576553?hl=en" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Search Console Performance Docs ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Search Console & Bing Day-1 Launch Routine"
                        bonusDescription="Get our step-by-step post-launch indexing routine emailed to you — covering DNS verification, canonical checks, and monthly query review."
                        bonusSummaryText="Day-1 Search Console Routine: 1) DNS Domain Property verification 2) Submit canonical sitemap.xml 3) Inspect homepage & priority service URLs 4) Import to Bing Webmaster Tools for ChatGPT/Bing discovery 5) Review Performance Queries CTR monthly."
                        guideUrl="https://www.matryxtechnology.com/google-search-console-new-website"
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
