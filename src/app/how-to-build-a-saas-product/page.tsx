import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump, type QuickJumpItem } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";

const PAGE_URL = "https://www.matryxtechnology.com/how-to-build-a-saas-product";

export const metadata: Metadata = {
    title: "How to Build a SaaS Product From Scratch (2027 Guide)",
    description:
        "Practical step-by-step guide on how to build a SaaS product: picking a narrow problem, database auth & billing, shipping v1 fast, and launch checks.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "How to Build a SaaS Product From Scratch (2027 Builder Guide)",
        description:
            "Real engineering steps to go from a SaaS idea to paying customers — validation, cutting v1 bloat, multi-tenant auth, Razorpay/Stripe billing, and launch.",
        url: PAGE_URL,
        type: "article",
        images: [
            {
                url: "/og-how-to-build-saas.jpg",
                width: 1200,
                height: 630,
                alt: "Five phases to build a SaaS product from scratch",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "How to Build a SaaS Product From Scratch (2027 Guide)",
        description:
            "Validate a narrow problem, wire auth + Postgres + billing cleanly, skip microservices early, and ship a reliable SaaS v1 in 4–7 weeks.",
        images: ["/og-how-to-build-saas.jpg"],
    },
};

const quickJumpItems: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#validate", label: "Validate First" },
    { href: "#phases", label: "7 Build Steps" },
    { href: "#stack", label: "Boring Stack" },
    { href: "#mistakes", label: "Common Traps" },
    { href: "#costs", label: "Budget & Time" },
    { href: "#faq", label: "FAQs" },
];

const buildPhases = [
    {
        step: "01",
        title: "Write down one expensive recurring problem",
        detail: "Skip broad ideas like 'an all-in-one CRM.' Talk to 10–15 potential buyers who already patch the issue with messy Excel sheets, WhatsApp groups, or emails. Ask what they already paid for or how many hours it burns weekly.",
    },
    {
        step: "02",
        title: "Sell the ugly version on a whiteboard or Figma",
        detail: "Sketch 4–6 screens covering only the main job. If nobody agrees to test a beta (or pay a small founding fee) after seeing the workflow, changing font colors won't fix demand.",
    },
    {
        step: "03",
        title: "Design database tenancy & permissions on day one",
        detail: "Even for a lean MVP, put an organization_id / workspace_id column on every user-owned table and enforce row-level access checks from the start. Retrofitting multi-tenancy after real customers join is painful.",
    },
    {
        step: "04",
        title: "Pick a boring, well-supported stack",
        detail: "Next.js + TypeScript + PostgreSQL + managed auth (Supabase/Clerk/Auth.js) ships faster and is far easier to hire for than custom microservices or experimental frameworks.",
    },
    {
        step: "05",
        title: "Wire billing, GST/invoices & webhooks carefully",
        detail: "Use Stripe for global subscriptions or Razorpay for Indian INR/UPI recurring plans. Always treat verified payment webhooks (not client redirect URLs) as the source of truth for activating paid accounts.",
    },
    {
        step: "06",
        title: "Add the unsexy reliability basics before beta",
        detail: "Set up automated daily DB backups, error alerts (Sentry or email logs), rate limiting on public endpoints, privacy/data-deletion controls, and transactional emails (welcome, password reset, receipt).",
    },
    {
        step: "07",
        title: "Onboard 5 real users manually & watch where they stop",
        detail: "Sit on a screen-share call with your first users instead of launching straight to Product Hunt. Fix confusing buttons, slow queries, and broken empty states before spending a rupee on ads.",
    },
];

const boringStack = [
    { layer: "Frontend & API", choice: "Next.js + TypeScript + Tailwind", why: "One repo, SSR/SEO marketing pages + authenticated app together" },
    { layer: "Database", choice: "PostgreSQL (Supabase / Neon / RDS)", why: "Relational integrity, row-level security, painless reporting" },
    { layer: "Auth & Roles", choice: "Managed Auth / RBAC", why: "Email magic links, Google login, password resets without rolling crypto" },
    { layer: "Billing", choice: "Razorpay (India) / Stripe (Global)", why: "Subscription webhooks, receipts, dunning & tax support" },
    { layer: "Hosting & Logs", choice: "Vercel / Managed VPS + backups", why: "Fast deploys, SSL, simple rollback when a release breaks" },
];

const traps = [
    {
        mistake: "Building mobile apps, dark mode, and 12 settings pages before user #1",
        example: "A web-first SaaS MVP lets you patch bugs in 5 minutes instead of waiting on App Store reviews while you're still figuring out what customers actually use.",
    },
    {
        mistake: "Splitting a 3-table MVP into microservices",
        example: "You don't need Kafka, Kubernetes, or four separate repos at 20 customers. A clean modular monolith on Postgres handles tens of thousands of rows effortlessly.",
    },
    {
        mistake: "Leaving code, domain, or payment keys inside an agency's personal account",
        example: "Always register GitHub, domain, DB, Vercel, and Stripe/Razorpay under your own company email right from kickoff — see our handover checklist below.",
    },
];

const faqs = [
    {
        q: "How long does it take to build a working SaaS MVP from scratch?",
        a: "A tightly scoped validation MVP (login, core database flow, primary dashboard, and deployment) usually takes 3 to 4 weeks. A revenue-ready version with customer + admin roles, subscriptions, webhooks, and email notifications typically takes 4 to 7 weeks.",
    },
    {
        q: "How much does it cost to build a SaaS product in India?",
        a: "Simple validation MVPs generally start around ₹60,000–₹1,50,000 ($900–$2,200). Full B2B MVPs with billing and role permissions usually land between ₹1,50,000–₹3,50,000 ($2,200–$4,800), while larger multi-role or AI-heavy builds go higher.",
    },
    {
        q: "Should I build a web app or a mobile app first for a SaaS idea?",
        a: "For most B2B and workflow SaaS products, build a responsive web app first. Updating code takes minutes, buyers can test links straight from email/WhatsApp, and you only spend on Flutter/React Native once retention is proven.",
    },
    {
        q: "Razorpay or Stripe — which billing provider works better from India?",
        a: "Use Razorpay for Indian INR customers paying via UPI, cards, or netbanking. For international USD/EUR customers, Stripe (when your entity qualifies) or Merchant-of-Record options handle global tax compliance more smoothly.",
    },
    {
        q: "Do I need DPDP compliance or deletion routes in v1?",
        a: "Yes — adding clean consent timestamps, a privacy notice, and an account-deletion endpoint takes a couple of hours in v1 versus days of untangling foreign-key bugs later before India's May 2027 DPDP enforcement.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How to Build a SaaS Product From Scratch (2027 Guide)",
            description:
                "Practical step-by-step guide on how to build a SaaS product: picking a narrow problem, database auth & billing, shipping v1 fast, and launch checks.",
            image: "https://www.matryxtechnology.com/og-how-to-build-saas.jpg",
            author: { "@type": "Person", name: "Nashit Ansari", url: "https://www.matryxtechnology.com/about" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2027-01-01",
            dateModified: "2027-01-01",
            mainEntityOfPage: PAGE_URL,
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "How to Build a SaaS Product", item: PAGE_URL },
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

export default function HowToBuildSaasProductPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20have%20a%20SaaS%20idea%20and%20want%20to%20scope%20a%20lean%20v1%20MVP%20timeline%20and%20budget.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / how-to-build-a-saas-product
                </span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        SAAS ENGINEERING // 2027 BUILDER GUIDE
                    </div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        How to Build a SaaS Product From Scratch (2027 Guide)
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>Published Jan 1, 2027</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>9 min read</span></span>
                    </div>

                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/10 bg-[#0A0A0A]">
                        <Image
                            src="/hero-how-to-build-saas.svg"
                            alt="Five-phase roadmap to build a SaaS product from scratch"
                            fill
                            priority
                            unoptimized
                            className="object-contain"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[840px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="To build a SaaS product from scratch without burning months, solve one narrow workflow people already struggle with manually. Talk to 10–15 buyers first, sketch 4–6 screens covering only the core job, design PostgreSQL multi-tenant permissions on day one, ship with a boring stack (Next.js + Postgres + managed auth + Stripe or Razorpay webhooks), add backups and error alerts, then onboard your first 5 users manually. Realistic MVP timelines run 4–7 weeks."
                        metrics={[
                            { label: "Typical MVP Build", value: "4 – 7 Weeks" },
                            { label: "India MVP Budget", value: "₹60k – ₹3.5L" },
                            { label: "First Platform", value: "Web App First" },
                        ]}
                    />

                    <BlogQuickJump items={quickJumpItems} />

                    <section id="validate" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why most first-time SaaS builds stall before customer #1
                        </h2>
                        <p>
                            Most founders don&apos;t fail because of bad code — they spend four months building an
                            admin panel, referral credits, and custom chart themes for a product nobody asked to pay
                            for. When we built our Car Services SaaS platform at Matryx, every useful feature came from
                            watching real shop bookings and daily work — not guessing inside a roadmap doc.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before writing a line of code, also check whether a commercial off-the-shelf tool already
                            solves 90% of the pain (for instance, our{" "}
                            <Link href="/asana-vs-monday" className="text-[#ff6b00] underline font-semibold">
                                Asana vs monday.com real seat cost breakdown
                            </Link>{" "}
                            shows when buying beats building). If your problem really needs custom software, here is
                            the clean build path.
                        </p>
                    </section>

                    <section id="phases" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            7 steps to go from idea to live SaaS product
                        </h2>
                        <div className="space-y-3">
                            {buildPhases.map((item) => (
                                <div key={item.step} className="rounded-xl border border-black/10 bg-white p-5 flex items-start gap-4">
                                    <span className="font-mono text-xs font-extrabold text-[#ff6b00] bg-[#ff6b00]/10 px-2.5 py-1 rounded shrink-0 mt-0.5">
                                        {item.step}
                                    </span>
                                    <div>
                                        <h3 className="text-base font-bold text-black">{item.title}</h3>
                                        <p className="text-sm text-black/75 mt-1 leading-relaxed">{item.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="stack" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            A boring SaaS tech stack that actually ships
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Layer</th>
                                        <th className="p-4">Practical Default</th>
                                        <th className="p-4">Why It Works for v1</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {boringStack.map((row) => (
                                        <tr key={row.layer} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black whitespace-nowrap">{row.layer}</td>
                                            <td className="p-4 font-semibold text-[#ff6b00]">{row.choice}</td>
                                            <td className="p-4 text-black/75">{row.why}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-black/65">
                            Core documentation:{" "}
                            <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Next.js Docs
                            </a>
                            ,{" "}
                            <a href="https://supabase.com/docs" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Supabase Docs
                            </a>
                            ,{" "}
                            <a href="https://razorpay.com/docs/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Razorpay Docs
                            </a>
                            , and{" "}
                            <a href="https://stripe.com/docs" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Stripe Docs
                            </a>
                            .
                        </p>
                    </section>

                    <section id="mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common SaaS MVP traps
                        </h2>
                        <div className="space-y-3">
                            {traps.map((item) => (
                                <div key={item.mistake} className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5">
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            Review our{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                ownership &amp; handover checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP Act compliance checklist
                            </Link>{" "}
                            before letting external teams touch production keys.
                        </p>
                    </section>

                    <section id="costs" className="scroll-mt-24 rounded-xl border border-black/15 bg-neutral-50/80 p-6 space-y-3">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                            Realistic budget &amp; scoping help
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            See detailed INR &amp; USD ranges across validation MVPs, B2B subscriptions, and AI-powered
                            SaaS products in our{" "}
                            <Link href="/saas-mvp-development-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                SaaS MVP Development Cost in India guide
                            </Link>
                            . Want direct engineering help turning your brief into a live product? Visit our{" "}
                            <Link href="/services/saas" className="text-[#ff6b00] underline font-semibold">
                                SaaS Development Services
                            </Link>{" "}
                            page.
                        </p>
                    </section>

                    <section id="faq" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Frequently asked questions</h2>
                        {faqs.map((faq) => (
                            <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Lean SaaS MVP Scoping Sheet"
                        bonusDescription="10-line scope template covering tenancy, roles, billing webhooks, backup cadence, and what to cut from v1."
                        bonusSummaryText="SaaS MVP Blueprint: 1) Talk to 10–15 buyers first 2) Cut v1 to 1 job (4–6 screens) 3) Put workspace_id + RBAC in Postgres day 1 4) Verify Stripe/Razorpay webhooks server-side 5) Add backups, alerts & DPDP deletion route 6) Onboard first 5 users live."
                        guideUrl={PAGE_URL}
                        whatsappHref={whatsappHref}
                        defaultFocus="SaaS Product / MVP"
                    />

                    <BlogDisclaimer type="pricing" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
