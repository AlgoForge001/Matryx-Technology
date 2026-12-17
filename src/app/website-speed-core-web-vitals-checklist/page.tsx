import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Speed Checklist: Core Web Vitals and Practical Fixes",
    description:
        "Find common causes of slow websites and prioritize practical fixes for images, scripts, fonts, hosting and mobile performance.",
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
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How to Improve a Business Website's Speed",
            description:
                "Find common causes of slow websites and prioritize practical fixes for images, scripts, fonts, hosting and mobile performance.",
            image: "https://www.matryxtechnology.com/hero-website-speed-cwv.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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
                        How to Improve a Business Website&apos;s Speed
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
                    <section className="space-y-4 text-base sm:text-lg">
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

                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Prioritize fixes by real user impact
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; OFFICIAL TOOLS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/responsive-website-mobile-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Responsive Mobile Checklist →</Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Redesign Checklist →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Fix Low Website Enquiries →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Fast Next.js Website Builds →</Link>
                            <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">PageSpeed Insights Tool ↗</a>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Want us to speed up or rebuild a sluggish site?</h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Send your website link — we diagnose heavy scripts, uncompressed media, and hosting TTFB through our{" "}
                            <Link href="/services/websites" className="text-[#ff6b00] underline font-semibold">custom website engineering</Link>{" "}
                            and{" "}
                            <Link href="/services/seo-geo" className="text-[#ff6b00] underline font-semibold">technical SEO services</Link>.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Get Speed Audit &amp; Quote</span>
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
