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
    title: "Website Speed & Core Web Vitals: 5 Practical Mobile Fixes",
    description:
        "Speed up slow business websites across 5 practical Core Web Vitals priorities: WebP/AVIF media sizing, removing blocking scripts, font swaps & TTFB.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-speed-core-web-vitals-checklist",
    },
    openGraph: {
        title: "Website Speed Checklist: Core Web Vitals and Practical Fixes",
        description:
            "Find common causes of slow websites and prioritize practical fixes for images, scripts, fonts, hosting and mobile performance.",
        url: "https://www.matryxtechnology.com/website-speed-core-web-vitals-checklist",
        type: "article",
        images: [
            {
                url: "/hero-website-speed-cwv.svg",
                alt: "Website speed audit showing image, script and mobile performance checks.",
            },
        ],
    },
};

const speedPriorities = [
    {
        num: "01",
        title: "Measure before touching code or plugins",
        detail: "Run your homepage and key service URL through Google PageSpeed Insights. Separate lab scores (simulated diagnostics) from field metrics (real user 28-day Chrome UX data where available) before optimizing blindly.",
    },
    {
        num: "02",
        title: "Resize and compress oversized hero & card images",
        detail: "Uploading 4MB camera JPEGs straight into a 600px card slows Indian mobile connections severely. Serve properly sized WebP or AVIF images and give above-the-fold hero media priority.",
    },
    {
        num: "03",
        title: "Audit third-party widgets, chat bubbles & extra analytics",
        detail: "Each floating chat widget, heatmap recorder, social feed embed, and unused tag injects blocking JavaScript that harms INP responsiveness on mid-range Android devices.",
    },
    {
        num: "04",
        title: "Clean up custom web font loading & explicit dimensions",
        detail: "Loading 6 font weights causes slow text swaps and layout jumps (CLS). Stick to 2–3 weights with font-display: swap and set explicit width/height attributes on media and cards.",
    },
    {
        num: "05",
        title: "Check server response time (TTFB) & edge caching",
        detail: "Even optimized frontend code stalls if shared hosting takes 1.5 seconds just to respond. Edge caching or static pre-rendering (such as Next.js static generation) keeps TTFB crisp.",
    },
];

const faqs = [
    {
        q: "Does hitting a high Core Web Vitals score guarantee top Google rankings?",
        a: "No. Google states that Core Web Vitals are part of its overall page-experience systems — strong speed improves user retention and conversion, yet it does not guarantee higher search positions over more relevant, trustworthy pages.",
    },
    {
        q: "Why does PageSpeed Insights give a different mobile score than desktop?",
        a: "PageSpeed mobile tests simulate slower CPU speeds and throttled 4G mobile connections, exposing oversized images, heavy JavaScript bundles, and render-blocking fonts far faster than desktop Wi-Fi.",
    },
    {
        q: "What is the difference between Lab Data and Field Data?",
        a: "Lab data runs a single controlled test on a simulated device right now (great for debugging). Field data summarizes real visitors' browser experiences over the past 28 days.",
    },
    {
        q: "How do I start improving speed on a slow existing business site?",
        a: "First compress heavy images, remove unused CMS plugins and floating scripts, reserve width/height on images, and re-test your service URLs in PageSpeed Insights after each change.",
    },
    {
        q: "Which Core Web Vitals metrics matter most for small-business sites?",
        a: "Per Google Core Web Vitals documentation, focus on LCP (Largest Contentful Paint <= 2.5s for main hero visual load), INP (Interaction to Next Paint <= 200ms for tap responsiveness), and CLS (Cumulative Layout Shift <= 0.1 for visual stability).",
    },
];

const cwvMetrics = [
    { metric: "LCP (Largest Contentful Paint)", goodTarget: "<= 2.5 seconds", mainCulprit: "Oversized uncompressed hero JPEGs or slow TTFB hosting" },
    { metric: "INP (Interaction to Next Paint)", goodTarget: "<= 200 ms", mainCulprit: "Heavy third-party chat popups, tag managers & JavaScript bloat" },
    { metric: "CLS (Cumulative Layout Shift)", goodTarget: "<= 0.1", mainCulprit: "Images without explicit dimensions or late font-swap jumps" },
];

const speedMistakes = [
    {
        mistake: "Uploading 4MB smartphone camera photos straight into hero banners",
        example: "Uncompressed PNG/JPEG hero photos stall Indian 4G mobile visitors before the headline even renders.",
    },
    {
        mistake: "Installing 6 third-party tracking, popup, and social-feed widgets together",
        example: "Blocking JavaScript on mobile midrange Android phones spikes INP tap delay cleanly above 500ms.",
    },
    {
        mistake: "Chasing a 100/100 desktop Lighthouse badge while ignoring 4G mobile tests",
        example: "Desktop fiber scores hide bottlenecks that throttled mobile PageSpeed testing exposes immediately.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Speed & Core Web Vitals Checklist: 5 Practical Fixes",
            description:
                "Speed up slow business websites across 5 practical Core Web Vitals priorities: WebP/AVIF media sizing, removing blocking scripts, font swaps & TTFB.",
            image: "https://www.matryxtechnology.com/hero-website-speed-cwv.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-speed-core-web-vitals-checklist",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Speed & Core Web Vitals Checklist", item: "https://www.matryxtechnology.com/website-speed-core-web-vitals-checklist" },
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

export default function WebsiteSpeedCoreWebVitalsPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Speed%20%26%20Core%20Web%20Vitals%20guide%20and%20want%20help%20speeding%20up%20our%20website.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-speed-core-web-vitals-checklist</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">PERFORMANCE &amp; UX // PRACTICAL AUDIT</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Speed &amp; Core Web Vitals Checklist: 5 Fixes for Faster Mobile Sites
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Core Web Vitals guide</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/hero-website-speed-cwv.svg"
                            alt="Website speed audit showing image, script and mobile performance checks."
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
                        summary="Per Google Core Web Vitals benchmarks (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1), most sluggish Indian small-business websites suffer from the same five fixable issues: unresized hero images, bloated third-party chat/ad widgets, slow shared server TTFB, too many web font weights causing layout jumps, and testing desktop broadband instead of real 4G mobile PageSpeed Insights. Compress media and audit heavy scripts first."
                        metrics={[
                            { label: "LCP Good Target", value: "<= 2.5 Seconds" },
                            { label: "INP Good Target", value: "<= 200 ms" },
                            { label: "CLS Good Target", value: "<= 0.1 Shift" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why pretty websites still feel sluggish on 4G Indian smartphones
                        </h2>
                        <p>
                            Slow websites leak paid clicks and frustrate smartphone visitors before they ever read your headline. Knowing how to <strong>improve website speed small business</strong> teams can actually control starts by measuring with{" "}
                            <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                Google PageSpeed Insights
                            </a>{" "}
                            and focusing on the heaviest bottlenecks first.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Google outlines exact thresholds for LCP, INP, and CLS inside its{" "}
                            <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                Core Web Vitals search documentation
                            </a>
                            . Pair speed improvements with our{" "}
                            <Link href="/responsive-website-mobile-checklist" className="text-[#ff6b00] underline font-semibold">
                                responsive mobile usability checklist
                            </Link>
                            , check whether legacy plugins require a clean shift via our{" "}
                            <Link href="/wordpress-vs-custom-website-india" className="text-[#ff6b00] underline font-semibold">
                                WordPress vs custom website guide
                            </Link>
                            , or prepare cleanly before rebuilding using our{" "}
                            <Link href="/website-redesign-checklist" className="text-[#ff6b00] underline font-semibold">
                                website redesign checklist
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Core Web Vitals thresholds (per Google Search Central Docs)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Core Vital</th>
                                        <th className="p-4 font-bold">Good Threshold</th>
                                        <th className="p-4 font-bold">Primary Culprit on SMB Sites</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cwvMetrics.map((row) => (
                                        <tr key={row.metric} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.metric}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-bold">{row.goodTarget}</td>
                                            <td className="p-4 text-black/75">{row.mainCulprit}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Five actionable speed fixes prioritized by impact
                        </h2>
                        <div className="space-y-4">
                            {speedPriorities.map((item) => (
                                <div key={item.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{item.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-speed-lab-field.svg"
                                alt="Lab data vs field data explanation and top website speed fixes"
                                width={1200}
                                height={480}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Re-test after every change (without chasing arbitrary scores)
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Record the date and URL of every test so you know whether a fix genuinely improved load times.",
                                "Test both the homepage AND your highest-traffic landing or service pages.",
                                "Verify on a real mid-range smartphone over mobile data — not only office broadband.",
                                "Pair fast load times with clear CTAs (see why fast sites still lose enquiries without proof).",
                            ].map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common website performance mistakes
                        </h2>
                        <div className="space-y-3">
                            {speedMistakes.map((item) => (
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
                        title="Core Web Vitals Optimization Scorer"
                        subtitle="Run PageSpeed Insights on mobile and track each fix systematically."
                        items={[
                            { label: "Homepage & top service URLs benchmarked in PageSpeed" },
                            { label: "Hero & card images resized and compressed to WebP/AVIF" },
                            { label: "Unused third-party popups, widgets & plugins stripped" },
                            { label: "Explicit width/height attributes set (CLS <= 0.1)" },
                            { label: "Web fonts capped cleanly with font-display: swap" },
                            { label: "Static caching / fast edge hosting checked (TTFB)" },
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; OFFICIAL TOOLS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/responsive-website-mobile-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Responsive Mobile Checklist →</Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Redesign Checklist →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Fix Low Website Enquiries →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Fast Next.js Website Builds →</Link>
                            <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">PageSpeed Insights Tool ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 5-Step Core Web Vitals Speed Checklist"
                        bonusDescription="Get our email diagnostic routine covering PageSpeed lab vs field checks, image compression targets, and blocking script cleanup."
                        bonusSummaryText="Core Web Vitals Speed Sheet: Target LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Compress images (WebP/AVIF), trim third-party scripts/widgets, limit custom font weights, and use static/edge Next.js hosting."
                        guideUrl="https://www.matryxtechnology.com/website-speed-core-web-vitals-checklist"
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
