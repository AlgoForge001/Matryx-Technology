import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Maintenance Cost in India: What to Budget For",
    description:
        "See what website maintenance in India may include, which costs recur, and what to check before choosing a support plan for your business site.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-maintenance-cost-india",
    },
    openGraph: {
        title: "Website Maintenance Cost in India: What to Budget For",
        description:
            "See what website maintenance in India may include, which costs recur, and what to check before choosing a support plan for your business site.",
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

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How Much Does Website Maintenance Cost in India?",
            description:
                "See what website maintenance in India may include, which costs recur, and what to check before choosing a support plan for your business site.",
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
            dateModified: "2026-12-17",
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
                        How Much Does Website Maintenance Cost in India?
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
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            Once a business website launches, the initial build expense stops — but owning a live website still involves recurring technical and administrative upkeep. Understanding real <strong>website maintenance cost in India</strong> helps you avoid surprise invoices or paying for bloated Annual Maintenance Contracts (AMCs) you rarely use.
                        </p>
                        <p>
                            Rather than relying on arbitrary flat numbers, the smarter approach is to separate what you pay directly to infrastructure providers (like domain registrars and hosts) from what you pay a developer for technical updates, backups, and ongoing content changes. (If you are still estimating initial build budgets, see our{" "}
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

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Which website costs recur each year?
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
                            Tip: Review your{" "}
                            <Link
                                href="/website-handover-checklist-india"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                website ownership and access checklist
                            </Link>{" "}
                            so your business directly holds the domain registrar and hosting logins before signing any support contract.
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

                    <section className="space-y-6">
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

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Want clear maintenance &amp; code ownership?
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            At Matryx Technology, your business owns its domain, hosting, and source repository from day one — with flexible post-launch support instead of lock-in retainers.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link
                                href="/contact?focus=Website+Building"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors"
                            >
                                <span>Discuss Website Support</span>
                                <ArrowUpRight size={16} />
                            </Link>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-black text-black px-6 py-3.5 text-sm font-semibold hover:bg-black hover:text-white transition-colors"
                            >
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
