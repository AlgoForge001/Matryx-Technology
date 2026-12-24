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
    title: "Website Maintenance Cost & Charges in India (2027 Guide)",
    description:
        "Compare website maintenance cost and charges in India: ₹4,000–₹15,000/yr renewals, ₹2,000–₹8,000+/mo care plans, and 6 recurring items.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-maintenance-cost-india",
    },
    openGraph: {
        title: "Website Maintenance Cost & Charges in India (2027)",
        description:
            "Real rupee ranges for website maintenance cost and charges in India: annual renewals, monthly care plans, backups, and what to check before signing an AMC.",
        url: "https://www.matryxtechnology.com/website-maintenance-cost-india",
        type: "article",
        images: [
            {
                url: "/website-maintenance-cost.jpg",
                alt: "Website maintenance cost categories for an Indian small business website.",
            },
        ],
    },
};

const recurringCostMatrix = [
    {
        category: "Domain Name Renewal",
        billedBy: "Domain registrar (GoDaddy, Namecheap, Porkbun, etc.)",
        frequency: "Annual",
        covers: "Keeping ownership of your .com / .in web address active.",
    },
    {
        category: "Website & Email Hosting",
        billedBy: "Hosting provider / Cloud platform (Hostinger, Vercel, AWS)",
        frequency: "Monthly or Annual",
        covers: "Server uptime, bandwidth, TLS/SSL certificates, and business email boxes if bundled.",
    },
    {
        category: "Paid Plugins, Themes & Third-Party APIs",
        billedBy: "Software vendors / SaaS providers",
        frequency: "Annual or Usage-based",
        covers: "Form builders, CRM connectors, paid fonts, stock licences, or transactional email APIs.",
    },
    {
        category: "Software, CMS & Dependency Updates",
        billedBy: "Development partner or internal team",
        frequency: "Monthly or Quarterly",
        covers: "WordPress core/plugin updates or Next.js/npm security patches tested safely before live deployment.",
    },
    {
        category: "Automated Backups & Restore Checks",
        billedBy: "Host or maintenance retainer",
        frequency: "Daily / Weekly",
        covers: "Off-site file and database snapshots plus periodic test restores.",
    },
    {
        category: "Content, Pricing & Offer Edits",
        billedBy: "Maintenance retainer or per-request billing",
        frequency: "As needed",
        covers: "Swapping photos, updating service pricing, publishing blog posts, or updating team profiles.",
    },
];

const costFactors = [
    {
        title: "Platform & Stack Complexity",
        detail: "A static Next.js marketing site needs far less routine patching than a WordPress site running 18 third-party plugins, or a custom SaaS portal with databases and webhooks.",
    },
    {
        title: "Update Frequency",
        detail: "If your pricing tables, offers, photos, or landing pages change weekly, you will need ongoing editorial hours built into your plan.",
    },
    {
        title: "Integrations & Forms",
        detail: "Sites wired into Razorpay, CRM pipelines, WhatsApp Business API, or email automation require active webhook monitoring and log checks.",
    },
    {
        title: "Response-Time Expectations",
        detail: "Ad-hoc business-hours support differs significantly from guaranteed same-day emergency recovery for mission-critical e-commerce stores.",
    },
];

const amcQuestions = [
    "Does the monthly or annual fee cover domain, hosting, and paid plugin renewals — or are those billed directly to our company card?",
    "How many hours or pages of content edits per month are included before extra hourly charges apply?",
    "Are security updates tested on a staging copy first, or run directly on the live production website?",
    "Where are off-site backups stored, and how quickly can the site be restored if an update breaks a layout?",
    "What is the agreed response time for urgent downtime vs. minor text or image requests?",
    "If we stop the Annual Maintenance Contract (AMC), do we retain 100% access to our domain, hosting, and source repository?",
];

const faqs = [
    {
        q: "What is included in a standard website maintenance plan in India?",
        a: "Most structured plans cover routine software or dependency updates, automated backups, uptime/SSL monitoring, minor content or photo changes, and bug fixes for existing features. Domain/hosting renewals and new feature builds are often billed separately unless explicitly bundled.",
    },
    {
        q: "Why do website maintenance charges vary so much between quotes?",
        a: "Low quotes sometimes only cover basic hosting renewal without backups or support hours. Higher retainers usually include guaranteed turnaround SLAs, staging testing before updates, CRM/API monitoring, and monthly content updates.",
    },
    {
        q: "Is an Annual Maintenance Contract (AMC) mandatory after launch?",
        a: "No. If your team owns the domain, hosting, and repository or CMS login, you can choose pay-as-you-go support for occasional updates or handle simple edits in-house while keeping automated host backups active.",
    },
    {
        q: "What is the difference between website build cost and recurring upkeep?",
        a: "Website development is a one-time project cost to design, code, and launch your pages. Maintenance covers ongoing renewals, security patches, backups, and post-launch content/technical adjustments over the year.",
    },
    {
        q: "How can we keep maintenance costs predictable?",
        a: "Pay for domain and hosting directly in your business accounts, avoid installing unnecessary plugins, keep a clean modern stack, and clarify exact support inclusions in writing at handover.",
    },
];

const maintenanceSteps = [
    "Audit all current renewals (domain, hosting, paid plugins, email workspace) into one company spreadsheet.",
    "Verify your business email is primary owner at the registrar and host before evaluating any AMC.",
    "Ask your developer whether plugin/npm security updates run on staging first before hitting production.",
    "Set up automated off-site backups and confirm a test restore works smoothly.",
    "Choose ad-hoc support for low-edit static Next.js sites or a scoped monthly retainer only if updates are weekly.",
];

const maintenanceMistakes = [
    {
        mistake: "Paying a ₹3,000/month retainer for a static 5-page site that rarely changes",
        example: "A CA firm paid ₹36,000/year for maintenance when only two service lines changed all year — ad-hoc edits plus host backups would have cost a fraction.",
    },
    {
        mistake: "Assuming hosting backups are separate from the live server",
        example: "When an unpatched plugin broke a store's database, the local backup inside the same cPanel folder was corrupted too.",
    },
    {
        mistake: "Mixing infrastructure renewals inside a bundled agency bill",
        example: "Leaving a retainer later got delayed because domain and mail invoices were paid through the vendor's personal card.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Maintenance Cost in India: 6 Recurring Items & AMC Guide",
            description:
                "Understand what website maintenance in India covers across 6 recurring categories, avoid bloated AMCs, and follow 5 steps to keep site ownership.",
            image: "https://www.matryxtechnology.com/website-maintenance-cost.jpg",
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
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-maintenance-cost-india",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.matryxtechnology.com",
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Blogs & Guides",
                    item: "https://www.matryxtechnology.com/blogs",
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "Website Maintenance Cost in India",
                    item: "https://www.matryxtechnology.com/website-maintenance-cost-india",
                },
            ],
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

export default function WebsiteMaintenanceCostIndiaPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Maintenance%20Cost%20guide%20and%20want%20to%20discuss%20support%20or%20updates%20for%20our%20website.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / website-maintenance-cost-india
                </span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        OWNERSHIP &amp; BUDGETING // INDIA WEBSITE GUIDE
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Maintenance Cost &amp; Charges in India (2027): 6 Items &amp; AMC Guide
                    </h1>

                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5">
                            <User size={14} className="text-[#ff6b00]" />
                            <span>Nashit Ansari · Matryx Technology</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#ff6b00]" />
                            <span>December 2026</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-[#ff6b00]" />
                            <span>7 min read · Upkeep &amp; AMC breakdown</span>
                        </span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/website-maintenance-cost.jpg"
                            alt="Website maintenance cost categories for an Indian small business website."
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
                        summary="Typical website maintenance charges in India range from ₹4,000–₹15,000/year for essential infrastructure renewals (domain, hosting, SSL, and email seats paid directly to providers) plus optional developer care: pay-as-you-go edits for static Next.js sites (₹0–₹1,500/mo averaged) versus ₹2,000–₹8,000+/month for active WordPress, plugin-heavy, or e-commerce sites needing staging-tested updates and off-site backups."
                        metrics={[
                            { label: "Annual Infra Renewals", value: "₹4,000 – ₹15,000 / yr" },
                            { label: "Static Next.js Upkeep", value: "₹0 – ₹1,500 / mo avg" },
                            { label: "Active WP / Store Care", value: "₹2,000 – ₹8,000+ / mo" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why businesses end up overpaying for vague website AMCs
                        </h2>
                        <p>
                            Once a business website launches, the initial build expense stops — yet many owners receive confusing Annual Maintenance Contract (AMC) quotes without knowing what is actually renewing or changing.
                        </p>
                        <p>
                            The smarter approach is separating direct provider renewals (domain registrar and cloud/shared hosts) from developer maintenance hours. (Still budgeting a fresh build? See our{" "}
                            <Link href="/website-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                website development cost in India guide
                            </Link>
                            .)
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What does website maintenance include?
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            &ldquo;Maintenance&rdquo; is often used as an umbrella word by agencies. In practice, it splits into four distinct buckets: infrastructure renewals, security patching, backup reliability, and content/feature edits.
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Website maintenance charges &amp; recurring costs (6 categories)
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Use the comparison framework below to map each recurring website cost and check who bills your company directly:
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Cost Category</th>
                                        <th className="p-4 font-bold">Who Usually Bills It</th>
                                        <th className="p-4 font-bold">Billing Cycle</th>
                                        <th className="p-4 font-bold">What It Covers</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recurringCostMatrix.map((row) => (
                                        <tr key={row.category} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.category}</td>
                                            <td className="p-4 text-black/80">{row.billedBy}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-bold whitespace-nowrap">
                                                {row.frequency}
                                            </td>
                                            <td className="p-4 text-black/75">{row.covers}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <p className="text-xs sm:text-sm text-black/70">
                            Sources &amp; Ownership Standard: Recurring technical upkeep taxonomy per Matryx Technology project maintenance audits; patching/staging practices per{" "}
                            <a href="https://owasp.org/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                OWASP security principles
                            </a>
                            . Review your{" "}
                            <Link
                                href="/website-handover-checklist-india"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                website ownership checklist
                            </Link>{" "}
                            before signing any support retainer.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What changes the support price?
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {costFactors.map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2 text-sm"
                                >
                                    <h3 className="text-base font-bold text-black">{item.title}</h3>
                                    <p className="text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Website maintenance plan comparison checklist
                        </h2>
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3 text-sm sm:text-base">
                            <p className="text-black/80">
                                When comparing monthly support retainers vs. pay-as-you-go billing, verify whether your setup is better served by:
                            </p>
                            <ul className="space-y-2.5">
                                <li className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span><strong>Direct Owner Infrastructure + Ad-Hoc Developer Support:</strong> Ideal for modern static or Next.js marketing websites where edits happen quarterly and automated cloud backups run continuously.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span><strong>Scheduled Monthly Care Retainer:</strong> Helpful for CMS/WordPress sites with multiple plugins, active campaign landing pages, e-commerce catalogs, or frequent content publishing.</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-white p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Questions to ask before paying for an AMC
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {amcQuestions.map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{q}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to control website upkeep costs
                        </h2>
                        <ol className="space-y-3">
                            {maintenanceSteps.map((step, i) => (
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
                            3 common website AMC &amp; backup mistakes
                        </h2>
                        <div className="space-y-3">
                            {maintenanceMistakes.map((item) => (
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

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                            RELATED READING
                        </div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link
                                href="/domain-hosting-cost-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Domain &amp; Hosting Annual Cost Guide →
                            </Link>
                            <Link
                                href="/small-business-website-security-checklist"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website Security Checklist →
                            </Link>
                            <Link
                                href="/website-cost-in-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website Development Cost in India →
                            </Link>
                            <Link
                                href="/website-handover-checklist-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Website Handover &amp; Ownership Checklist →
                            </Link>
                            <Link
                                href="/wordpress-vs-custom-website-india"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                WordPress vs Custom Website in India →
                            </Link>
                            <Link
                                href="/services/websites"
                                className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                            >
                                Matryx Website Development Services →
                            </Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 6-Question Website AMC Audit Checklist"
                        bonusDescription="Get our email copy of the exact ownership & AMC verification questions to send before paying any annual maintenance invoice."
                        bonusSummaryText="Website Maintenance Audit Questions: 1) Direct billing for domain/host? 2) Monthly edit hours defined? 3) Staging tests before live updates? 4) Off-site backups + restore test? 5) Downtime response SLA? 6) Clean exit with full repo/admin control?"
                        guideUrl="https://www.matryxtechnology.com/website-maintenance-cost-india"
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
