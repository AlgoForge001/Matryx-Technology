import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Domain and Hosting Costs in India: Annual Renewal Guide",
    description:
        "Learn which website costs renew each year, how to compare domain and hosting plans, and what to check before a renewal or provider change.",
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
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "What Do Domain and Website Hosting Cost Each Year in India?",
            description:
                "Learn which website costs renew each year, how to compare domain and hosting plans, and what to check before a renewal or provider change.",
            image: "https://www.matryxtechnology.com/hero-domain-hosting-cost.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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
                        What Do Domain and Website Hosting Cost Each Year in India?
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
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            Once a website launches, the build fee ends — yet infrastructure charges still renew annually. Understanding how <strong>domain and hosting cost in India</strong> works lets you separate true registrar/server fees from surprise bundled markups or Year-2 renewal spikes.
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

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Recurring categories to compare before renewing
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
                            Tip: Provider prices and multi-year promo discounts fluctuate frequently — always inspect live renewal pricing directly on the provider&apos;s billing schedule before migrating.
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-maintenance-cost-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Maintenance Cost in India →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Services →</Link>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Want direct domain &amp; hosting setup under your company email?</h2>
                        <p className="text-sm sm:text-base text-black/75">At Matryx Technology, domains and hosting accounts stay registered directly in your business name with clear handover documentation.</p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Discuss Setup &amp; Migration</span>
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
