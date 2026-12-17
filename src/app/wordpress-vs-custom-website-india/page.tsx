import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { WebsiteScopeEstimator } from "@/components/blog/tools/WebsiteScopeEstimator";

export const metadata: Metadata = {
    title: "WordPress vs Custom Next.js Website: 5 Decision Factors (India)",
    description:
        "Compare WordPress vs custom Next.js websites in India across 5 factors: editing ease, plugin security upkeep, portals, speed, and 2-year total cost.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/wordpress-vs-custom-website-india",
    },
    openGraph: {
        title: "WordPress vs Custom Website in India: How to Choose",
        description:
            "Compare WordPress and custom websites by editing needs, integrations, ownership, ongoing upkeep and project scope before choosing a platform.",
        url: "https://www.matryxtechnology.com/wordpress-vs-custom-website-india",
        type: "article",
        images: [
            {
                url: "/wordpress-vs-custom-website.jpg",
                alt: "Decision tree for choosing WordPress or a custom website.",
            },
        ],
    },
};

const platformComparison = [
    {
        dimension: "Non-Technical Day-to-Day Edits",
        wordpress: "Built-in visual block editor lets team members add posts or tweak pages with minimal onboarding.",
        custom: "Editable when paired with a headless CMS or markdown workflow; pure static code edits require developer commits.",
    },
    {
        dimension: "Custom Workflows & Portals",
        wordpress: "Relies on third-party plugins; heavy custom logic or multi-role portals can become fragile.",
        custom: "Tailored databases, user dashboards, role permissions, and API workflows built cleanly without plugin clutter.",
    },
    {
        dimension: "Ongoing Maintenance",
        wordpress: "Requires regular core, theme, and plugin patching plus backup hygiene to prevent conflicts.",
        custom: "Fewer runtime moving parts on static/Next.js builds; updates center on Node/framework packages.",
    },
    {
        dimension: "Performance Control",
        wordpress: "Fast when carefully tuned and stripped of bloated page builders, though plugin overhead adds weight easily.",
        custom: "Fine-grained control over image optimization, JavaScript bundle size, caching, and script loading.",
    },
    {
        dimension: "Future Migration Flexibility",
        wordpress: "Well-supported database/XML exports, though heavy visual page-builder shortcodes complicate clean migrations.",
        custom: "Clean React/TypeScript components and structured APIs migrate straightforwardly across hosts (Vercel, VPS, cloud).",
    },
];

const scenarios = [
    {
        scenario: "Content-Heavy Blog or Frequent Non-Tech Publishing",
        fit: "WordPress or Headless CMS",
        reason: "If a marketing team publishes multiple drafts weekly with editorial roles and categories without developer help, CMS tooling saves friction.",
    },
    {
        scenario: "Service Business Website or Focused Lead Generation",
        fit: "Either (Depending on Team Workflow)",
        reason: "WordPress suits teams editing offers internally; custom Next.js/React builds suit businesses prioritizing crisp speed, low upkeep, and tailored UI.",
    },
    {
        scenario: "Custom Web Portal, Booking Flow, or SaaS Features",
        fit: "Custom Website (e.g., Next.js / React)",
        reason: "Once your site needs client logins, custom pricing calculators, CRM sync, or complex API workflows, custom code avoids brittle plugin workarounds.",
    },
    {
        scenario: "Multilingual or Regional Expansion",
        fit: "Structured CMS or Localized Custom Routing",
        reason: "Both support multiple languages cleanly when planned before launch; custom frameworks handle programmatic routing nicely while WordPress offers mature translation plugins.",
    },
];

const faqs = [
    {
        q: "Is WordPress always cheaper than a custom website in India?",
        a: "Initial setup for a standard WordPress theme site is often lower, though paid plugins, heavy security/backup care, or performance tuning add recurring expenses over time. Compare both build cost and 2-year maintenance before deciding.",
    },
    {
        q: "Is a custom-coded Next.js website automatically faster than WordPress?",
        a: "No single platform guarantees speed on its own. Poorly optimized images or excessive third-party tracking scripts will slow down a custom site too, while a lean, well-cached WordPress site can perform very cleanly.",
    },
    {
        q: "Can we have easy content editing on a custom website?",
        a: "Yes. Custom sites built with React/Next.js can connect to a headless CMS or structured dashboard so your team edits blog posts and pricing safely without touching code.",
    },
    {
        q: "Which option gives better source code and ownership?",
        a: "Both options give full ownership when your business controls the domain registrar, hosting account, database, and Git repository or administrator credentials.",
    },
    {
        q: "When should an Indian small business switch from WordPress to Next.js?",
        a: "Consider migrating when plugin conflicts slow down mobile Core Web Vitals, third-party themes block UI customization, or you are adding custom booking portals, SaaS dashboards, or CRM APIs.",
    },
];

const platformSteps = [
    "Audit who updates your offers and blog weekly (marketers vs. quarterly developer updates).",
    "List every custom feature: client logins, calculators, Razorpay checkout, or WhatsApp CRM triggers.",
    "Compare 24-month ownership cost (build price + WordPress plugin licences/AMCs vs. Next.js edge hosting).",
    "Review official documentation (WordPress Block Editor vs. Next.js + Headless CMS) for editor ergonomics.",
    "Verify clean source repository, database export, and registrar ownership before starting.",
];

const platformMistakes = [
    {
        mistake: "Installing 20+ heavy WordPress page-builder and slider plugins on budget shared hosting",
        example: "A school site took 6+ seconds to load on mobile 4G due to overlapping plugin scripts and uncached database queries.",
    },
    {
        mistake: "Building pure static hardcoded React pages when the marketing team posts daily",
        example: "Without connecting a headless CMS or MDX workflow, non-technical marketers waited days on developers for minor blog edits.",
    },
    {
        mistake: "Skipping 301 redirect mapping during a WordPress-to-custom migration",
        example: "Changing page URLs without 1-to-1 redirects caused indexed service keywords to drop until redirects were restored.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "WordPress vs Custom Next.js Website in India: 5 Factors Before You Choose",
            description:
                "Compare WordPress vs custom Next.js websites in India across 5 factors: editing ease, plugin security upkeep, portals, speed, and 2-year total cost.",
            image: "https://www.matryxtechnology.com/wordpress-vs-custom-website.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/wordpress-vs-custom-website-india",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "WordPress vs Custom Website India", item: "https://www.matryxtechnology.com/wordpress-vs-custom-website-india" },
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

export default function WordPressVsCustomWebsitePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20WordPress%20vs%20Custom%20Website%20guide%20and%20want%20help%20choosing%20the%20right%20stack.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / wordpress-vs-custom-website-india</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">PLATFORM DECISION // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        WordPress vs Custom Website in India: 5 Factors to Choose the Right Platform
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>8 min read · Platform comparison</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                        <Image
                            src="/wordpress-vs-custom-website.jpg"
                            alt="Decision tree for choosing WordPress or a custom website."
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
                        summary="Choose WordPress (or a headless CMS) when non-technical staff publish multiple articles weekly without developer involvement. Choose a custom Next.js and React build when mobile speed, clean custom UI, SaaS dashboards, custom booking portals, and minimal plugin security maintenance matter most over a 2–3 year window. Both options retain 100% ownership when registered under your company email."
                        metrics={[
                            { label: "Content Publishing", value: "WordPress / Headless CMS" },
                            { label: "Custom Portals & Speed", value: "Next.js / React" },
                            { label: "Decision Horizon", value: "Compare 2-Yr Upkeep" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why platform arguments confuse small-business owners
                        </h2>
                        <p>
                            Choosing between a <strong>WordPress vs custom website in India</strong> is rarely about which technology is &ldquo;good&rdquo; or &ldquo;bad.&rdquo; WordPress shops dismiss custom code as hard to edit, while code agencies dismiss WordPress as bloated — leaving business owners caught in the middle.
                        </p>
                        <p>
                            The right decision depends on who updates content each week, whether you need custom portals or APIs, and what ongoing maintenance your team wants to own.
                        </p>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2.5">
                            <h2 className="text-xl font-extrabold text-black">What is a WordPress website?</h2>
                            <p className="text-sm text-black/75">
                                WordPress is an open-source content management system (CMS) built in PHP and MySQL. It provides an admin dashboard for publishing pages, blog articles, media, and e-commerce catalogs via themes and plugins documented in{" "}
                                <a href="https://wordpress.org/documentation/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                    official WordPress documentation
                                </a>
                                .
                            </p>
                        </div>
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2.5">
                            <h2 className="text-xl font-extrabold text-black">What is a custom website?</h2>
                            <p className="text-sm text-black/75">
                                A custom website is engineered directly using modern web frameworks — such as{" "}
                                <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                    Next.js
                                </a>
                                , React, and TypeScript — tailored to exact layouts, portals, databases, and optional headless CMS connections without relying on bulky generic themes.
                            </p>
                        </div>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Compare editing, features &amp; ongoing upkeep (5 criteria + sources)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Factor</th>
                                        <th className="p-4 font-bold">WordPress</th>
                                        <th className="p-4 font-bold">Custom Website (e.g., Next.js + CMS)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {platformComparison.map((row) => (
                                        <tr key={row.dimension} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.dimension}</td>
                                            <td className="p-4 text-black/75">{row.wordpress}</td>
                                            <td className="p-4 text-black/75">{row.custom}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Which option fits common business scenarios?
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {scenarios.map((item) => (
                                <div key={item.scenario} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2 text-sm">
                                    <div className="font-mono text-xs font-bold text-[#ff6b00] uppercase">{item.fit}</div>
                                    <h3 className="text-base font-bold text-black">{item.scenario}</h3>
                                    <p className="text-black/75 leading-relaxed">{item.reason}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            For example, at Matryx Technology we build sites using Next.js, React, Tailwind CSS, and CMS options when appropriate — choosing between custom components and managed CMS layers based strictly on the client&apos;s workflow rather than forcing one template on every business.
                        </p>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Questions to answer before choosing
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Will non-technical staff publish new pages every week, or do offers only change quarterly?",
                                "Does the site need custom portals, API integrations, dashboards, or automated lead routing?",
                                "Who is responsible for monthly plugin updates and backups if you choose a traditional CMS?",
                                "Have you compared both initial build pricing and 2-year maintenance costs?",
                            ].map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{q}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to select your website stack
                        </h2>
                        <ol className="space-y-3">
                            {platformSteps.map((step, i) => (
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
                            3 common WordPress vs custom build mistakes
                        </h2>
                        <div className="space-y-3">
                            {platformMistakes.map((item) => (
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

                    <WebsiteScopeEstimator />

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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; SOURCES</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/website-maintenance-cost-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Maintenance Cost in India →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                            <a href="https://wordpress.org/documentation/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">WordPress Documentation ↗</a>
                            <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Next.js Documentation ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our WordPress vs Next.js Decision Matrix"
                        bonusDescription="Get our email scorecard comparing 24-month WordPress plugin upkeep vs custom Next.js stack costs and handover items."
                        bonusSummaryText="WordPress vs Custom Summary: Pick WordPress/Headless CMS for frequent non-tech publishing; pick custom Next.js/React for mobile speed, portals, SaaS dashboards, and lower plugin overhead. Always verify direct domain/Git control."
                        guideUrl="https://www.matryxtechnology.com/wordpress-vs-custom-website-india"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="pricing" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
