import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { ServiceCard } from "@/components/ui/service-card";

export const metadata: Metadata = {
    title: "Blogs & Guides — Matryx Technology",
    description:
        "Practical pricing guides, web engineering breakdowns, AI automation workflows, and SEO/GEO tips from Matryx Technology.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/blogs",
    },
    openGraph: {
        title: "Blogs & Guides — Matryx Technology",
        description:
            "Practical pricing guides, web engineering breakdowns, AI automation workflows, and SEO/GEO tips from Matryx Technology.",
        url: "https://www.matryxtechnology.com/blogs",
        type: "website",
        images: [{ url: "/landing.jpg", alt: "Matryx Technology Blogs and Guides" }],
    },
};

const publishedArticles = [
    {
        slug: "/mobile-app-development-cost-india",
        badge: "MOBILE PRICING // 2027",
        title: "Mobile App Development Cost in India (2027 Guide)",
        description:
            "Realistic INR & USD app budgets across Kotlin, Flutter & React Native — plus Play Store ($25), Apple ($99/yr), backend & hidden costs.",
        image: "/hero-mobile-app-cost-india.svg",
        imageAlt: "Mobile app development cost tiers in India for 2027.",
        tags: ["Mobile Apps", "Flutter / Kotlin", "2027 Pricing"],
        date: "2027",
        readTime: "8 min read",
    },
    {
        slug: "/how-to-build-a-saas-product",
        badge: "SAAS BUILD // 2027",
        title: "How to Build a SaaS Product From Scratch (2027)",
        description:
            "Validate a narrow problem, cut v1 scope, design Postgres tenancy & Razorpay/Stripe billing, and ship your first reliable SaaS MVP in 4–7 weeks.",
        image: "/hero-how-to-build-saas.svg",
        imageAlt: "Five-phase roadmap to build a SaaS product from scratch.",
        tags: ["SaaS MVP", "Tech Stack", "Launch Plan"],
        date: "2027",
        readTime: "9 min read",
    },
    {
        slug: "/ai-agents-vs-ai-chatbots",
        badge: "AI COMPARISON // 2027",
        title: "AI Agents vs AI Chatbots: What Businesses Should Pick",
        description:
            "Honest comparison of chatbots vs agents — autonomy, failure risks, testing effort, India setup costs & four real business scenarios.",
        image: "/hero-ai-agents-vs-chatbots.svg",
        imageAlt: "Side-by-side comparison of AI chatbots versus AI agents.",
        tags: ["AI Agents", "Chatbots", "Decision Guide"],
        date: "2027",
        readTime: "7 min read",
    },
    {
        slug: "/ai-automation-for-small-business",
        badge: "PILLAR GUIDE // 2027",
        title: "AI Automation for Small Business: Complete Guide (2027)",
        description:
            "Complete hub guide covering 6 practical workflows, rules vs AI, n8n/Make/Zapier selection, 2027 costs, DPDP rules & a 7-step rollout plan.",
        image: "/hero-ai-automation-for-small-business.svg",
        imageAlt: "Six core AI automation workflows for small businesses in 2027.",
        tags: ["AI Automation", "Pillar Guide", "7-Step Plan"],
        date: "2027",
        readTime: "10 min read",
    },
    {
        slug: "/ai-lead-automation-cost",
        badge: "LEAD AUTOMATION // 2027",
        title: "AI Lead Automation Cost for Small Business (2027)",
        description:
            "Compare real INR & USD setup + monthly budgets for lead capture, CRM updates, rep routing, follow-ups & quotes — plus a 20-person example & calculator.",
        image: "/hero-ai-lead-automation-cost.svg",
        imageAlt: "AI lead automation cost tiers for small businesses in 2027.",
        tags: ["Lead Automation", "2027 Pricing", "Calculator"],
        date: "2027",
        readTime: "8 min read",
    },
    {
        slug: "/automate-pdf-invoices-to-tally",
        badge: "TALLY AUTOMATION // 2027",
        title: "Automate PDF Invoices to TallyPrime: 6-Step Guide",
        description:
            "Convert vendor PDF bills into validated Excel or Tally XML voucher batches with GSTIN/state-code checks, ledger mapping & human-review guardrails.",
        image: "/hero-pdf-invoices-to-tally.svg",
        imageAlt: "PDF invoice to TallyPrime automation workflow diagram.",
        tags: ["TallyPrime", "PDF Extraction", "GST Automation"],
        date: "2027",
        readTime: "8 min read",
    },
    {
        slug: "/whatsapp-api-pricing-india",
        badge: "WHATSAPP API // 2027 INDIA",
        title: "WhatsApp API Pricing in India (2027): Rates & Calculator",
        description:
            "Compare Meta's INR rates (₹0.8631 marketing, ₹0.115 utility/OTP, 1,000 free service replies), provider markups, 18% GST & interactive calculator.",
        image: "/hero-whatsapp-api-pricing-india.svg",
        imageAlt: "WhatsApp API pricing in India 2027 Meta INR rate card breakdown.",
        tags: ["WhatsApp API", "India Pricing", "Calculator"],
        date: "2026",
        readTime: "9 min read",
    },
    {
        slug: "/asana-vs-monday",
        badge: "SAAS // PRICING GUIDE",
        title: "Asana vs monday.com (2027): Real Yearly Seat Cost & Verdict",
        description:
            "Compare real annual checkout bills across 3, 4, 5, 6 and 10-person teams including Asana's 5-seat increments, monday buckets, AI add-ons, and a 7-step guide.",
        image: "/hero-asana-vs-monday.svg",
        imageAlt: "Asana vs monday.com 2027 seat-bracket cost comparison for small teams.",
        tags: ["Asana vs monday", "SaaS Pricing", "Seat Audit"],
        date: "2026",
        readTime: "9 min read",
    },
    {
        slug: "/domain-hosting-cost-india",
        badge: "RENEWALS // INDIA",
        title: "Domain and Hosting Costs in India: Annual Renewal Guide",
        description:
            "Compare Year-1 promo coupons vs Year-2 renewals across domains, hosting, business email seats, SSL, and backup ownership.",
        image: "/hero-domain-hosting-cost.svg",
        imageAlt: "Annual website renewal calendar for domain, hosting and related services.",
        tags: ["Domain Renewal", "Hosting", "Annual Cost"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/small-business-website-security-checklist",
        badge: "SECURITY // BASELINE",
        title: "Website Security Checklist for Small Businesses",
        description:
            "Reduce everyday website risks with named 2FA accounts, tested updates, off-site restore drills, HTTPS, and incident response.",
        image: "/hero-website-security.svg",
        imageAlt: "Website security responsibilities for business owner, developer and hosting provider.",
        tags: ["Security", "Backups", "HTTPS"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/appointment-booking-business-website",
        badge: "BOOKING // WORKFLOW",
        title: "Appointment Booking on Your Website: Options and Checklist",
        description:
            "Compare external booking links, embedded calendars, and custom Razorpay/CRM scheduling flows across speed and privacy.",
        image: "/hero-appointment-booking.svg",
        imageAlt: "Customer appointment booking journey on a business website.",
        tags: ["Appointment Booking", "Scheduling", "Clinic / CA"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/website-accessibility-checklist-small-business",
        badge: "ACCESSIBILITY // W3C WCAG",
        title: "Website Accessibility Basics: A Checklist for Small Businesses",
        description:
            "Improve usability for every visitor with keyboard Tab navigation, focus rings, semantic headings, contrast, alt text, and clear form labels.",
        image: "/hero-accessibility-basics.svg",
        imageAlt: "Accessible website form example with labels, focus indicator and clear errors.",
        tags: ["WCAG Basics", "Keyboard UX", "Accessible Forms"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/website-development-brief-template",
        badge: "SCOPING // TEMPLATE",
        title: "Website Development Brief Template for Small Businesses",
        description:
            "Copy-paste project brief covering business goals, audiences, sitemap, integrations, content ownership, references, and budget window.",
        image: "/hero-website-brief-template.svg",
        imageAlt: "Website development brief template fields for goals, pages and features.",
        tags: ["Project Brief", "Template", "Website Scoping"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/business-website-contact-options",
        badge: "CONVERSION UX // INDIA",
        title: "Website Contact Options: Form, Phone, WhatsApp or Booking?",
        description:
            "Compare website enquiry channels by buyer expectation, response time, DPDP consent rules, tracking, and operational handoff.",
        image: "/hero-contact-options.svg",
        imageAlt: "Comparison of website contact form, phone, WhatsApp and booking options.",
        tags: ["Contact Form", "WhatsApp", "Booking Link"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/local-seo-small-business-website-india",
        badge: "LOCAL SEO // INDIA",
        title: "Local SEO for Small Businesses in India: Website Basics",
        description:
            "Align website contact details, verified service areas, real proof, and your Google Business Profile cleanly without spam pages.",
        image: "/hero-local-seo-india.svg",
        imageAlt: "Local SEO basics linking a service business website and Google Business Profile.",
        tags: ["Local SEO", "GBP Sync", "India SMB"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/website-seo-checklist-before-launch",
        badge: "LAUNCH QA // SEO",
        title: "Website SEO Checklist Before Launch: The Essentials",
        description:
            "Verify unique titles, logical H1/H2 headings, crawlable anchor links, canonicals, robots.txt, and sitemap.xml before DNS cutover.",
        image: "/hero-seo-before-launch.svg",
        imageAlt: "Pre-launch website SEO checklist for titles, links and sitemap.",
        tags: ["Launch SEO", "Sitemap", "Crawlability"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/google-search-console-new-website",
        badge: "SEARCH CONSOLE // SETUP",
        title: "Google Search Console for a New Website: Setup and Checks",
        description:
            "Verify DNS domain property, submit sitemap.xml, inspect priority URLs, and read queries, impressions, and CTR reports accurately.",
        image: "/hero-search-console-setup.svg",
        imageAlt: "Google Search Console workflow for checking a newly launched website.",
        tags: ["Search Console", "Indexing", "Sitemap"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/website-speed-core-web-vitals-checklist",
        badge: "SPEED // CORE WEB VITALS",
        title: "Website Speed Checklist: Core Web Vitals and Practical Fixes",
        description:
            "Distinguish PageSpeed lab vs field data and fix heavy images, third-party widgets, font jumps, and slow server responses.",
        image: "/hero-website-speed-cwv.svg",
        imageAlt: "Website speed audit showing image, script and mobile performance checks.",
        tags: ["Core Web Vitals", "PageSpeed", "LCP / INP / CLS"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/business-website-development-timeline",
        badge: "PLANNING // TIMELINE",
        title: "How Long Does It Take to Build a Business Website?",
        description:
            "Stage-by-stage timeline from discovery and content to UI, integrations, testing, and launch — plus common bottlenecks to avoid.",
        image: "/website-timeline-hero.jpg",
        imageAlt: "Business website project timeline from brief through launch.",
        tags: ["Project Timeline", "Planning", "Launch QA"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/website-redesign-checklist",
        badge: "REBUILD // SEO CONTINUITY",
        title: "Website Redesign Checklist: Plan Before You Rebuild",
        description:
            "Preserve search equity during a rebuild with traffic audits, 1-to-1 URL redirect mapping, mobile QA, backups, and Search Console checks.",
        image: "/website-redesign-hero.jpg",
        imageAlt: "Website redesign checklist including content, URLs and testing.",
        tags: ["Redesign Plan", "301 Redirects", "SEO Safety"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/landing-page-vs-website",
        badge: "STRATEGY // FORMAT FIT",
        title: "Landing Page vs Website: Which Does Your Business Need?",
        description:
            "Compare campaign landing pages with multi-page business sites across ad traffic, SEO authority, buyer trust, and cost.",
        image: "/landing-vs-website-hero.jpg",
        imageAlt: "Wireframe comparison of a landing page and a full business website.",
        tags: ["Landing Page", "Website Scope", "Conversion"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/responsive-website-mobile-checklist",
        badge: "MOBILE UX // QA CHECKLIST",
        title: "Responsive Design Testing Checklist: 24-Point QA Guide",
        description:
            "24 interactive responsive testing checks, viewport breakpoint matrix, DevTools overflow finder, real-device browser matrix & Core Web Vitals.",
        image: "/mobile-checklist-hero.jpg",
        imageAlt: "Mobile website usability checks for navigation, forms and contact actions.",
        tags: ["Mobile UX", "Responsive QA", "Core Web Vitals"],
        date: "2026",
        readTime: "6 min read",
    },
    {
        slug: "/website-visitors-no-enquiries",
        badge: "CONVERSION // DIAGNOSTIC",
        title: "Website Gets Visitors but No Enquiries? What to Check",
        description:
            "Step-by-step enquiry funnel audit separating search intent mismatch, unclear offers, trust proof, mobile friction, and broken forms.",
        image: "/website-enquiries-hero.jpg",
        imageAlt: "Website enquiry funnel showing common points where visitors may drop off.",
        tags: ["Conversion", "Lead Funnel", "Audit"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/website-maintenance-cost-india",
        badge: "MAINTENANCE // INDIA",
        title: "How Much Does Website Maintenance Cost in India?",
        description:
            "Separate domain, hosting, licences, backups, and developer support costs — plus questions to ask before signing a website AMC.",
        image: "/website-maintenance-cost.jpg",
        imageAlt: "Website maintenance cost categories for an Indian small business website.",
        tags: ["Website Upkeep", "AMC Guide", "India"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/wordpress-vs-custom-website-india",
        badge: "PLATFORMS // COMPARISON",
        title: "WordPress vs Custom Website in India: How to Choose",
        description:
            "Compare WordPress and custom Next.js/React websites by editing workflow, custom portals, plugin maintenance, and future migrations.",
        image: "/wordpress-vs-custom-website.jpg",
        imageAlt: "Decision tree for choosing WordPress or a custom website.",
        tags: ["WordPress", "Custom Code", "Platform Choice"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/website-development-quote-checklist",
        badge: "PROPOSAL CHECK // INDIA",
        title: "Website Development Quote Checklist: What to Compare",
        description:
            "Compare proposals fairly across pages, revision rounds, content writing, integrations, testing, ownership, and exclusions.",
        image: "/website-quote-checklist.jpg",
        imageAlt: "Website development quote checklist with scope and support items.",
        tags: ["Website Quote", "Scope Check", "Buying Guide"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/freelancer-vs-agency-website-development",
        badge: "PROVIDER FIT // GUIDE",
        title: "Solo Developer vs Agency for Website Development: How to Choose",
        description:
            "Objective decision matrix comparing solo contractors, full agencies, and boutique studios on communication, continuity, and code ownership.",
        image: "/solo-vs-agency-website.jpg",
        imageAlt: "Comparison of independent developer and agency options for website projects.",
        tags: ["Provider Choice", "Decision Matrix", "Ownership"],
        date: "2026",
        readTime: "7 min read",
    },
    {
        slug: "/small-business-website-pages-india",
        badge: "PLANNING // ARCHITECTURE",
        title: "Essential Pages for a Small-Business Website in India",
        description:
            "Plan the right website sitemap for services, proof, contact, pricing clarity, FAQs, and privacy notices without bloated menus.",
        image: "/small-business-sitemap.jpg",
        imageAlt: "Example sitemap showing essential pages for a small-business website.",
        tags: ["Site Structure", "Small Business", "Planning"],
        date: "2026",
        readTime: "6 min read",
    },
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
            "25-point 2027 checklist for your business website, SEO, lead capture, WhatsApp AI automation, and Q1 2027 plan.",
        image: "/landing.jpg",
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
        image: "/custom.jpg",
        imageAlt: "DPDP compliant contact form with consent checkbox",
        tags: ["DPDP Act", "Web Forms", "AI Chatbots"],
        date: "2026",
        readTime: "10 min read",
    },
    {
        slug: "/best-ai-model-for-business-automation",
        badge: "AI MODELS // 2027",
        title: "Best AI Model for Business Automation: 2027 Cost Guide",
        description:
            "Verified Jan 2027 OpenAI (Luna/Terra/Sol/Astra) vs Claude (Haiku/Sonnet/Opus) API prices in INR, cached rates & tiered routing.",
        image: "/ai-ops.jpg",
        imageAlt: "AI model cost comparison for business automation",
        tags: ["AI Models", "Cost in INR", "2027 Guide"],
        date: "2026",
        readTime: "9 min read",
    },
    {
        slug: "/automate-whatsapp-customer-support-with-ai",
        badge: "WHATSAPP AI // 2027",
        title: "How to Automate WhatsApp Customer Support with AI",
        description:
            "Step-by-step guide to automating WhatsApp replies, Business App vs API, n8n/Make setup, costs in India, and mistakes to avoid.",
        image: "/ai-booking.jpg",
        imageAlt: "WhatsApp AI chatbot answering customer question",
        tags: ["WhatsApp AI", "Customer Support", "2027 Guide"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/ai-automation-cost-in-india",
        badge: "AI AUTOMATION // 2027",
        title: "AI Automation Cost in India: ₹8,000–₹5 Lakh+ (2027)",
        description:
            "Compare chatbots, WhatsApp, CRM and workflow automation costs in India — plus an interactive setup & monthly budget estimator.",
        image: "/ai-automation.jpg",
        imageAlt: "AI automation cost in India workflow diagram n8n",
        tags: ["AI Automation", "WhatsApp Bot", "2027 Guide"],
        date: "2026",
        readTime: "8 min read",
    },
    {
        slug: "/website-cost-in-india",
        badge: "PRICING GUIDE // 2027",
        title: "Website Development Cost in India (2027 Price Guide)",
        description:
            "See real price ranges for basic, business, e-commerce, and custom websites in India — plus hidden yearly costs to watch out for.",
        image: "/business.jpg",
        imageAlt: "website development cost in India price comparison and business website preview",
        tags: ["Website Cost", "Small Business", "2027 Guide"],
        date: "2026",
        readTime: "6 min read",
    },
];

const lightHeroSvgs = new Set([
    "/hero-website-security.svg",
    "/hero-accessibility-basics.svg",
    "/hero-local-seo-india.svg",
    "/hero-search-console-setup.svg",
]);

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
                    {publishedArticles.map((article) => {
                        const isHeroSvg = article.image.endsWith(".svg");
                        const imageBgClass = lightHeroSvgs.has(article.image)
                            ? "bg-[#FAFAFA]"
                            : "bg-[#0A0A0A]";

                        return (
                            <div key={article.slug} className="flex flex-col gap-3">
                                <ServiceCard
                                    href={article.slug}
                                    title={article.title}
                                    description={article.description}
                                    image={article.image}
                                    imageAlt={article.imageAlt}
                                    imageFit={isHeroSvg ? "contain" : "cover"}
                                    imageAspectClass="aspect-[16/9]"
                                    imageBgClass={imageBgClass}
                                    badge={article.badge}
                                    badgePlacement="body"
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
                        );
                    })}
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
