import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { ServiceCard } from "@/components/ui/service-card";

export const metadata: Metadata = {
    title: "Blogs & Guides — Matryx Technology",
    description:
        "Practical pricing guides, web engineering breakdowns, AI automation workflows, and SEO/GEO tips from Matryx Technology.",
    alternates: {
        canonical: "https://matryxtechnology.com/blogs",
    },
    openGraph: {
        title: "Blogs & Guides — Matryx Technology",
        description:
            "Practical pricing guides, web engineering breakdowns, AI automation workflows, and SEO/GEO tips from Matryx Technology.",
        url: "https://matryxtechnology.com/blogs",
        type: "website",
        images: [{ url: "/landing.png", alt: "Matryx Technology Blogs and Guides" }],
    },
};

const publishedArticles = [
    {
        slug: "/website-handover-checklist-india",
        badge: "WEBSITE HANDOVER // INDIA",
        title: "Website Handover Checklist for Small Businesses in India",
        description:
            "12-point handover checklist covering domain, DNS, hosting, source code, backups, analytics, and support before final payment.",
        image: "/website-handover-hero.jpg",
        imageAlt: "Website handover checklist showing domain, DNS, hosting, source code, and Search Console ownership",
        tags: ["Website Ownership", "Handover", "Checklist"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/automate-website-leads-whatsapp-google-sheets",
        badge: "LEAD WORKFLOW // 2027",
        title: "How to Automate Website Leads in India: Form to Sheets & WhatsApp",
        description:
            "Route contact form enquiries cleanly to Google Sheets or a CRM, notify your team, handle errors, and follow Meta WhatsApp opt-in rules.",
        image: "/website-lead-automation-hero.jpg",
        imageAlt: "Website contact form lead automation flow to Google Sheets, CRM and WhatsApp",
        tags: ["Form to Sheets", "WhatsApp Alerts", "Lead Flow"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/saas-mvp-development-cost-in-india",
        badge: "SAAS MVP // 2027",
        title: "SaaS MVP Development Cost in India (Founder Guide)",
        description:
            "Realistic pricing tiers in INR & USD, multi-tenant & Razorpay/Stripe billing costs, hidden post-launch budgets, and how to cut v1 bloat.",
        image: "/saas-mvp-cost-hero.jpg",
        imageAlt: "SaaS MVP development cost and system architecture in India",
        tags: ["SaaS Cost", "MVP Build", "2027 Guide"],
        date: "2026",
        readTime: "9 min read",
    },
    {
        slug: "/n8n-vs-make-vs-zapier-india",
        badge: "AUTOMATION TOOLS // 2027",
        title: "n8n vs Make vs Zapier in India: Cost & DPDP Guide",
        description:
            "Real INR monthly cost comparison for AI agents, per-task vs per-execution billing math, and self-hosted Indian VPS vs cloud tools.",
        image: "/n8n-make-zapier-hero.jpg",
        imageAlt: "n8n vs Make vs Zapier AI workflow comparison for Indian businesses",
        tags: ["n8n Self-Hosted", "INR Cost", "DPDP Privacy"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/website-and-ai-automation-checklist-2027",
        badge: "CHECKLIST // 2027",
        title: "Website & AI Automation Checklist for 2027 (25 Checks)",
        description:
            "25-point year-end checklist for your business website, SEO, lead capture, WhatsApp AI automation, and January 2027 plan.",
        image: "/landing.png",
        imageAlt: "business website checklist for 2027",
        tags: ["2027 Checklist", "SEO Audit", "AI Automation"],
        date: "2026",
        readTime: "9 min read",
    },
    {
        slug: "/dpdp-act-compliance-small-business-website",
        badge: "DPDP COMPLIANCE // 2027",
        title: "DPDP Act Compliance for Websites & Chatbots (Before May 2027)",
        description:
            "Plain-language developer checklist for forms, unticked consent checkboxes, WhatsApp & AI chatbots before 13 May 2027.",
        image: "/custom.png",
        imageAlt: "DPDP compliant contact form with consent checkbox",
        tags: ["DPDP Act", "Web Forms", "AI Chatbots"],
        date: "2026",
        readTime: "10 min read",
    },
    {
        slug: "/best-ai-model-for-business-automation",
        badge: "AI MODELS // 2026",
        title: "Best AI Model for Business Automation: 2026 Cost Guide",
        description:
            "GPT-6.2 vs Claude pricing comparison, monthly chatbot cost examples in INR, model routing, and 7 ways to cut your AI API bill.",
        image: "/ai-ops.jpg",
        imageAlt: "AI model cost comparison for business automation",
        tags: ["AI Models", "Cost in INR", "2026 Guide"],
        date: "2026",
        readTime: "9 min read",
    },
    {
        slug: "/automate-whatsapp-customer-support-with-ai",
        badge: "WHATSAPP AI // 2026",
        title: "How to Automate WhatsApp Customer Support with AI",
        description:
            "Step-by-step guide to automating WhatsApp replies, Business App vs API, n8n/Make setup, costs in India, and mistakes to avoid.",
        image: "/ai-booking.jpg",
        imageAlt: "WhatsApp AI chatbot answering customer question",
        tags: ["WhatsApp AI", "Customer Support", "2026 Guide"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/ai-automation-cost-in-india",
        badge: "AI AUTOMATION // 2026",
        title: "AI Automation Cost in India: Complete 2026 Price Guide",
        description:
            "Real pricing for chatbots, WhatsApp automation, n8n/Make workflows, and custom AI agents in India — plus monthly costs and ROI.",
        image: "/ai-automation.jpg",
        imageAlt: "AI automation cost in India workflow diagram n8n",
        tags: ["AI Automation", "WhatsApp Bot", "2026 Guide"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/website-cost-in-india",
        badge: "PRICING GUIDE // 2026",
        title: "How Much Does a Website Cost in India? (2026 Price Guide)",
        description:
            "See real price ranges for basic, business, e-commerce, and custom websites in India — plus hidden yearly costs to watch out for.",
        image: "/business.png",
        imageAlt: "website cost in India price comparison and business website preview",
        tags: ["Website Cost", "Small Business", "2026 Guide"],
        date: "2026",
        readTime: "6 min read",
    },
];

export default function BlogsPage() {
    return (
        <main className="pt-[60px] bg-white min-h-screen">
            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Back to Home</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    blogs / guides
                </span>
            </div>

            {/* Header */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                            MATRYX BLOGS &amp; GUIDES
                        </div>
                        <h1 className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            Practical guides on websites, SaaS, AI &amp; SEO
                        </h1>
                    </div>
                    <div className="text-black/60 font-mono text-xs max-w-[300px]">
                        {"// transparent pricing, real engineering & growth notes"}
                    </div>
                </div>
            </section>

            {/* Published Articles Grid */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {publishedArticles.map((article) => (
                        <div key={article.slug} className="flex flex-col gap-3">
                            <ServiceCard
                                href={article.slug}
                                title={article.title}
                                description={article.description}
                                image={article.image}
                                imageAlt={article.imageAlt}
                                badge={article.badge}
                                tags={article.tags}
                                actionLabel="Read Full Guide"
                            />
                            <div className="flex items-center justify-between px-2 text-[11px] font-mono text-black/50">
                                <span className="inline-flex items-center gap-1">
                                    <Calendar size={12} />
                                    {article.date}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Clock size={12} />
                                    {article.readTime}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-14 rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg sm:text-xl font-bold text-black">
                            Have a project question or topic you want us to cover?
                        </h2>
                        <p className="text-sm text-black/65 mt-1">
                            Reach out directly and get practical answers for your website, app, SaaS, or automation idea.
                        </p>
                    </div>
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shrink-0"
                    >
                        <span>Contact Us</span>
                        <ArrowUpRight size={15} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
