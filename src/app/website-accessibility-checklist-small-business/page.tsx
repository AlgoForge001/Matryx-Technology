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
    title: "Website Accessibility Checklist: 5 W3C WCAG Basics to Test",
    description:
        "Start accessibility testing with 5 W3C WCAG-aligned checks: keyboard Tab order, visible focus rings, semantic headings, readable contrast, alt text & form labels.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-accessibility-checklist-small-business",
    },
    openGraph: {
        title: "Website Accessibility Basics: A Checklist for Small Businesses",
        description:
            "Start improving website accessibility with keyboard checks, headings, contrast, text alternatives, form labels and clear error messages.",
        url: "https://www.matryxtechnology.com/website-accessibility-checklist-small-business",
        type: "article",
        images: [
            {
                url: "/hero-accessibility-basics.svg",
                alt: "Accessible website form example with labels, focus indicator and clear errors.",
            },
        ],
    },
};

const accessibilityChecks = [
    {
        num: "01",
        title: "Navigate your website using only the keyboard (Tab / Enter / Esc)",
        detail: "Put your mouse aside and press Tab repeatedly. You should reach menus, service links, form fields, checkboxes, and submit buttons in a logical top-to-bottom order without getting trapped inside modals.",
    },
    {
        num: "02",
        title: "Keep visible focus indicators turned on",
        detail: "Never write CSS like outline: none without providing a high-contrast alternative focus ring so keyboard visitors can always see which button or input is currently selected.",
    },
    {
        num: "03",
        title: "Use semantic HTML headings & readable color contrast",
        detail: "Keep one clear H1 followed by sequential H2/H3 sections, and ensure light-grey text or white text over orange/photo backgrounds remains comfortably legible across bright mobile screens.",
    },
    {
        num: "04",
        title: "Add meaningful alt text to informative images",
        detail: "Write concise alt descriptions explaining charts, previews, or product photos accurately (without stuffing SEO keywords), and keep purely decorative icons marked cleanly.",
    },
    {
        num: "05",
        title: "Pair explicit form labels with specific error instructions",
        detail: "Placeholder hints disappear as soon as someone types. Show persistent visible labels linked via htmlFor/id, and pair color errors with helpful text messages explaining what needs fixing.",
    },
];

const faqs = [
    {
        q: "Is an automated accessibility scanner or overlay widget enough to assess accessibility?",
        a: "No. Automated scanners check mechanical rules like contrast ratios and missing alt attributes, yet only manual keyboard testing and human review catch confusing tab order, unlabeled custom controls, or unhelpful error states. Look to W3C WCAG guidelines rather than relying on one-click overlays.",
    },
    {
        q: "Which WCAG standard should small businesses reference?",
        a: "W3C publishes the Web Content Accessibility Guidelines (WCAG), with WCAG 2.2 Level AA widely used as a practical design reference for headings, contrast, keyboard usability, and form accessibility.",
    },
    {
        q: "Does accessibility also help mobile usability and SEO?",
        a: "Yes. Logical heading hierarchy, clear link wording, descriptive image alt text, high contrast, and properly labeled forms make sites easier to scan on smartphones and cleaner for crawlers.",
    },
    {
        q: "What should a developer verify before launching new forms or navigation drawers?",
        a: "Test Tab/Shift+Tab traversal, Escape to close dropdowns/drawers, zoom cleanly to 200%, and submit invalid form fields to verify error messages are easy to spot and fix.",
    },
    {
        q: "Do WCAG color contrast and readable buttons help all website visitors?",
        a: "Yes. Stronger contrast, descriptive link text, and clear focus indicators help people reading on phones outdoors in bright daylight as well as users navigating via keyboard or screen readers.",
    },
];

const wcagTable = [
    { pillar: "Keyboard Operability", check: "Tab/Shift+Tab reaches menus, forms & Escape closes modals", source: "Per W3C WCAG 2.2 (2.1.1 / 2.4.7)" },
    { pillar: "Readable Contrast", check: "Body text & buttons legible without straining on mobile", source: "Per W3C WCAG 2.2 AA Contrast" },
    { pillar: "Semantic Headings & Alt", check: "One clear H1 + logical H2/H3 + descriptive chart alt text", source: "Per W3C WAI Tutorials" },
    { pillar: "Persistent Form Labels", check: "Explicit visible labels + clear error wording, not placeholders", source: "Per W3C Forms Guidance" },
];

const wcagMistakes = [
    {
        mistake: "Installing a 1-line floating \"accessibility overlay widget\" instead of fixing HTML",
        example: "Overlays cannot fix broken Tab order, missing form <label> tags, or unlabeled icon buttons in underlying React/CMS markup.",
    },
    {
        mistake: "Writing placeholder=\"Email\" inside an input with zero visible <label>",
        example: "Once a user starts typing inside the box, placeholders vanish — leaving visitors guessing what the field expected.",
    },
    {
        mistake: "Adding CSS outline: none everywhere to hide browser focus boxes",
        example: "Removing focus outlines traps keyboard-only visitors who cannot see which button or menu link is active.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Accessibility Checklist for Small Businesses: 5 WCAG Basics",
            description:
                "Start accessibility testing with 5 W3C WCAG-aligned checks: keyboard Tab order, visible focus rings, semantic headings, readable contrast, alt text & form labels.",
            image: "https://www.matryxtechnology.com/hero-accessibility-basics.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-accessibility-checklist-small-business",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Accessibility Checklist", item: "https://www.matryxtechnology.com/website-accessibility-checklist-small-business" },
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

export default function WebsiteAccessibilityBasicsPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Accessibility%20Checklist%20and%20want%20help%20improving%20navigation%2C%20contrast%2C%20and%20forms%20on%20our%20site.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-accessibility-checklist-small-business</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">USABILITY &amp; STANDARDS // PRACTICAL CHECKLIST</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Accessibility Checklist: 5 W3C WCAG Checks Any Business Can Run
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Practical usability</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                        <Image
                            src="/hero-accessibility-basics.svg"
                            alt="Accessible website form example with labels, focus indicator and clear errors."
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
                        summary="Automated scanners alone miss critical usability blockers, so pair them with five manual W3C WCAG checks on every small-business site: full keyboard navigation (Tab/Enter/Escape), visible high-contrast focus outlines, logical H1/H2 headings with legible text contrast, concise alt descriptions on informative diagrams, and explicit form labels paired with clear error text instead of disappearing placeholders."
                        metrics={[
                            { label: "Reference Standard", value: "W3C WCAG 2.2 AA" },
                            { label: "Manual Checks", value: "5 Immediate Tests" },
                            { label: "Key Limitation", value: "Scans Alone Miss UX" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why automated accessibility scores still leave real visitors stuck
                        </h2>
                        <p>
                            Building an accessible website makes your business easier to read, navigate, and enquire through for every visitor — including keyboard users, screen-reader users, and mobile buyers viewing your site in bright sunlight. Using a clear <strong>website accessibility checklist small business</strong> teams can test manually helps improve everyday usability right away (note: this guide shares practical UI checks rather than jurisdiction-specific legal conformance advice).
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Reference the official{" "}
                            <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                W3C Web Content Accessibility Guidelines (WCAG)
                            </a>{" "}
                            as your technical standard, and align accessibility checks cleanly with our{" "}
                            <Link href="/responsive-website-mobile-checklist" className="text-[#ff6b00] underline font-semibold">
                                responsive mobile design checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/website-seo-checklist-before-launch" className="text-[#ff6b00] underline font-semibold">
                                pre-launch SEO heading &amp; alt checks
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            W3C WCAG baseline pillars (per WAI Guidelines)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Pillar</th>
                                        <th className="p-4 font-bold">What to Test Manually</th>
                                        <th className="p-4 font-bold">Standard Basis</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {wcagTable.map((row) => (
                                        <tr key={row.pillar} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.pillar}</td>
                                            <td className="p-4 text-black/75">{row.check}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-semibold">{row.source}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Five practical checks to start with today
                        </h2>
                        <div className="space-y-4">
                            {accessibilityChecks.map((item) => (
                                <div key={item.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{item.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                            <Image
                                src="/diagram-accessibility-manual.svg"
                                alt="What automated accessibility scanners catch vs what manual keyboard review catches"
                                width={1200}
                                height={440}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Test focus and zoom in 3 minutes
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Zoom your browser to 200% and verify text wraps smoothly without overlapping CTAs.",
                                "Tab through your entire Contact page without touching the mouse or trackpad.",
                                "Confirm booking widgets or dropdown menus support keyboard Escape and arrow keys cleanly.",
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
                            3 common accessibility mistakes
                        </h2>
                        <div className="space-y-3">
                            {wcagMistakes.map((item) => (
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
                        title="Manual WCAG Accessibility Scorer"
                        subtitle="Test keyboard focus, contrast, and forms without touching your mouse."
                        items={[
                            { label: "Navigated full page via Tab/Shift+Tab cleanly" },
                            { label: "Visible focus rings shown on every interactive element" },
                            { label: "Sequential H1/H2/H3 structure & legible text contrast" },
                            { label: "Descriptive alt text written on informative diagrams" },
                            { label: "Explicit <label> + clear error text on every form input" },
                            { label: "Layout tested cleanly at 200% browser zoom" },
                        ]}
                        externalTools={[
                            { name: "W3C WCAG Overview", href: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; W3C REFERENCE</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/responsive-website-mobile-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Responsive Mobile Checklist →</Link>
                            <Link href="/website-seo-checklist-before-launch" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Pre-Launch SEO Checklist →</Link>
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Accessible Contact Forms →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development →</Link>
                            <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">W3C WCAG Standards ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 5-Minute Manual Accessibility QA Sheet"
                        bonusDescription="Get our compact developer & content testing routine emailed to you — built around real keyboard, contrast, and form usability."
                        bonusSummaryText="Manual Accessibility Checklist: 1) Keyboard Tab/Enter/Escape navigation 2) High-contrast focus outlines 3) Semantic H1–H3 & legible color contrast 4) Descriptive image alt text 5) Visible <label> tags + clear error messages."
                        guideUrl="https://www.matryxtechnology.com/website-accessibility-checklist-small-business"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="compliance" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
