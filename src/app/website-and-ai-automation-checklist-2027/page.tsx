import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LaunchQaChecklistTool } from "@/components/blog/tools/LaunchQaChecklistTool";

export const metadata: Metadata = {
    title: "Website and AI Automation Checklist for 2027 (India)",
    description:
        "25-point year-end checklist for your business website, SEO, lead capture and AI automation. Get ready for 2027 before the new year starts.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-and-ai-automation-checklist-2027",
    },
    openGraph: {
        title: "Website and AI Automation Checklist for 2027 (India)",
        description:
            "25-point year-end checklist for your business website, SEO, lead capture and AI automation. Get ready for 2027 before the new year starts.",
        url: "https://www.matryxtechnology.com/website-and-ai-automation-checklist-2027",
        type: "article",
        images: [{ url: "/landing.jpg", alt: "business website checklist for 2027" }],
    },
};

const part1Items = [
    {
        num: "01",
        title: "Check that your website loads and works on mobile",
        detail: "Most Indian users browse on mobile. Open every main page on your phone. Is the text readable? Do buttons work? Does anything overlap or get cut off?",
    },
    {
        num: "02",
        title: "Test your website speed",
        detail: "Use a free tool like Google PageSpeed Insights. If your homepage takes more than a few seconds to load, people leave. The usual fixes are compressing images, removing unused plugins or scripts, and using a faster host.",
    },
    {
        num: "03",
        title: "Check your domain, hosting and SSL expiry dates",
        detail: 'Log in to your domain and hosting accounts and look at the renewal dates. An expired domain or SSL certificate can take your website offline or show a scary "Not secure" warning. Turn on auto-renewal and make sure the payment card on file is valid.',
    },
    {
        num: "04",
        title: "Test every form, button and link",
        detail: "Submit your contact form yourself. Do you receive the email? Click your phone number and WhatsApp button. Check for broken links. A form that silently fails is one of the most expensive hidden problems, because you never know how many enquiries you lost.",
    },
    {
        num: "05",
        title: "Take a full backup",
        detail: "Before you change anything, back up your website files and database (or your code repository and hosting configuration). Store a copy somewhere separate from your host.",
    },
    {
        num: "06",
        title: "Update software, plugins and dependencies",
        detail: "Outdated software is a common reason websites get hacked. Update your CMS, plugins, themes and packages, then test the site. If you run a custom or React website, review outdated packages and security warnings.",
    },
    {
        num: "07",
        title: "Update the year, offers and old content",
        detail: "Change the copyright year in your footer to 2027, remove expired offers, fix old prices, and update team photos and testimonials. Outdated content makes a business look inactive.",
    },
];

const part2Items = [
    {
        num: "08",
        title: "Review Google Search Console",
        detail: "Look at the Performance report. Which pages get impressions? Which queries bring people? Are there indexing errors or pages that Google has not indexed? If you haven't set Search Console up yet, do it now.",
    },
    {
        num: "09",
        title: "Find pages with impressions but few clicks",
        detail: "These pages already show up on Google, but people aren't clicking. Rewrite the title and meta description to be clearer and more appealing. This is one of the fastest SEO wins.",
    },
    {
        num: "10",
        title: "Update your top 3 to 5 pages and blog posts",
        detail: "Refresh your best-performing pages with current information, new examples and updated prices. Change the year in the title where relevant. Google tends to favour content that is accurate and up to date.",
    },
    {
        num: "11",
        title: "Check your sitemap and robots.txt",
        detail: "Open yourdomain.com/sitemap.xml and yourdomain.com/robots.txt. Make sure every important page is listed and nothing important is blocked by mistake.",
    },
    {
        num: "12",
        title: "Update your Google Business Profile",
        detail: "If you have a local business, check your address, phone number, opening hours, photos and services. Add holiday hours if they change. Reply to recent reviews.",
    },
    {
        num: "13",
        title: "Check your internal links",
        detail: "Every important page should be linked from other pages on your website. Link your blog posts to your service pages, and your service pages to your contact page.",
    },
];

const part3Items = [
    {
        num: "14",
        title: "Make your main call to action obvious",
        detail: 'In 5 seconds, can a visitor see what you do and what to click next? Use one clear action like "Get a Free Quote" or "Book a Call" and repeat it at the top, middle and bottom of key pages.',
    },
    {
        num: "15",
        title: "Add or check your WhatsApp button",
        detail: "In India, many customers prefer WhatsApp to filling out forms. A visible WhatsApp button with a pre-filled message can increase enquiries. Test that it opens the right number.",
    },
    {
        num: "16",
        title: "Add proof: testimonials, case studies and logos",
        detail: "People trust other customers more than your own claims. Add 2 to 3 short testimonials and at least one real case study with results. Ask recent happy clients for a review now, while the year is fresh in their mind.",
    },
    {
        num: "17",
        title: "Show your prices or price ranges",
        detail: 'People who can\'t find any pricing often leave. Even a "starting from" range or a clear explanation of what affects the price builds trust and filters out the wrong enquiries.',
    },
    {
        num: "18",
        title: "Check your privacy policy and contact details",
        detail: "If you collect names, emails or phone numbers, you should have a clear privacy policy and a way for people to contact you or request deletion of their data. India has a data protection law, so keep data collection to what you really need and, for sensitive cases, take professional legal advice.",
    },
];

const quickWins = [
    "Test your contact form",
    "Check your domain and hosting renewal dates",
    "Update the footer year and any old offers",
    "Check your WhatsApp button",
    "Open Search Console and note your top 5 pages",
];

const januaryPlan = [
    { week: "Week 1", focus: "Fix the basics", tasks: "Items 1 to 7: speed, backups, updates, forms" },
    { week: "Week 2", focus: "SEO", tasks: "Items 8 to 13: Search Console, titles, refresh posts" },
    { week: "Week 3", focus: "Conversions", tasks: "Items 14 to 18: calls to action, proof, pricing" },
    { week: "Week 4", focus: "Automation", tasks: "Items 19 to 23: lead follow-up and chatbot" },
];

const commonMistakes = [
    {
        title: "Redesigning everything at once.",
        detail: "Fix the problems that cost you customers first.",
    },
    {
        title: "Ignoring mobile.",
        detail: "Check on a real phone, not just a desktop browser.",
    },
    {
        title: "Skipping backups before updates.",
        detail: "An update can break a site. Always back up first.",
    },
    {
        title: "Buying tools before you have a process.",
        detail: "Decide what you want to automate, then pick the tool.",
    },
    {
        title: "Setting goals with no way to measure them.",
        detail: "Use Search Console and Analytics from day one.",
    },
    {
        title: "Waiting for a perfect plan.",
        detail: "A simple checklist you actually finish beats a perfect plan you never start.",
    },
];

const faqs = [
    {
        q: "How often should I audit my business website?",
        a: "At least once a year, plus a quick check every 2 to 3 months. Do a bigger review whenever you change your services, prices or branding.",
    },
    {
        q: "How long does a website audit take?",
        a: "A basic self-check using this list takes 2 to 3 hours. A professional audit with a written report usually takes a few days.",
    },
    {
        q: "How much does a website update or redesign cost in India?",
        a: "Small fixes and updates can be inexpensive, while a full redesign costs more depending on the number of pages and features. See our guide to website costs in India for typical ranges, and ask any web studio for a written, itemised quote.",
    },
    {
        q: "Should I start AI automation now or wait until next year?",
        a: "If you already spend hours every week on repeated tasks like lead replies and data entry, start now with one small automation. You can expand once you see the time saved.",
    },
    {
        q: "Will changing my website hurt my Google ranking?",
        a: "Small updates and content refreshes usually help. Big changes like new URLs or a full redesign can hurt rankings if done carelessly, so keep your important URLs the same, or set up proper redirects, and check Search Console afterwards.",
    },
    {
        q: "Can you do this audit for me?",
        a: "Yes. We offer a free website review where we check speed, mobile usability, SEO basics and lead capture, and send you a short list of the highest-impact fixes.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Business Website and AI Automation Checklist for 2027: 25 Things to Do Before the Year Ends (India)",
            description:
                "25-point year-end checklist for your business website, SEO, lead capture and AI automation. Get ready for 2027 before the new year starts.",
            image: "https://www.matryxtechnology.com/landing.jpg",
            author: {
                "@type": "Person",
                name: "Nashit Ansari",
            },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: {
                    "@type": "ImageObject",
                    url: "https://www.matryxtechnology.com/icon.png",
                },
            },
            datePublished: "2026-12-16",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-and-ai-automation-checklist-2027",
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.a,
                },
            })),
        },
    ],
};

export default function WebsiteAiChecklist2027Page() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20the%202027%20website%20and%20AI%20automation%20checklist%20and%20want%20a%20free%20website%20audit.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / website-and-ai-automation-checklist-2027
                </span>
            </div>

            {/* Article Header */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        2027 READINESS // DECEMBER 2026
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Business Website and AI Automation Checklist for 2027: 25 Things to Do Before the Year Ends (India)
                    </h1>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>Updated for 2027</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>9 min read · 25-point audit</span>
                        </span>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative w-full h-[260px] sm:h-[360px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                        <Image
                            src="/landing.jpg"
                            alt="business website checklist for 2027"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 920px) 100vw, 920px"
                        />
                    </div>
                </div>
            </header>

            {/* Article Body */}
            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Our 25-point 2027 readiness audit covers five critical tracks in a single 2–3 hour review: Website Health (mobile rendering, PageSpeed, SSL/domain dates, form tests, backups), SEO & Search Console (impressions vs clicks, sitemap/robots, internal links), Lead Capture (5-second clarity, WhatsApp, price ranges, DPDP privacy), AI Automation (form-to-Sheets, FAQ replies, reminders), and Q1 Planning."
                        metrics={[
                            { label: "Total Checks", value: "25 Actionable Items" },
                            { label: "Review Time", value: "2 to 3 Hours" },
                            { label: "Coverage", value: "Web, SEO, Leads & AI" },
                        ]}
                    />

                    <BlogQuickJump />

                    {/* Intro */}
                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why small unnoticed bugs quietly leak 2027 leads
                        </h2>
                        <p>
                            The year is almost over. Your customers are about to spend the holidays scrolling on their phones, and in January many businesses will start new campaigns, new budgets and new goals.
                        </p>
                        <p>
                            The question is: <strong>is your website ready for 2027?</strong>
                        </p>
                        <p>
                            Most small business websites are quietly losing customers because of small, fixable problems: a broken contact form, a slow homepage, an expired certificate, last year&apos;s copyright date, or no follow-up system for leads. The good news is that you can fix most of these in a weekend.
                        </p>
                        <p>
                            This guide gives you a <strong>25-point checklist</strong> across five areas: website health, SEO, lead generation, AI automation and planning. Tick them off before the year ends and you&apos;ll start 2027 ahead of competitors who wait until February. We&apos;re <strong>Matryx Technology</strong>, an independent development studio building websites, SaaS products, mobile apps and AI automations for businesses in India and worldwide.
                        </p>

                        {/* CTA #1 */}
                        <div className="mt-6 rounded-2xl border-2 border-[#ff6b00]/40 bg-[#ff6b00]/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase mb-1">
                                    SHORT ON TIME?
                                </div>
                                <p className="text-sm sm:text-base font-medium text-black">
                                    We&apos;ll review your website for free and send you a short report with the top fixes before 2027.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2.5 shrink-0">
                                <Link
                                    href="/contact?focus=Website+Building"
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#ff6b00] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold hover:bg-black transition-colors"
                                >
                                    <span>Get a Free Website Audit</span>
                                    <ArrowUpRight size={15} />
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white text-black px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-black transition-colors"
                                >
                                    <MessageCircle size={15} />
                                    <span>Chat on WhatsApp</span>
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* How to use this checklist */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                            How to use this checklist
                        </h2>
                        <ul className="space-y-2 text-sm sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span>
                                    Set aside <strong>2 to 3 hours</strong>, open your website on your phone and your laptop, and go through the items one by one.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span>
                                    Mark each item as <strong>Done</strong>, <strong>Needs fixing</strong> or <strong>Not sure</strong>.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span>
                                    Fix the &ldquo;quick wins&rdquo; first, then plan the bigger items for January.
                                </span>
                            </li>
                        </ul>
                    </section>

                    {/* Part 1: Website health */}
                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Part 1: Website health (items 1 to 7)
                        </h2>
                        <div className="space-y-4">
                            {part1Items.map((item) => (
                                <div
                                    key={item.num}
                                    className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">
                                            {item.num}
                                        </span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Part 2: SEO and Google visibility */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Part 2: SEO and Google visibility (items 8 to 13)
                        </h2>
                        <div className="space-y-4">
                            {part2Items.map((item) => (
                                <div
                                    key={item.num}
                                    className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">
                                            {item.num}
                                        </span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Part 3: Turning visitors into customers */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Part 3: Turning visitors into customers (items 14 to 18)
                        </h2>
                        <div className="space-y-4">
                            {part3Items.map((item) => (
                                <div
                                    key={item.num}
                                    className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">
                                            {item.num}
                                        </span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">
                                        {item.detail}{" "}
                                        {item.num === "17" && (
                                            <>
                                                See our{" "}
                                                <Link
                                                    href="/website-cost-in-india"
                                                    className="text-[#ff6b00] underline font-semibold"
                                                >
                                                    website cost in India guide
                                                </Link>{" "}
                                                for how transparent ranges build buyer trust.
                                            </>
                                        )}
                                        {item.num === "18" && (
                                            <>
                                                Read our{" "}
                                                <Link
                                                    href="/dpdp-act-compliance-small-business-website"
                                                    className="text-[#ff6b00] underline font-semibold"
                                                >
                                                    DPDP Act compliance guide for 2027
                                                </Link>{" "}
                                                for practical consent and form checks.
                                            </>
                                        )}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Mid Visual Banner + CTA #2 */}
                    <section className="space-y-6">
                        <div className="relative w-full h-[220px] sm:h-[280px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                            <Image
                                src="/ai-content.jpg"
                                alt="AI automation roadmap 2027"
                                fill
                                className="object-cover"
                                sizes="(max-width: 920px) 100vw, 920px"
                            />
                        </div>

                        <div className="rounded-2xl border border-black bg-black text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                            <div className="space-y-1.5">
                                <div className="font-mono text-xs text-[#ff6b00] uppercase">
                                    YEAR-END WEBSITE &amp; AUTOMATION AUDIT
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                                    Want us to check items 1 to 23 on your site?
                                </h3>
                                <p className="text-sm text-white/75">
                                    Send your domain and we&apos;ll share a concise report covering speed, SEO hygiene, forms, and practical automation wins.
                                </p>
                            </div>
                            <Link
                                href="/contact?focus=Website+Building"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-5 py-3 text-sm font-semibold hover:bg-white hover:text-black transition-colors shrink-0"
                            >
                                <span>Get a Free Website Audit</span>
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </section>

                    {/* Part 4: AI automation to start in 2027 */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Part 4: AI automation to start in 2027 (items 19 to 23)
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            You don&apos;t need to automate everything. Pick the one or two tasks that waste the most time and start there. For real pricing, read our guide on{" "}
                            <Link
                                href="/ai-automation-cost-in-india"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                AI automation cost in India
                            </Link>
                            .
                        </p>

                        <div className="space-y-4">
                            <div className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">19</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Automate lead capture and follow-up
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    When someone fills out your form or messages you, their details should go into a sheet or CRM automatically, you should get an instant alert, and the lead should receive a polite first reply within minutes. Slow follow-up is one of the biggest causes of lost leads.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">20</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Set up a WhatsApp or website chatbot for common questions
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    List the 15 to 20 questions you answer most often, such as prices, timings, location and process, and let a chatbot answer them 24/7, with an easy way to reach a human. See our step-by-step guide to{" "}
                                    <Link
                                        href="/automate-whatsapp-customer-support-with-ai"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        automating WhatsApp customer support with AI
                                    </Link>
                                    .
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">21</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Automate appointment reminders and review requests
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    Automatic reminders reduce no-shows, and an automatic review request after a completed job helps you build Google reviews steadily.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">22</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Automate invoices, payment reminders and reports
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    If you create the same invoice or weekly report by hand every time, that&apos;s a strong candidate for automation. Connect your tools so data moves without copy-paste.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">23</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Choose the right AI model for your budget
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    The most powerful AI model is not always the best choice. Compare quality and monthly cost on your own real examples in our guide to the{" "}
                                    <Link
                                        href="/best-ai-model-for-business-automation"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        best AI model for business automation
                                    </Link>
                                    .
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Part 5: Planning 2027 digital strategy */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Part 5: Planning your 2027 digital strategy (items 24 and 25)
                        </h2>

                        <div className="space-y-4">
                            <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">24</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Set 3 clear digital goals for 2027
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75">Keep them specific and measurable. Examples:</p>
                                <ul className="space-y-1.5 text-sm text-black/80">
                                    <li className="flex items-start gap-2.5">
                                        <Check size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>Get 30 qualified website enquiries per month by June</span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <Check size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>Reply to every lead within 5 minutes using automation</span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <Check size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>Rank on Google&apos;s first page for 3 service keywords</span>
                                    </li>
                                </ul>
                                <p className="text-sm text-black/70">
                                    Vague goals like &ldquo;improve our online presence&rdquo; are hard to track and easy to forget.
                                </p>
                            </div>

                            <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">25</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Set a realistic digital budget
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    Decide how much you will invest in 2027 across website improvements, SEO content, ads, automation tools and maintenance. In India, the financial year ends on 31 March, so if your business plans spending around that time, January is a good moment to decide. Leave room for yearly renewals (domain, hosting, SSL) and monthly tool subscriptions.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Quick Wins + 30-Day Plan */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-2xl border border-black/10 bg-neutral-50/60 p-6 space-y-4">
                            <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                                Quick wins you can finish today
                            </h2>
                            <p className="text-sm text-black/70">
                                If you only have 30 minutes right now, finish these five checks:
                            </p>
                            <ol className="space-y-2.5 text-sm font-medium text-black">
                                {quickWins.map((win, idx) => (
                                    <li key={win} className="flex items-start gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00] mt-0.5">
                                            0{idx + 1}
                                        </span>
                                        <span>{win}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-4">
                            <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                                Your 30-day plan for January 2027
                            </h2>
                            <div className="overflow-x-auto rounded-xl border border-black/10">
                                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                    <thead>
                                        <tr className="bg-black text-white">
                                            <th className="p-3 font-bold">Week</th>
                                            <th className="p-3 font-bold">Focus</th>
                                            <th className="p-3 font-bold">Tasks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {januaryPlan.map((row) => (
                                            <tr key={row.week} className="border-t border-black/10">
                                                <td className="p-3 font-mono font-bold text-[#ff6b00] whitespace-nowrap">
                                                    {row.week}
                                                </td>
                                                <td className="p-3 font-semibold text-black whitespace-nowrap">
                                                    {row.focus}
                                                </td>
                                                <td className="p-3 text-black/75">{row.tasks}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* Common mistakes to avoid */}
                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Common mistakes to avoid
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {commonMistakes.map((m) => (
                                <div
                                    key={m.title}
                                    className="rounded-xl border border-black/10 bg-neutral-50/60 p-5 text-sm space-y-1"
                                >
                                    <div className="font-bold text-black">{m.title}</div>
                                    <p className="text-black/75">{m.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <LaunchQaChecklistTool
                        title="2027 Core Readiness Quick Scorer"
                        subtitle="Mark off your highest-priority 2027 checks across web health, SEO, and lead routing."
                        items={[
                            { label: "Verified site speed & mobile UX on smartphone" },
                            { label: "Checked domain, hosting & SSL expiry + auto-renew" },
                            { label: "Tested all contact forms & WhatsApp links live" },
                            { label: "Reviewed Google Search Console sitemap & queries" },
                            { label: "Added clear offer, proof & pricing context" },
                            { label: "Verified DPDP notices & lead-to-Sheet automation" },
                        ]}
                    />

                    {/* FAQ */}
                    <section id="faq" className="scroll-mt-24 space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently asked questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div
                                    key={faq.q}
                                    className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2"
                                >
                                    <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                    <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Related Reading */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                            RELATED READING
                        </div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link
                                href="/dpdp-act-compliance-small-business-website"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                DPDP Act Compliance for Websites &amp; Chatbots (2027) →
                            </Link>
                            <Link
                                href="/ai-automation-cost-in-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                AI Automation Cost in India (2026 Price Guide) →
                            </Link>
                            <Link
                                href="/automate-whatsapp-customer-support-with-ai"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                How to Automate WhatsApp Customer Support with AI →
                            </Link>
                            <Link
                                href="/best-ai-model-for-business-automation"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Best AI Model for Business Automation →
                            </Link>
                            <Link
                                href="/website-cost-in-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website Cost in India (2026 Price Guide) →
                            </Link>
                            <Link
                                href="/services/websites"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website &amp; Digital Services →
                            </Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 25-Point 2027 Audit Scorecard"
                        bonusDescription="Get our compact 25-point checklist summary emailed to you to share with your web/marketing team before January campaigns."
                        bonusSummaryText="25-Point 2027 Readiness Checklist: Part 1 Website Health (1–7), Part 2 SEO & Search Console (8–13), Part 3 Lead Conversion (14–18), Part 4 AI Automation (19–22), Part 5 Q1 Roadmap (23–25)."
                        guideUrl="https://www.matryxtechnology.com/website-and-ai-automation-checklist-2027"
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
