import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LaunchQaChecklistTool } from "@/components/blog/tools/LaunchQaChecklistTool";

export const metadata: Metadata = {
    title: "Responsive Website Testing Checklist: 6 Mobile QA Tests",
    description:
        "Run a responsive website testing checklist across 6 real-phone QA checks: menus, readable text, tap spacing, phone keypads, zero overflow & mobile speed.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/responsive-website-mobile-checklist",
    },
    openGraph: {
        title: "Responsive Website Design Checklist for Mobile Visitors",
        description:
            "Test a business website on mobile for readable text, usable navigation, clear contact actions, working forms and stable layouts.",
        url: "https://www.matryxtechnology.com/responsive-website-mobile-checklist",
        type: "article",
        images: [
            {
                url: "/mobile-checklist-hero.jpg",
                alt: "Mobile website usability checks for navigation, forms and contact actions.",
            },
        ],
    },
};

const mobileChecks = [
    {
        num: "01",
        title: "Test the mobile navigation menu on a real phone",
        detail: "Open and close the hamburger drawer, test any nested service links, and verify dropdown panels stay inside the screen edge without overlapping headings.",
    },
    {
        num: "02",
        title: "Verify text readability, contrast, and zero horizontal overflow",
        detail: "Body paragraphs should be comfortable to read without pinch-zooming. Swipe left and right — nothing on the page (wide pricing tables, hero titles, or SVG wrappers) should force horizontal scrolling.",
    },
    {
        num: "03",
        title: "Check tap targets, phone numbers, and WhatsApp links",
        detail: "Ensure primary CTA buttons, footer links, tel: click-to-call numbers, and WhatsApp buttons have clean vertical breathing room so thumbs don't trigger neighbouring links accidentally.",
    },
    {
        num: "04",
        title: "Submit forms using a phone keyboard",
        detail: "Confirm email fields open the @ keyboard, phone fields open numeric/tel keypads, validation messages sit near the inputs, and the submit button stays visible above the keyboard.",
    },
    {
        num: "05",
        title: "Inspect images, layout shifts, and mobile network loading",
        detail: "Check that hero images and cards don't jump around while fonts load (CLS stability) and compressed images load quickly over typical 4G mobile data across India.",
    },
    {
        num: "06",
        title: "Check across more than one screen size",
        detail: "Preview on a compact ~360px Android phone, a standard ~390px/412px phone, and a tablet orientation (~768px) — browser DevTools helps, yet testing on a physical phone exposes real touch issues immediately.",
    },
];

const faqs = [
    {
        q: "Does a single automated Lighthouse or PageSpeed check prove a website works well on mobile?",
        a: "No. Automated audits measure technical signals like asset size and layout shifts, yet they cannot replace opening the site on a real phone to test touch menus, keyboards, WhatsApp links, and real form submissions.",
    },
    {
        q: "Why does Google care how a business website renders on mobile?",
        a: "Google primarily uses the mobile version of a site's content for indexing and ranking (mobile-first indexing), and Core Web Vitals form part of Google's page-experience signals.",
    },
    {
        q: "What causes accidental horizontal sideways scrolling on mobile?",
        a: "Fixed pixel-width containers, unclipped animations, unwrapped URL strings, or data tables missing an overflow-x scroll wrapper commonly push the mobile viewport wider than 100%.",
    },
    {
        q: "Are sticky WhatsApp or chat buttons bad on mobile?",
        a: "Not inherently, provided they stay compact and never cover form submit buttons, footer legal links, or cookie/privacy notices on small screens.",
    },
    {
        q: "Should tables and comparison charts scroll inside cards on mobile?",
        a: "Yes. Wrapping every pricing or feature table inside an overflow-x-auto container lets users swipe the table smoothly without breaking the page width.",
    },
];

const mobileSteps = [
    "Open your site on an actual 360px–412px phone (not just desktop DevTools).",
    "Test hamburger navigation opening, nested link clicks, and back-swipe dismissal.",
    "Scroll top-to-bottom while swiping slightly sideways to catch horizontal viewport leaks.",
    "Fill out and submit your Contact form on cellular 4G using virtual keyboards.",
    "Inspect Google Core Web Vitals & PageSpeed Mobile report before announcing launch.",
];

const mobileMistakes = [
    {
        mistake: "Checking responsiveness only by resizing a desktop Chrome window",
        example: "Hover menus worked with a mouse on laptop resize yet stayed unclickable on iOS Safari touch screens.",
    },
    {
        mistake: "Rendering wide 4-column data tables without horizontal scroll containers",
        example: "Uncapped tables stretched the page body wider than 390px, forcing annoying sideways wiggle on every scroll.",
    },
    {
        mistake: "Placing sticky chat bubbles right over the Submit Enquiry button",
        example: "Thumb taps hit the WhatsApp popup instead of submitting the completed project brief.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Mobile Website Design Checklist: 6 Real-Phone Tests Before Launch",
            description:
                "Run 6 real-phone checks before launch: navigation drawers, readable text without zoom, zero horizontal overflow, tap spacing, phone keyboards & layout speed.",
            image: "https://www.matryxtechnology.com/mobile-checklist-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/responsive-website-mobile-checklist",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Responsive Mobile Website Checklist", item: "https://www.matryxtechnology.com/responsive-website-mobile-checklist" },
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

export default function ResponsiveMobileChecklistPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Mobile%20Responsive%20Checklist%20and%20want%20help%20auditing%20or%20fixing%20our%20website%20mobile%20UX.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / responsive-website-mobile-checklist</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">MOBILE UX &amp; QA // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Responsive Website Testing Checklist: 6 Mobile Checks Before Launch
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Real-device checklist</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/mobile-checklist-hero.jpg"
                            alt="Mobile website usability checks for navigation, forms and contact actions."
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
                        summary="Because Google indexes websites mobile-first and Indian visitors browse primarily on phones from WhatsApp and Google links, always test six mobile items on a physical phone before launch: smooth drawer menus, readable contrast without pinch-zooming, zero sideways scroll, spacious tap targets around WhatsApp/call links, proper phone/email keypads inside forms, and stable 4G image loading."
                        metrics={[
                            { label: "Google Indexing", value: "Mobile-First Default" },
                            { label: "Checks to Run", value: "6 Real-Phone Tests" },
                            { label: "Viewport Rule", value: "360px – 768px Clean" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why sites look fine on office laptops yet fail smartphone visitors
                        </h2>
                        <p>
                            For most service businesses in India, the majority of first-time visitors open your site on a smartphone from Google, WhatsApp, or Instagram — not a wide office monitor. Using a practical <strong>responsive website design checklist</strong> helps catch overlapping buttons, awkward forms, and invisible errors that quietly drive buyers away.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Even Google emphasizes mobile readiness through its{" "}
                            <a
                                href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                mobile-first indexing documentation
                            </a>{" "}
                            and{" "}
                            <a
                                href="https://developers.google.com/search/docs/appearance/core-web-vitals"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                Core Web Vitals page-experience guidance
                            </a>
                            . Combine those checks with our broader{" "}
                            <Link href="/website-and-ai-automation-checklist-2027" className="text-[#ff6b00] underline font-semibold">
                                2027 website checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/website-visitors-no-enquiries" className="text-[#ff6b00] underline font-semibold">
                                low-enquiry diagnostic guide
                            </Link>{" "}
                            when auditing conversion drops.
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Six mobile usability benchmarks (per Google &amp; W3C WCAG docs)
                        </h2>
                        <div className="space-y-4">
                            {mobileChecks.map((item) => (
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

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to QA your mobile experience
                        </h2>
                        <ol className="space-y-3">
                            {mobileSteps.map((step, i) => (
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
                            3 common responsive design mistakes
                        </h2>
                        <div className="space-y-3">
                            {mobileMistakes.map((item) => (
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
                        title="Mobile QA Readiness Scorer"
                        subtitle="Test your site on a real phone and mark off each verification."
                        items={[
                            { label: "Navigation drawer opens/closes smoothly" },
                            { label: "Zero horizontal sideways scroll on 360px phone" },
                            { label: "Buttons & WhatsApp links spaced cleanly for thumbs" },
                            { label: "Phone/email inputs open right mobile keypads" },
                            { label: "Images load fast on 4G without CLS jumps" },
                            { label: "Real form submission confirmed on phone" },
                        ]}
                    />

                    <section id="faq" className="scroll-mt-24 space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Test across phone, tablet, and desktop layouts
                        </h2>
                        <div className="relative w-full h-[240px] sm:h-[320px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                            <Image
                                src="/responsive-breakpoints-diagram.jpg"
                                alt="Phone, tablet, and desktop responsive breakpoints and spacing checks"
                                fill
                                className="object-cover"
                                sizes="(max-width: 920px) 100vw, 920px"
                            />
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-mobile-checks.svg"
                                alt="Annotated mobile website checklist showing navigation, readable text, tap targets, and forms"
                                width={1200}
                                height={500}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                        <p className="text-sm text-black/75">
                            Pay close attention to form labels, focus states, and readable contrast following{" "}
                            <a
                                href="https://www.w3.org/WAI/standards-guidelines/wcag/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                W3C accessibility guidelines
                            </a>
                            . Also make sure mobile enquiries submitted through your form flow smoothly to Sheets or WhatsApp via our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                website lead automation guide
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to QA your mobile experience
                        </h2>
                        <ol className="space-y-3">
                            {mobileSteps.map((step, i) => (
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
                            3 common responsive design mistakes
                        </h2>
                        <div className="space-y-3">
                            {mobileMistakes.map((item) => (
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
                        title="Mobile QA Readiness Scorer"
                        subtitle="Test your site on a real phone and mark off each verification."
                        items={[
                            { label: "Navigation drawer opens/closes smoothly" },
                            { label: "Zero horizontal sideways scroll on 360px phone" },
                            { label: "Buttons & WhatsApp links spaced cleanly for thumbs" },
                            { label: "Phone/email inputs open right mobile keypads" },
                            { label: "Images load fast on 4G without CLS jumps" },
                            { label: "Real form submission confirmed on phone" },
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
                            <Link href="/website-speed-core-web-vitals-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Speed &amp; Core Web Vitals Checklist →</Link>
                            <Link href="/website-accessibility-checklist-small-business" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Accessibility Basics Checklist →</Link>
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Contact Options (Form vs WhatsApp) →</Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Redesign Checklist →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Visitors But No Enquiries? →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Responsive Website Development Services →</Link>
                            <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Google Core Web Vitals ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 6-Point Smartphone QA Checklist"
                        bonusDescription="Get our compact mobile testing sheet emailed to you so your team checks real viewports before any website goes live."
                        bonusSummaryText="Mobile QA Checklist: 1) Hamburger drawer & menus 2) Zero horizontal scroll on 360px 3) Thumb spacing around CTAs/WhatsApp 4) Phone/email keypads & submit visibility 5) Optimized 4G image load & CLS 6) Tablet/multi-phone testing."
                        guideUrl="https://www.matryxtechnology.com/responsive-website-mobile-checklist"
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
