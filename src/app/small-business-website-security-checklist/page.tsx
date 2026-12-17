import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Security Checklist for Small Businesses",
    description:
        "Reduce common website risks with a clear routine for software updates, backups, user access, HTTPS, monitoring and incident response.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/small-business-website-security-checklist",
    },
    openGraph: {
        title: "Website Security Checklist for Small Businesses",
        description:
            "Reduce common website risks with a clear routine for software updates, backups, user access, HTTPS, monitoring and incident response.",
        url: "https://www.matryxtechnology.com/small-business-website-security-checklist",
        type: "article",
        images: [
            {
                url: "/hero-website-security.svg",
                alt: "Website security responsibilities for business owner, developer and hosting provider.",
            },
        ],
    },
};

const securityPractices = [
    {
        num: "01",
        title: "Use individual logins, two-step verification, and least-privilege roles",
        detail: "Avoid sharing a single administrator password across staff, agencies, and former contractors. Give each person an individual named login limited to what they need, turn on two-step verification (2FA), and revoke old vendor access cleanly at project handover.",
    },
    {
        num: "02",
        title: "Keep CMS plugins, themes, and framework packages updated",
        detail: "Outdated third-party plugins and vulnerable dependencies remain a top entry path on business websites. Test updates on a staging environment first, remove unused plugins altogether, and watch security advisories.",
    },
    {
        num: "03",
        title: "Maintain off-site backups and run real restore checks",
        detail: "Storing backups only on the same compromised server defeats their purpose. Keep automated snapshots in separate storage and verify periodically that files and databases can actually be restored.",
    },
    {
        num: "04",
        title: "Enforce HTTPS across every route & keep API keys server-side",
        detail: "Protect visitor form entries and login sessions in transit with automatic HTTPS/TLS, and ensure database credentials, SMTP app passwords, and API secrets never ship into client-side browser bundles.",
    },
    {
        num: "05",
        title: "Validate form inputs and write a clear incident contact plan",
        detail: "Sanitize user inputs server-side following OWASP input validation guidance, protect forms against automated bot floods, and document who notifies hosting/registrar support and rotates secrets if an incident occurs.",
    },
];

const faqs = [
    {
        q: "Does completing a security checklist make a business website unhackable?",
        a: "No checklist makes any website completely immune to attack. Risk depends heavily on your underlying stack, hosting controls, credential hygiene, and how quickly patches are applied — a baseline routine meaningfully reduces the most common everyday exposures.",
    },
    {
        q: "Why does choosing static or minimal-plugin stacks reduce security overhead?",
        a: "Sites without unnecessary database admin panels or dozens of unmaintained third-party plugins expose a far smaller attack surface than plugin-heavy builds, though dependency updates and host access controls still apply.",
    },
    {
        q: "How should passwords and API secrets be handled during developer handover?",
        a: "Never email plain-text passwords inside Word or PDF handover documents. Use role-based account invitations where supported and rotate any credentials shared temporarily during setup.",
    },
    {
        q: "Does website security connect to India's DPDP rules?",
        a: "Yes — implementing reasonable security safeguards (encryption in transit, access limits, backups, activity logs, and a breach response contact) supports technical DPDP readiness alongside qualified legal guidance.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "A Practical Website Security Checklist for Small Businesses",
            description:
                "Reduce common website risks with a clear routine for software updates, backups, user access, HTTPS, monitoring and incident response.",
            image: "https://www.matryxtechnology.com/hero-website-security.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            mainEntityOfPage: "https://www.matryxtechnology.com/small-business-website-security-checklist",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Security Checklist", item: "https://www.matryxtechnology.com/small-business-website-security-checklist" },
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

export default function SmallBusinessWebsiteSecurityPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Security%20Checklist%20and%20want%20help%20securing%20accounts%2C%20backups%2C%20and%20updates%20on%20our%20site.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / small-business-website-security-checklist</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">SECURITY &amp; HYGIENE // RISK MANAGEMENT</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        A Practical Website Security Checklist for Small Businesses
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Practical baseline</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                        <Image
                            src="/hero-website-security.svg"
                            alt="Website security responsibilities for business owner, developer and hosting provider."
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
                            Most security incidents on small-business sites happen for ordinary, preventable reasons: forgotten admin logins shared years ago, unpatched plugins, exposed credentials, or broken backups. A consistent <strong>website security checklist small business</strong> owners follow with their engineering team dramatically lowers those everyday risks (keeping in mind that exact security posture always depends on your stack and host — no checklist makes a system &ldquo;unhackable&rdquo;).
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Check official web security fundamentals in{" "}
                            <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                OWASP Top Ten security documentation
                            </a>{" "}
                            and Google&apos;s{" "}
                            <a href="https://developers.google.com/search/docs/advanced/security/https" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                HTTPS security guide
                            </a>
                            , and pair them cleanly with our{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                website handover access audit
                            </Link>
                            ,{" "}
                            <Link href="/website-maintenance-cost-india" className="text-[#ff6b00] underline font-semibold">
                                ongoing maintenance planning
                            </Link>
                            , and{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP data safeguards guide
                            </Link>
                            .
                        </p>
                    </section>

                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Five baseline habits across owner, developer, and host
                        </h2>
                        <div className="space-y-4">
                            {securityPractices.map((item) => (
                                <div key={item.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{item.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                            <Image
                                src="/diagram-security-layers.svg"
                                alt="Preventative routine and incident response plan for business websites"
                                width={1200}
                                height={460}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Security responsibility checklist
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {[
                                "Domain registrar, hosting, Git repository, and analytics owned directly under company accounts with 2FA.",
                                "Routine software/dependency patches scheduled and tested safely.",
                                "Automated off-site backups paired with documented restore steps.",
                                "Uptime monitoring and SSL expiry checks enabled.",
                            ].map((pt) => (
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; STANDARDS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/website-maintenance-cost-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Maintenance Cost India →</Link>
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">DPDP Technical Readiness Guide →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Engineering →</Link>
                            <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">OWASP Top Ten ↗</a>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Want a cleaner, lower-maintenance website architecture?</h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Ask us about migrating brittle plugin-heavy sites to modern static/Next.js builds via our{" "}
                            <Link href="/services/websites" className="text-[#ff6b00] underline font-semibold">website development service</Link>.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Audit Security &amp; Access</span>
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
