import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LaunchQaChecklistTool } from "@/components/blog/tools/LaunchQaChecklistTool";

export const metadata: Metadata = {
    title: "Website Security Checklist: 5 Baseline Rules for Small Sites",
    description:
        "Protect small business websites across 5 OWASP-aligned practices: named 2FA accounts, staging-tested patches, off-site backups, HTTPS, and input validation.",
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
    {
        q: "How often should small business backups and plugin updates happen?",
        a: "Run automated off-site daily or weekly snapshots depending on how often content changes, test a restore periodically, and apply security patches on staging monthly (or faster for critical alerts).",
    },
];

const securityOwnershipTable = [
    { layer: "Accounts & Access Control", responsibility: "Business Owner", action: "Named logins, mandatory 2FA, remove former contractor access" },
    { layer: "Code, CMS & API Validation", responsibility: "Developer / Studio", action: "Patch outdated packages/plugins on staging; keep secrets server-side" },
    { layer: "HTTPS, Firewall & Snapshots", responsibility: "Hosting / Cloud", action: "Force TLS/HTTPS, automated off-site backups & uptime alerts" },
];

const securityMistakes = [
    {
        mistake: "Sharing one universal admin password across staff and external contractors",
        example: "When vendors or employees leave, nobody revokes access safely without risking downtime across accounts.",
    },
    {
        mistake: "Keeping 25+ unpatched WordPress plugins live without staging checks",
        example: "Abandoned plugins create the most common entry point on small-business websites.",
    },
    {
        mistake: "Shipping SMTP or API secret keys inside browser-visible JavaScript",
        example: "Secrets placed in client components instead of Next.js server routes get exposed publicly in browser DevTools.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Security Checklist for Small Businesses: 5 OWASP-Aligned Habits",
            description:
                "Protect small business websites across 5 OWASP-aligned practices: named 2FA accounts, staging-tested patches, off-site backups, HTTPS, and input validation.",
            image: "https://www.matryxtechnology.com/hero-website-security.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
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
                        Website Security Checklist for Small Businesses: 5 Essential Baseline Habits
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
                    <BlogAtAGlance
                        summary="Most small-business website incidents stem from preventable hygiene gaps rather than sophisticated hacks. Focus on five OWASP-aligned practices across owner, developer, and host: named 2FA accounts instead of shared admin logins, staging-tested CMS/npm updates, off-site backups with restore checks, strict HTTPS + server-side API keys, and server-side form input validation paired with an incident response contact plan."
                        metrics={[
                            { label: "Baseline Pillars", value: "5 Security Habits" },
                            { label: "Shared Risk Layers", value: "Owner, Dev & Host" },
                            { label: "Standards Basis", value: "OWASP + HTTPS" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why ordinary security oversights hit small business sites hardest
                        </h2>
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

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Security responsibilities across Owner, Developer &amp; Host (per OWASP)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Security Layer</th>
                                        <th className="p-4 font-bold">Primary Owner</th>
                                        <th className="p-4 font-bold">Routine Control</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {securityOwnershipTable.map((row) => (
                                        <tr key={row.layer} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.layer}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-bold">{row.responsibility}</td>
                                            <td className="p-4 text-black/75">{row.action}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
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

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common small-business website security mistakes
                        </h2>
                        <div className="space-y-3">
                            {securityMistakes.map((item) => (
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

                    <LaunchQaChecklistTool
                        title="Baseline Security Hygiene Scorer"
                        subtitle="Audit your site accounts, patching, backups, and secret handling today."
                        items={[
                            { label: "Named logins + 2FA active on domain, host & Git" },
                            { label: "Old vendor/contractor access cleanly revoked" },
                            { label: "CMS plugins & packages tested on staging first" },
                            { label: "Off-site backups configured + restore tested" },
                            { label: "HTTPS active & API secrets kept strictly server-side" },
                            { label: "Incident contact sheet & escalation path ready" },
                        ]}
                        externalTools={[
                            { name: "OWASP Top Ten", href: "https://owasp.org/www-project-top-ten/" },
                            { name: "Google HTTPS Guidance", href: "https://developers.google.com/search/docs/advanced/security/https" },
                        ]}
                    />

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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; STANDARDS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/website-maintenance-cost-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Maintenance Cost India →</Link>
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">DPDP Technical Readiness Guide →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Engineering →</Link>
                            <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">OWASP Top Ten ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 5-Layer Website Security & Access Routine"
                        bonusDescription="Get our email sheet covering 2FA account audit, staging updates, off-site restore checks, and incident contacts."
                        bonusSummaryText="Website Security Baseline: 1) Named 2FA logins across registrar/host/Git 2) Update plugins/npm on staging first 3) Off-site tested backups 4) Enforce HTTPS & keep API keys server-side 5) Validate form inputs & keep an incident contact plan."
                        guideUrl="https://www.matryxtechnology.com/small-business-website-security-checklist"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="security" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
