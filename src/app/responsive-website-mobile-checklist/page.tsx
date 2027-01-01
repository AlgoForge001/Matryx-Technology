import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User, AlertTriangle, Terminal } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump, type QuickJumpItem } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { ResponsiveTestingChecklistTool } from "@/components/blog/tools/ResponsiveTestingChecklistTool";

const PAGE_URL = "https://www.matryxtechnology.com/responsive-website-mobile-checklist";

export const metadata: Metadata = {
    title: "Responsive Design Testing Checklist: 24-Point QA Guide",
    description:
        "Complete responsive web design testing checklist with 24 interactive QA checks, viewport breakpoint matrix, DevTools console test & real-phone steps.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "Responsive Design Testing Checklist: 24-Point Mobile & Web QA Guide",
        description:
            "Run 24 practical responsive website testing checks covering viewports, touch menus, overflow bugs, keyboards, Core Web Vitals & in-app browsers.",
        url: PAGE_URL,
        type: "article",
        images: [
            {
                url: "/mobile-checklist-hero.jpg",
                alt: "Responsive web design testing checklist for mobile, tablet, and desktop layouts",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Responsive Design Testing Checklist: 24-Point QA Guide",
        description:
            "24 interactive QA checks, viewport breakpoint matrix, DevTools overflow snippet & real-phone browser testing steps.",
        images: ["/mobile-checklist-hero.jpg"],
    },
};

const quickJumpItems: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#breakpoints", label: "Viewport Matrix" },
    { href: "#tools", label: "24-Point Checklist" },
    { href: "#devtools-snippet", label: "Overflow Finder" },
    { href: "#browser-matrix", label: "Browser Matrix" },
    { href: "#step-by-step", label: "7-Step QA Flow" },
    { href: "#common-mistakes", label: "Common Mistakes" },
    { href: "#faq", label: "FAQs" },
];

const viewportMatrix = [
    {
        tier: "Compact Android",
        width: "320px – 360px",
        breaksHere: "Wrapped headers, clipped nav badges, overflowing pricing cards & tiny tap targets",
        passCriteria: "Zero sideways scroll, 16px body text, stacked single-column cards",
    },
    {
        tier: "Standard Phone",
        width: "375px – 412px",
        breaksHere: "Sticky chat widgets covering Submit buttons, modal cutoffs, cramped form inputs",
        passCriteria: "Comfortably readable hero, full-width buttons, clean keyboard scrolling",
    },
    {
        tier: "Portrait Tablet",
        width: "768px – 834px",
        breaksHere: "Awkward 3-column text squishing, oversized hero spacing, half-collapsed desktop menus",
        passCriteria: "Balanced 2-column grids, readable line lengths (55–75 chars), clean drawer/bar switch",
    },
    {
        tier: "Landscape Tablet / Laptop",
        width: "1024px – 1280px",
        breaksHere: "Navbar links wrapping to 2 lines, sidebars squeezing content below readable width",
        passCriteria: "Single-line navigation, consistent gutters, zero overlapping absolute badges",
    },
    {
        tier: "Wide Desktop",
        width: "1440px – 1920px",
        breaksHere: "Ultra-wide stretched paragraphs, blurry small hero photos, floating disconnected CTAs",
        passCriteria: "Capped readable container widths, crisp high-res media, balanced whitespace",
    },
];

const browserMatrix = [
    {
        browser: "Chrome (Android)",
        priority: "High",
        whatToCheck: "Dynamic address bar (100vh vs 100dvh), tel:/WhatsApp links, virtual numeric keypad, font scaling",
    },
    {
        browser: "Safari (iOS)",
        priority: "High",
        whatToCheck: "Auto-zoom on inputs < 16px, sticky bottom bars near home indicator, WebKit date pickers & hover states",
    },
    {
        browser: "WhatsApp / Instagram In-App",
        priority: "High (India SMB)",
        whatToCheck: "Links opening inside WebView, PDF downloads, cookie/session behavior & payment redirect handoffs",
    },
    {
        browser: "Samsung Internet",
        priority: "Medium",
        whatToCheck: "Forced dark mode inversion on light logos/SVGs and bottom navigation toolbar overlap",
    },
    {
        browser: "Desktop Chrome / Edge / Firefox",
        priority: "Standard",
        whatToCheck: "125%–150% OS zoom scaling, keyboard Tab focus rings & grid alignment at 1366×768 laptops",
    },
];

const qaSteps = [
    "Set Chrome DevTools Device Mode to 360px, 390px, 768px, 1024px, and 1440px to catch layout breaks fast.",
    "Run the horizontal overflow JavaScript snippet below at 360px to pinpoint any rogue wide element.",
    "Open the staging/live link on an actual Android phone and iPhone (not just desktop resizing).",
    "Test hamburger drawer opening, nested menus, back-swipe dismissal, and portrait/landscape rotation.",
    "Fill out and submit your real Contact/Quote form using mobile keyboards on cellular 4G.",
    "Share the link to yourself on WhatsApp and open it inside the WhatsApp in-app browser to catch WebView quirks.",
    "Run PageSpeed Insights Mobile and confirm LCP ≤ 2.5s, CLS ≤ 0.1, and clear WCAG AA text contrast.",
];

const mobileMistakes = [
    {
        mistake: "Testing responsiveness only by dragging a desktop Chrome window",
        example: "Hover dropdown menus worked with a laptop mouse yet stayed completely untappable on iOS Safari touch screens.",
    },
    {
        mistake: "Using 100vh for full-screen mobile heroes or modals",
        example: "On mobile Chrome/Safari, the browser address bar covers bottom CTA buttons — switching to min-h-[100svh] or 100dvh prevents clipping.",
    },
    {
        mistake: "Setting form input font size under 16px on iPhone",
        example: "iOS Safari automatically zooms in when a user taps a 14px input, breaking visual alignment and hiding the Submit button.",
    },
    {
        mistake: "Leaving wide comparison tables unwrapped or putting sticky chat over Submit buttons",
        example: "A 4-column table stretched the body past 390px while a WhatsApp popup blocked thumb taps on the final enquiry button.",
    },
];

const faqs = [
    {
        q: "What should be included in a responsive web design testing checklist?",
        a: "A reliable responsive design testing checklist covers five areas: fluid layout & viewport breakpoints (360px–1440px+), touch-friendly navigation & tap spacing, readable typography & responsive media, mobile form keyboards & live submissions, and real-device performance (LCP, CLS, contrast, and in-app WebViews).",
    },
    {
        q: "Does one Lighthouse or PageSpeed test prove my site is responsive?",
        a: "No. Automated Lighthouse audits measure technical loading speed, layout stability, and basic accessibility — they cannot verify whether a touch menu opens cleanly, whether iOS auto-zooms a form, or whether a sticky WhatsApp bubble covers your Submit button.",
    },
    {
        q: "What viewport widths matter most for responsive testing in India?",
        a: "Always test 360px (compact Android phones), 390px–412px (common iPhone and mid-range Android screens), 768px (portrait tablets), 1024px–1280px (laptops), and 1440px+ desktops. Most Indian B2B and local SMB traffic arrives between 360px and 412px.",
    },
    {
        q: "How do I find which element causes horizontal scrolling on mobile?",
        a: "Open Chrome DevTools Console at a 360px viewport and run a quick loop checking every element whose getBoundingClientRect().right exceeds document.documentElement.clientWidth. Typical culprits are unwrapped URLs, fixed pixel containers, or wide tables missing overflow-x-auto.",
    },
    {
        q: "Why does Google prioritize responsive mobile design for SEO?",
        a: "Google uses mobile-first indexing by default, meaning Google crawls and ranks the mobile version of your content. Broken mobile menus, unreadable copy, or poor Core Web Vitals directly hurt usability and search experience.",
    },
    {
        q: "Should I test inside WhatsApp and Instagram in-app browsers too?",
        a: "Yes — especially for Indian service businesses running ads or sharing links on WhatsApp. In-app WebViews can behave differently with file downloads, target='_blank' tabs, autofill, and payment gateway redirects compared to standalone Chrome or Safari.",
    },
    {
        q: "Are sticky WhatsApp or chat buttons bad for mobile UX?",
        a: "Not when positioned cleanly with compact sizing and enough bottom padding. They only become a conversion leak when they overlap form Submit buttons, pagination, or cookie/privacy notices.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Responsive Design Testing Checklist: 24-Point Mobile & Web QA Guide",
            description:
                "Complete responsive web design testing checklist with 24 interactive QA checks, viewport breakpoint matrix, DevTools console test & real-phone steps.",
            image: "https://www.matryxtechnology.com/mobile-checklist-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari", url: "https://www.matryxtechnology.com/about" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-30",
            mainEntityOfPage: PAGE_URL,
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Responsive Design Testing Checklist",
                    item: PAGE_URL,
                },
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

const overflowSnippet = `// Run in Chrome DevTools Console at 360px viewport width
[...document.querySelectorAll('*')].filter((el) => {
  const rect = el.getBoundingClientRect();
  return rect.right > document.documentElement.clientWidth + 1;
}).forEach((el) => {
  console.log('Overflowing:', el.tagName, el.className, el);
  el.style.outline = '2px solid red';
});`;

export default function ResponsiveMobileChecklistPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20ran%20your%20Responsive%20Design%20Testing%20Checklist%20and%20want%20help%20fixing%20our%20mobile%20UX%20or%20Core%20Web%20Vitals.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / responsive-website-mobile-checklist
                </span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[960px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        MOBILE UX &amp; QA // RESPONSIVE WEB DESIGN GUIDE
                    </div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Responsive Design Testing Checklist: 24-Point Mobile &amp; Web QA Guide
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>Updated Dec 30, 2026</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>8 min read · Interactive 24-point QA tool</span>
                        </span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/mobile-checklist-hero.jpg"
                            alt="Responsive web design testing checklist across mobile, tablet, and desktop devices"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 960px) 100vw, 960px"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[960px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Use this 24-point responsive design testing checklist before every launch: verify zero horizontal scrolling at 360px–412px, tap-friendly mobile menus and WhatsApp/call links (~44px target), 16px+ readable body and input fonts (avoiding iOS Safari zoom), real-phone form submissions with proper keypads, Core Web Vitals stability (LCP ≤ 2.5s, CLS ≤ 0.1), and WhatsApp/Instagram in-app browser rendering. Copy the Markdown report straight into your QA ticket."
                        metrics={[
                            { label: "Total QA Checks", value: "24 Interactive Points" },
                            { label: "Critical Widths", value: "360px – 1440px+" },
                            { label: "Core Web Vitals", value: "LCP ≤ 2.5s · CLS ≤ 0.1" },
                        ]}
                    />

                    <BlogQuickJump items={quickJumpItems} />

                    {/* Problem Context */}
                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why a responsive website testing checklist catches bugs laptops miss
                        </h2>
                        <p>
                            Most small-business websites pass inspection on an office laptop yet quietly lose enquiries on
                            smartphones — overlapping hamburger drawers, unwrapped pricing tables causing sideways wiggle,
                            iOS auto-zooming tiny form inputs, or a sticky WhatsApp bubble sitting right on top of the
                            Submit button.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Because Google indexes the mobile version of your pages first (per{" "}
                            <a
                                href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                Google mobile-first indexing docs
                            </a>
                            ) and incorporates{" "}
                            <a
                                href="https://developers.google.com/search/docs/appearance/core-web-vitals"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                Core Web Vitals
                            </a>{" "}
                            into page experience, a structured <strong>responsive web design testing checklist</strong>{" "}
                            protects both rankings and lead conversions. Pair it with our{" "}
                            <Link href="/website-and-ai-automation-checklist-2027" className="text-[#ff6b00] underline font-semibold">
                                2027 website checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/website-visitors-no-enquiries" className="text-[#ff6b00] underline font-semibold">
                                low-enquiry diagnostic guide
                            </Link>{" "}
                            during full audits.
                        </p>
                    </section>

                    {/* Viewport Breakpoint Matrix */}
                    <section id="breakpoints" className="scroll-mt-24 space-y-5">
                        <div className="space-y-2">
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                Viewport &amp; breakpoint testing matrix (320px to 1920px)
                            </h2>
                            <p className="text-sm sm:text-base text-black/70">
                                Check every template (Home, Services, Pricing Table, Blog, Contact) across these five
                                screen tiers rather than relying on one generic phone preview.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Device Tier</th>
                                        <th className="p-4 whitespace-nowrap">Width Range</th>
                                        <th className="p-4">What Commonly Breaks</th>
                                        <th className="p-4">Pass Criteria</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {viewportMatrix.map((row) => (
                                        <tr key={row.tier} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black whitespace-nowrap">{row.tier}</td>
                                            <td className="p-4 font-mono text-xs font-bold text-[#ff6b00] whitespace-nowrap">
                                                {row.width}
                                            </td>
                                            <td className="p-4 text-black/75">{row.breaksHere}</td>
                                            <td className="p-4 text-black/75">{row.passCriteria}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                                <Image
                                    src="/responsive-breakpoints-diagram.jpg"
                                    alt="Phone, tablet, and desktop responsive breakpoints and spacing checks"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 480px"
                                />
                            </div>
                            <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50 flex items-center justify-center p-2">
                                <Image
                                    src="/diagram-mobile-checks.svg"
                                    alt="Annotated mobile website checklist showing navigation, readable text, tap targets, and forms"
                                    width={1200}
                                    height={500}
                                    unoptimized
                                    className="w-full h-auto block"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Interactive 24-Point Checklist */}
                    <ResponsiveTestingChecklistTool />

                    {/* DevTools Overflow Finder Snippet */}
                    <section id="devtools-snippet" className="scroll-mt-24 space-y-4">
                        <div className="space-y-1.5">
                            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                                <Terminal size={14} />
                                <span>Quick DevTools Check</span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                Find overflowing mobile elements in 5 seconds
                            </h2>
                            <p className="text-sm sm:text-base text-black/70">
                                Set Chrome DevTools Device Mode to <strong>360px</strong> width, open the{" "}
                                <strong>Console</strong> tab, and paste this snippet to outline any element pushing the
                                screen sideways in red:
                            </p>
                        </div>
                        <pre className="overflow-x-auto rounded-xl bg-neutral-950 text-neutral-100 p-5 text-xs sm:text-sm leading-relaxed border border-black/15">
                            <code>{overflowSnippet}</code>
                        </pre>
                        <p className="text-xs sm:text-sm text-black/65">
                            Common fixes: wrap wide tables in <code className="bg-neutral-100 px-1.5 py-0.5 rounded">overflow-x-auto</code>,
                            apply <code className="bg-neutral-100 px-1.5 py-0.5 rounded">break-words</code> to long links/emails,
                            and replace fixed pixel widths with <code className="bg-neutral-100 px-1.5 py-0.5 rounded">max-w-full</code>.
                        </p>
                    </section>

                    {/* Real-Device & Browser Matrix */}
                    <section id="browser-matrix" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Real-device &amp; browser testing matrix
                        </h2>
                        <p className="text-sm sm:text-base text-black/70">
                            Simulators catch layout issues, yet physical browsers uncover keyboard, zoom, dark-mode, and
                            WebView bugs — especially inside WhatsApp and Instagram links shared by Indian customers.
                        </p>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Browser / Environment</th>
                                        <th className="p-4">Priority</th>
                                        <th className="p-4">Specific Things to Verify</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {browserMatrix.map((row) => (
                                        <tr key={row.browser} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black">{row.browser}</td>
                                            <td className="p-4 font-mono text-xs font-bold text-[#ff6b00] whitespace-nowrap">
                                                {row.priority}
                                            </td>
                                            <td className="p-4 text-black/75">{row.whatToCheck}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* 7-Step Workflow */}
                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            7-step responsive QA workflow before every launch
                        </h2>
                        <ol className="space-y-3">
                            {qaSteps.map((step, i) => (
                                <li
                                    key={step}
                                    className="rounded-xl border border-black/10 bg-white p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base"
                                >
                                    <span className="font-mono text-xs font-extrabold text-[#ff6b00] bg-[#ff6b00]/10 px-2.5 py-1 rounded shrink-0">
                                        {`0${i + 1}`}
                                    </span>
                                    <span className="text-black/85">{step}</span>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* Common Mistakes */}
                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            4 common responsive design testing mistakes
                        </h2>
                        <div className="space-y-3">
                            {mobileMistakes.map((item) => (
                                <div
                                    key={item.mistake}
                                    className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5"
                                >
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75 pt-1">
                            Also check focus states, labels, and contrast ratios against{" "}
                            <a
                                href="https://www.w3.org/WAI/standards-guidelines/wcag/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                W3C WCAG accessibility guidelines
                            </a>
                            , and make sure submitted enquiries route smoothly via our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                website lead automation guide
                            </Link>
                            .
                        </p>
                    </section>

                    {/* FAQs */}
                    <section id="faq" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently asked questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                    <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Related Reading */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                            RELATED READING &amp; OFFICIAL DOCS
                        </div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-speed-core-web-vitals-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                                Website Speed &amp; Core Web Vitals Checklist →
                            </Link>
                            <Link href="/website-accessibility-checklist-small-business" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                                Website Accessibility Basics Checklist →
                            </Link>
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                                Website Contact Options (Form vs WhatsApp) →
                            </Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                                Website Redesign Checklist →
                            </Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                                Website Visitors But No Enquiries? →
                            </Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                                Responsive Website Development Services →
                            </Link>
                            <a
                                href="https://developers.google.com/search/docs/appearance/core-web-vitals"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Google Core Web Vitals ↗
                            </a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 24-Point Responsive Design QA Sheet"
                        bonusDescription="Get the compact mobile & tablet testing checklist emailed to you so your team checks real viewports before every launch or redesign."
                        bonusSummaryText="24-Point Responsive QA Summary: Layout/viewports (360–1440px, zero overflow), Nav & touch (~44px tap targets, no hover-only menus), Text & media (16px+ body/inputs, scaled SVGs/iframes), Forms & CTAs (keypads, keyboard visibility, WhatsApp/call links), Speed & WebViews (LCP <=2.5s, CLS <=0.1, WhatsApp/Instagram in-app browser check)."
                        guideUrl={PAGE_URL}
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
