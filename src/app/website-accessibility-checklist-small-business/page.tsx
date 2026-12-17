import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Accessibility Basics: A Checklist for Small Businesses",
    description:
        "Start improving website accessibility with keyboard checks, headings, contrast, text alternatives, form labels and clear error messages.",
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
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Accessibility Checks Every Small Business Can Start With",
            description:
                "Start improving website accessibility with keyboard checks, headings, contrast, text alternatives, form labels and clear error messages.",
            image: "https://www.matryxtechnology.com/hero-accessibility-basics.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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
                        Website Accessibility Checks Every Small Business Can Start With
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
                    <section className="space-y-4 text-base sm:text-lg">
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

                    <section className="space-y-5">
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; W3C REFERENCE</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/responsive-website-mobile-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Responsive Mobile Checklist →</Link>
                            <Link href="/website-seo-checklist-before-launch" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Pre-Launch SEO Checklist →</Link>
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Accessible Contact Forms →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development →</Link>
                            <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">W3C WCAG Standards ↗</a>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Want cleaner semantic UI &amp; forms on your site?</h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Explore our{" "}
                            <Link href="/services/websites" className="text-[#ff6b00] underline font-semibold">custom Next.js &amp; React builds</Link>{" "}
                            engineered with clean contrast, semantic headings, keyboard focus states, and mobile QA.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Request UI &amp; Form Review</span>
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
