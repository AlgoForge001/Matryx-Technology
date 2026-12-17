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
    title: "Domain & Hosting Costs India: 4 Annual Renewals & Traps",
    description:
        "See the 4 annual website renewals to track in India (domain, hosting, business email, SSL), avoid Year-2 promo spikes, and protect DNS ownership.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/domain-hosting-cost-india",
    },
    openGraph: {
        title: "Domain and Hosting Costs in India: Annual Renewal Guide",
        description:
            "Learn which website costs renew each year, how to compare domain and hosting plans, and what to check before a renewal or provider change.",
        url: "https://www.matryxtechnology.com/domain-hosting-cost-india",
        type: "article",
        images: [
            {
                url: "/hero-domain-hosting-cost.svg",
                alt: "Annual website renewal calendar for domain, hosting and related services.",
            },
        ],
    },
};

const renewalCategories = [
    {
        item: "Domain Registration & Annual Renewal",
        wherePaid: "Domain Registrar (.com, .in, .co.in)",
        watchout: "Introductory Year-1 promo discounts often double on Year-2 renewals, and optional WHOIS privacy or domain-lock add-ons vary by registrar.",
    },
    {
        item: "Website Hosting (Shared, VPS, Cloud, Edge)",
        wherePaid: "Hosting Provider / Cloud Platform",
        watchout: "Compare renewal pricing — not just launch coupons — alongside storage limits, monthly bandwidth/traffic caps, and server location.",
    },
    {
        item: "Business Email Hosting",
        wherePaid: "Workspace Suite or Bundled Mail",
        watchout: "Per-mailbox pricing (e.g., name@yourdomain.com) is frequently billed separately per user seat rather than bundled forever inside basic hosting.",
    },
    {
        item: "SSL Certificates, Backups & Support",
        wherePaid: "Host, CDN, or Maintenance Plan",
        watchout: "Standard TLS/SSL is commonly included at no charge on modern platforms, whereas automated daily off-site backups or priority developer support can be separate tiers.",
    },
];

const renewalChecklist = [
    "Always check the official Year-2 renewal table directly on your registrar or host's website (note the date checked) rather than relying on Year-1 promotional headlines.",
    "Register your domain under your company email and payment card so nobody else controls transfers or expiry notices.",
    "Keep auto-renewal switched on for mission-critical domains and update expired cards well before renewal dates.",
    "Export a clean DNS record snapshot before migrating hosts so MX business email records stay untouched.",
];

const domainSteps = [
    "Register your .com or .in domain under your own company email account (never a developer's personal Gmail).",
    "Compare standard Year-2 renewal rates on the registrar pricing page instead of Year-1 promo coupons.",
    "Choose hosting matched to stack: static/Next.js edge hosting vs. shared/cloud hosting for WordPress.",
    "Budget professional per-seat email (e.g., Google Workspace / Zoho Mail) separately from web hosting.",
    "Export all A, CNAME, TXT, and MX DNS records before changing hosting providers so email never breaks.",
];

const domainMistakes = [
    {
        mistake: "Buying a 3-year shared hosting bundle thinking Year-2 pricing stays flat",
        example: "A small retailer saw renewal fees double at contract end because Year-1 introductory coupons expired.",
    },
    {
        mistake: "Moving nameservers without copying MX & SPF email records",
        example: "A sales team lost incoming client emails for 48 hours after changing nameservers during a site redesign.",
    },
    {
        mistake: "Ignoring ICANN registrar transfer locks and expired debit/credit cards",
        example: "A missed card expiry alert took a clinic booking site offline until the redemption fee was paid.",
    },
];

const faqs = [
    {
        q: "What is the difference between paying for a domain vs website hosting?",
        a: "Your domain is your web address (for example yourdomain.com), renewed annually through a registrar. Hosting is the server or cloud platform storing your pages, images, and code so browsers can load them.",
    },
    {
        q: "Why did my domain or hosting bill increase sharply in Year 2?",
        a: "Most providers advertise steep first-year introductory discounts for new signups, then bill their standard renewal rate from Year 2 onward.",
    },
    {
        q: "Can we switch hosting providers without losing our website?",
        a: "Yes — provided you own the domain registrar login, have full backups or source repository access, and plan DNS changes carefully.",
    },
    {
        q: "Does website hosting include professional company email inboxes?",
        a: "Sometimes starter plans bundle basic webmail, while growing teams often use dedicated paid email workspaces billed per user seat.",
    },
    {
        q: "Should we choose a .com or .in domain for an Indian business?",
        a: "If you plan to serve clients globally as well as in India, .com is widely recognized worldwide; .in works well for India-focused regional businesses. You can register both to protect your brand name.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Domain and Hosting Costs in India: 4 Annual Renewals & Year-2 Guide",
            description:
                "See the 4 annual website renewals to track in India (domain, hosting, business email, SSL), avoid Year-2 promo spikes, and protect DNS ownership.",
            image: "https://www.matryxtechnology.com/hero-domain-hosting-cost.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/domain-hosting-cost-india",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Domain and Hosting Costs India", item: "https://www.matryxtechnology.com/domain-hosting-cost-india" },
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

export default function DomainHostingCostIndiaPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Domain%20%26%20Hosting%20Renewal%20guide%20and%20want%20help%20choosing%20or%20migrating%20our%20website%20hosting.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / domain-hosting-cost-india</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">OWNERSHIP &amp; RENEWALS // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Domain &amp; Website Hosting Costs in India: 4 Annual Renewals Explained
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Annual renewal guide</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/hero-domain-hosting-cost.svg"
                            alt="Annual website renewal calendar for domain, hosting and related services."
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
                        summary="Every live business website in India relies on four separate recurring layers: annual domain registration (.com/.in), website hosting (shared PHP, VPS, or modern Next.js edge hosting), optional per-seat company email (such as name@yourdomain.com), and TLS/SSL plus off-site backups. Year-1 promotional prices often jump sharply at renewal, so compare Year-2 standard rates directly and register every account under your company email."
                        metrics={[
                            { label: "Annual Categories", value: "4 Separate Renewals" },
                            { label: "Renewal Watchout", value: "Year-2 Standard Rate" },
                            { label: "Account Control", value: "Company Card & Email" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why domain &amp; hosting renewals catch small businesses off guard
                        </h2>
                        <p>
                            Once a website launches, the build fee ends — yet infrastructure charges still renew annually. Many business owners assume one low Year-1 promo invoice covers everything forever, then face steep Year-2 renewals, extra fees for business email seats, or lost access during host migrations.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            For total launch budgets, refer to our{" "}
                            <Link href="/website-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                website build cost guide
                            </Link>
                            ; for ongoing software updates and edits, read our{" "}
                            <Link href="/website-maintenance-cost-india" className="text-[#ff6b00] underline font-semibold">
                                website maintenance cost breakdown
                            </Link>
                            ; and confirm you actually hold direct registrar logins using our{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                12-point website handover checklist
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Recurring categories to compare before renewing (4 buckets)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Renewal Item</th>
                                        <th className="p-4 font-bold">Billed Through</th>
                                        <th className="p-4 font-bold">What to Compare (Promos vs. Standard Renewals)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {renewalCategories.map((row) => (
                                        <tr key={row.item} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.item}</td>
                                            <td className="p-4 text-black/80">{row.wherePaid}</td>
                                            <td className="p-4 text-black/75">{row.watchout}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-black/60">
                            Sources: Domain registration &amp; transfer rules per{" "}
                            <a href="https://lookup.icann.org/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                ICANN Lookup
                            </a>{" "}
                            &amp;{" "}
                            <a href="https://www.registry.in/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                NIXI (.IN Registry)
                            </a>
                            . Always check live Year-2 renewal schedules directly on your registrar&apos;s pricing table before migrating.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Who controls billing, renewals, and transfers?
                        </h2>
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-renewal-calendar.svg"
                                alt="Annual renewal ledger separating domain, hosting, email, and ownership controls"
                                width={1200}
                                height={460}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                        <p className="text-sm text-black/75">
                            When switching platforms (for example moving from shared PHP hosting toward edge static hosting discussed in{" "}
                            <Link href="/wordpress-vs-custom-website-india" className="text-[#ff6b00] underline font-semibold">
                                WordPress vs custom websites
                            </Link>
                            ), remember to review{" "}
                            <Link href="/website-speed-core-web-vitals-checklist" className="text-[#ff6b00] underline font-semibold">
                                server TTFB and caching
                            </Link>{" "}
                            and Google&apos;s{" "}
                            <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                site move guidance
                            </a>{" "}
                            only if domain names or URLs change.
                        </p>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Annual renewal checklist
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {renewalChecklist.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps for zero-surprise renewals
                        </h2>
                        <ol className="space-y-3">
                            {domainSteps.map((step, i) => (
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
                            3 common domain &amp; DNS mistakes to avoid
                        </h2>
                        <div className="space-y-3">
                            {domainMistakes.map((item) => (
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-maintenance-cost-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Maintenance Cost in India →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Services →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Domain & DNS Transfer Safety Checklist"
                        bonusDescription="Get our email checklist of DNS records (A, CNAME, MX, SPF, DKIM) and Year-2 renewal traps to check before switching hosts."
                        bonusSummaryText="Domain & Hosting Checklist: 1) Check WHOIS/registrant email belongs to business. 2) Verify Year-2 standard renewal tariff. 3) Export A, CNAME, TXT, and MX records before nameserver changes. 4) Separate email seats from web hosting. 5) Enable auto-renew + 2FA."
                        guideUrl="https://www.matryxtechnology.com/domain-hosting-cost-india"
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
