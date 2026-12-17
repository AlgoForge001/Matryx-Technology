import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Cost in India 2026: Complete Price Guide",
    description:
        "Wondering how much a website costs in India? See real price ranges for business, e-commerce and custom websites, plus hidden costs to watch for.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-cost-in-india",
    },
    openGraph: {
        title: "Website Cost in India 2026: Complete Price Guide",
        description:
            "Wondering how much a website costs in India? See real price ranges for business, e-commerce and custom websites, plus hidden costs to watch for.",
        url: "https://www.matryxtechnology.com/website-cost-in-india",
        type: "article",
        images: [{ url: "/business.png", alt: "website cost in India price comparison and business website preview" }],
    },
};

const pricingOverview = [
    {
        type: "Basic / Portfolio Website (1–5 pages)",
        cost: "₹8,000 – ₹25,000",
        bestFor: "Solo professionals, consultants, local businesses",
    },
    {
        type: "Business Website (WordPress / CMS)",
        cost: "₹20,000 – ₹60,000",
        bestFor: "Companies, schools, CA firms, doctors & clinics",
    },
    {
        type: "E-Commerce Website",
        cost: "₹40,000 – ₹1,50,000+",
        bestFor: "Online stores, D2C brands, retail catalogs",
    },
    {
        type: "Custom-Coded Website / Web App",
        cost: "₹1,20,000+",
        bestFor: "Startups, SaaS products, custom client portals",
    },
];

const costFactors = [
    {
        title: "Number of Pages",
        detail:
            "A focused 3-page company site takes far less design and development time than a 25-page website with individual service pages, location pages, and blog templates.",
    },
    {
        title: "Design (Template vs Custom UI)",
        detail:
            "Adapting a clean pre-built layout keeps the website design price for small businesses lower. Custom brand-first UI crafted from scratch takes more design hours and costs more.",
    },
    {
        title: "Features & Integrations",
        detail:
            "Features like appointment booking, Razorpay/Stripe payments, WhatsApp automation, user logins, or CRM/Google Sheets syncing add engineering time on top of static pages.",
    },
    {
        title: "Content Writing & Visuals",
        detail:
            "If you already have clear copy and photos ready, costs stay lower. Writing conversion-focused copy, structuring service pages, and sourcing or creating custom visuals adds to the scope.",
    },
    {
        title: "SEO & GEO Setup",
        detail:
            "Basic indexing is standard, while full keyword mapping, schema markup, fast Core Web Vitals, and Generative Engine Optimization (GEO) require dedicated technical work.",
    },
    {
        title: "Who Builds It (Independent Studio vs Large Agency)",
        detail:
            "A dedicated developer-led studio typically charges far less than a large 30-person agency because you aren't paying for account managers and office overhead.",
    },
];

const hiddenCosts = [
    {
        item: "Domain Name (Yearly)",
        range: "₹900 – ₹1,500 / year",
        note: "Your .com or .in web address renewed every year directly under your own account.",
    },
    {
        item: "Web Hosting (Yearly)",
        range: "₹3,000 – ₹12,000 / year",
        note: "Shared or cloud hosting for WordPress/PHP sites; modern Next.js sites often run on low-cost or generous edge plans.",
    },
    {
        item: "SSL Certificate (HTTPS)",
        range: "Free – ₹3,000 / year",
        note: "Essential for security and Google rankings. Most modern hosts include Let's Encrypt SSL for free.",
    },
    {
        item: "Maintenance & Updates",
        range: "Optional / As needed",
        note: "WordPress plugins and themes need periodic security updates; custom Next.js sites require minimal routine upkeep.",
    },
    {
        item: "Paid Plugins & Themes",
        range: "₹2,000 – ₹15,000 / year",
        note: "Premium booking, form, or e-commerce extensions if your WordPress or Shopify setup depends on paid add-ons.",
    },
    {
        item: "Copywriting & Photography",
        range: "Varies by scope",
        note: "Real product photography and clear service descriptions always convert better than generic stock photos.",
    },
];

const faqs = [
    {
        q: "Can I get a website for under ₹10,000 in India?",
        a: "Yes, for a simple 1–3 page starter website or landing page using a clean template. However, be cautious of ultra-cheap ₹2,000–₹3,000 offers — they often come with slow hosting, poor mobile layout, copied templates, zero SEO setup, or no ongoing access to your own domain.",
    },
    {
        q: "How long does it take to build a business website?",
        a: "A basic 3–5 page website usually takes 1 to 2 weeks once your content and logo are ready. A multi-page business or e-commerce site takes 2 to 4 weeks, while custom web apps or SaaS platforms typically take 4 to 8+ weeks depending on features.",
    },
    {
        q: "Do I need to pay yearly after the website is built?",
        a: "Yes — every website has recurring costs for the domain name and hosting (plus any paid third-party tools you choose). Development itself is a one-time project fee unless you choose an optional monthly maintenance or SEO plan.",
    },
    {
        q: "Is a template website good enough for my business?",
        a: "For an early-stage local business testing an idea, a clean customized template is completely fine. If you are competing in a crowded market, running paid ads, or building a software product, a custom-designed and fast-loading website pays for itself through higher trust and conversions.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How Much Does a Website Cost in India? (2026 Price Guide for Small Businesses)",
            description:
                "Wondering how much a website costs in India? See real price ranges for business, e-commerce and custom websites, plus hidden costs to watch for.",
            author: {
                "@type": "Person",
                name: "Nashit Ansari",
            },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
            },
            datePublished: "2026-12-16",
            dateModified: "2026-12-16",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-cost-in-india",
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

export default function WebsiteCostInIndiaPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20website%20cost%20guide%20and%20would%20like%20a%20free%20quote%20for%20my%20website.";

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
                    guide / website-cost-in-india
                </span>
            </div>

            {/* Article Header */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        PRICING GUIDE // 2026 EDITION
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        How Much Does a Website Cost in India? (2026 Price Guide for Small Businesses)
                    </h1>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>Updated 2026</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>6 min read</span>
                        </span>
                    </div>

                    {/* Featured Visual */}
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-black/10 bg-neutral-900">
                        <Image
                            src="/business.png"
                            alt="website cost in India price comparison and business website preview"
                            fill
                            priority
                            className="object-cover object-center"
                        />
                    </div>
                </div>
            </header>

            {/* Article Body */}
            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[820px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    {/* Intro */}
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            If you are starting or growing a business, one of your first questions is probably:{" "}
                            <strong className="text-black">how much does a website cost in India?</strong> The honest answer is anywhere from{" "}
                            <strong className="text-black">₹8,000 to over ₹1,50,000+</strong>, depending on what you actually need built.
                        </p>
                        <p>
                            In this guide, we break down the real cost of making a website in India, what affects the final price, hidden yearly costs people forget, and how to avoid overpaying. At{" "}
                            <Link href="/about" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                Matryx Technology
                            </Link>
                            , we have built websites and web products for schools, chartered accountants, medical clinics, car service platforms, and businesses worldwide — so every number below reflects real-world practice.
                        </p>

                        {/* CTA #1 (After Intro) */}
                        <div className="mt-6 p-6 rounded-xl border border-black/10 bg-neutral-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <div className="font-mono text-[11px] text-[#ff6b00] uppercase font-bold mb-1">
                                    FREE ESTIMATE
                                </div>
                                <p className="text-sm font-semibold text-black">
                                    Want an exact quote for your business website instead of guessing?
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                                <Link
                                    href="/contact?focus=Website+Building"
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-xs sm:text-sm font-bold transition-colors"
                                >
                                    <span>Get a Free Quote</span>
                                    <ArrowUpRight size={15} />
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-xs sm:text-sm font-semibold transition-colors"
                                >
                                    <MessageCircle size={15} className="text-[#ff6b00]" />
                                    <span>WhatsApp</span>
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Quick Answer Pricing Table */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Quick answer: website cost in India at a glance
                        </h2>
                        <p className="text-sm sm:text-base text-black/70">
                            Here is a realistic summary of the website design price for small businesses, startups, and established brands in India:
                        </p>

                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Type of Website</th>
                                        <th className="p-4">Approximate Cost (INR)</th>
                                        <th className="p-4">Best For</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {pricingOverview.map((row) => (
                                        <tr key={row.type} className="hover:bg-neutral-50 transition-colors">
                                            <td className="p-4 font-semibold text-black">{row.type}</td>
                                            <td className="p-4 font-mono font-bold text-[#ff6b00] whitespace-nowrap">
                                                {row.cost}
                                            </td>
                                            <td className="p-4 text-black/70">{row.bestFor}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* What Affects Cost */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What affects the cost of a website?
                        </h2>
                        <p className="text-sm sm:text-base text-black/70">
                            Two companies asking for a &ldquo;business website&rdquo; can get quotes that differ by 5x. Here are the six factors that change the price:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {costFactors.map((factor, idx) => (
                                <div
                                    key={factor.title}
                                    className="rounded-xl border border-black/10 bg-neutral-50/60 p-5 space-y-2"
                                >
                                    <span className="font-mono text-[11px] font-bold text-[#ff6b00]">
                                        {`0${idx + 1} // FACTOR`}
                                    </span>
                                    <h3 className="text-base font-bold text-black">{factor.title}</h3>
                                    <p className="text-xs sm:text-sm text-black/70 leading-relaxed">
                                        {factor.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Basic Website */}
                    <section className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Basic website cost in India (₹8,000 – ₹25,000)
                        </h2>
                        <p className="text-sm sm:text-base">
                            A basic website is built for solo consultants, local service providers, and new businesses that just need a clean online presence to share with clients on WhatsApp or Google Maps.
                        </p>
                        <p className="text-sm sm:text-base">
                            It typically includes 1 to 5 pages (Home, About, Services, Contact), mobile-friendly responsive design, WhatsApp/call buttons, a contact form connected to your email or Google Sheet, and basic Google indexing. Timeline: <strong>5 to 10 days</strong>.
                        </p>
                    </section>

                    {/* Business Website */}
                    <section className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            How much does a business website cost? (₹20,000 – ₹60,000)
                        </h2>
                        <p className="text-sm sm:text-base">
                            Established companies, schools, CA practices, doctors, clinics, and B2B service firms usually need more than a single brochure page. A full business website typically covers 6 to 15+ structured pages, custom section layouts, fast performance, CMS/blog publishing, lead-capture forms, and proper{" "}
                            <Link href="/services/seo-geo" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                on-page SEO and GEO setup
                            </Link>
                            .
                        </p>
                        <p className="text-sm sm:text-base">
                            Depending on whether you choose WordPress or a modern React/Next.js build, expect <strong>₹20,000 to ₹60,000</strong> and a delivery timeline of <strong>2 to 3 weeks</strong>. You can explore our{" "}
                            <Link href="/services/websites" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                custom website development options
                            </Link>{" "}
                            for examples of what we include.
                        </p>
                    </section>

                    {/* E-commerce Website */}
                    <section className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            E-commerce website cost in India (₹40,000 – ₹1,50,000+)
                        </h2>
                        <p className="text-sm sm:text-base">
                            The e-commerce website cost in India depends heavily on your catalog size and platform choice:
                        </p>
                        <ul className="space-y-2.5 text-sm sm:text-base pl-1">
                            <li className="flex items-start gap-2.5">
                                <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                <span>
                                    <strong>Shopify / WooCommerce stores (₹40,000 – ₹85,000):</strong> Great for D2C brands and retail stores that need quick setup, product variations, cart, Razorpay/Cashfree/UPI checkout, and shipping integrations (Shiprocket).
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check size={16} className="text-[#ff6b00] mt-1 shrink-0" />
                                <span>
                                    <strong>Custom e-commerce platforms (₹90,000 – ₹1,50,000+):</strong> Needed when you have custom wholesale pricing tiers, multi-vendor logic, subscription boxes, or custom inventory workflows.
                                </span>
                            </li>
                        </ul>

                        {/* CTA #2 (Middle of article) */}
                        <div className="my-8 p-6 rounded-xl bg-black text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <div className="font-mono text-[11px] text-[#ff6b00] uppercase font-bold mb-1">
                                    BUILDING A WEBSITE OR STORE?
                                </div>
                                <p className="text-sm sm:text-base font-bold">
                                    Share your requirements and get a transparent milestone breakdown within 24 hours.
                                </p>
                            </div>
                            <Link
                                href="/contact?focus=Website+Building"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
                            >
                                <span>Request Pricing</span>
                                <ArrowUpRight size={15} />
                            </Link>
                        </div>
                    </section>

                    {/* Custom Website Cost */}
                    <section className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Custom-coded website &amp; web app cost (₹1,20,000+)
                        </h2>
                        <p className="text-sm sm:text-base">
                            If you are building a{" "}
                            <Link href="/services/saas" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                SaaS product
                            </Link>
                            , a booking marketplace, a multi-user client portal, or custom{" "}
                            <Link href="/services/ai-automation" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                AI-powered business software
                            </Link>
                            , templates will not cut it. Custom engineering with Next.js, TypeScript, databases, authentication, and custom APIs starts around <strong>₹1,20,000+</strong> and scales based on product complexity.
                        </p>
                        <p className="text-sm sm:text-base">
                            <strong>When it is worth it:</strong> when software <em>is</em> your business model or saves dozens of hours of manual team operations every week. If you only need marketing pages, a simpler business site saves you money.
                        </p>
                    </section>

                    {/* Hidden Costs */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Hidden costs people forget to budget for
                        </h2>
                        <p className="text-sm sm:text-base text-black/70">
                            Always check whether these recurring items are included in your quote or billed separately:
                        </p>
                        <div className="divide-y divide-black/10 border border-black/10 rounded-xl overflow-hidden">
                            {hiddenCosts.map((cost) => (
                                <div
                                    key={cost.item}
                                    className="p-4 sm:p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                                >
                                    <div>
                                        <div className="font-bold text-black text-sm sm:text-base">
                                            {cost.item}
                                        </div>
                                        <div className="text-xs sm:text-sm text-black/65">{cost.note}</div>
                                    </div>
                                    <span className="font-mono text-xs sm:text-sm font-bold text-[#ff6b00] shrink-0">
                                        {cost.range}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Studio vs Agency */}
                    <section className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Independent studio vs large agency: which makes more sense?
                        </h2>
                        <p className="text-sm sm:text-base">
                            <strong>Large agencies</strong> make sense when you need a 10-person team running full-time branding, video shoots, PR, and enterprise marketing under one roof — and have a ₹3,00,000+ budget to cover that overhead.
                        </p>
                        <p className="text-sm sm:text-base">
                            <strong>An independent developer-led studio</strong> like Matryx Technology usually costs <strong>30%–50% less</strong> for the exact same engineering quality because you talk directly to the person writing the code, designing the UI, and deploying your site — with zero middlemen.
                        </p>
                    </section>

                    {/* Avoid Overpaying Checklist */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            How to avoid overpaying for a website
                        </h2>
                        <ul className="space-y-3 text-sm sm:text-base">
                            {[
                                "Ask for a written list of what is included (pages, forms, SEO setup, mobile responsiveness, revisions).",
                                "Ask to see real past work — for example, sites built for schools, clinics, CAs, or SaaS products.",
                                "Make sure the domain and hosting accounts are registered under YOUR own email, never locked under a developer's personal account.",
                                "Be careful with suspiciously cheap ₹2,500 offers — rebuilding a broken site later always costs double.",
                                "Confirm mobile speed, HTTPS security, and Google Analytics / Search Console connection before final handover.",
                            ].map((tip) => (
                                <li key={tip} className="flex items-start gap-3">
                                    <span className="w-5 h-5 mt-0.5 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center shrink-0">
                                        <Check size={12} strokeWidth={3} />
                                    </span>
                                    <span>{tip}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Real Experience Proof */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold tracking-wider">
                            REAL DELIVERY EXPERIENCE
                        </div>
                        <h3 className="text-xl font-extrabold text-black">
                            Built for real businesses across industries
                        </h3>
                        <p className="text-sm text-black/75 leading-relaxed">
                            Founded in Mumbai in March 2026 by Nashit Ansari, Matryx Technology has collaborated with teams like{" "}
                            <a
                                href="https://www.techinnosphere.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-black underline underline-offset-4 hover:text-[#ff6b00]"
                            >
                                Techinnosphere
                            </a>{" "}
                            and{" "}
                            <a
                                href="https://www.digitalmediabombay.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-black underline underline-offset-4 hover:text-[#ff6b00]"
                            >
                                DigitalMediaBombay
                            </a>
                            , delivering websites for schools, CAs, and doctors, custom mobile apps, and a Car Services SaaS platform.{" "}
                            <Link href="/about" className="font-semibold text-[#ff6b00] underline underline-offset-4">
                                Read more about our work →
                            </Link>
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-black/80 pt-1">
                            Also read:{" "}
                            <Link href="/website-maintenance-cost-india" className="text-[#ff6b00] underline underline-offset-4">
                                Website Maintenance Cost in India →
                            </Link>{" "}
                            ·{" "}
                            <Link href="/wordpress-vs-custom-website-india" className="text-[#ff6b00] underline underline-offset-4">
                                WordPress vs Custom Website →
                            </Link>{" "}
                            ·{" "}
                            <Link href="/website-development-quote-checklist" className="text-[#ff6b00] underline underline-offset-4">
                                Website Quote Checklist →
                            </Link>{" "}
                            ·{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline underline-offset-4">
                                Website Handover Checklist →
                            </Link>
                        </p>
                    </section>

                    {/* FAQs */}
                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Frequently Asked Questions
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

                    {/* Conclusion + CTA #3 */}
                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Conclusion: Focus on value, not just the lowest number
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            A good business website is an asset that brings you trust and qualified inquiries 24/7. Pick a scope that matches your current stage — and avoid bloated retainers you do not need.
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-black">
                            Not sure what your website will cost? Tell us about your business and we will send you a clear, no-obligation quote within 24 hours.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link
                                href="/contact?focus=Website+Building"
                                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_16px_rgba(255,107,0,0.22)]"
                            >
                                <span>Get a Free Quote</span>
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </Link>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-black/15 bg-neutral-50 hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                            >
                                <MessageCircle size={16} className="text-[#ff6b00]" />
                                <span>WhatsApp Us (+91 9137857420)</span>
                            </a>
                        </div>
                    </section>
                </div>
            </article>
        </main>
    );
}
