import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User, Square } from "lucide-react";

export const metadata: Metadata = {
    title: "Website Handover Checklist India: 12 Things to Get",
    description:
        "Use this website handover checklist to verify your domain, hosting, source code, backups, analytics, access and support before closing a website project.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-handover-checklist-india",
    },
    openGraph: {
        title: "Website Handover Checklist India: 12 Things to Get",
        description:
            "Use this website handover checklist to verify your domain, hosting, source code, backups, analytics, access and support before closing a website project.",
        url: "https://www.matryxtechnology.com/website-handover-checklist-india",
        type: "article",
        images: [
            {
                url: "/website-handover-hero.jpg",
                alt: "Website handover checklist showing domain, DNS, hosting, source code, and Search Console ownership",
            },
        ],
    },
};

const checklistItems = [
    {
        num: "01",
        title: "Confirm who controls the domain",
        paragraphs: [
            "Find out which registrar manages your domain, whose name and business email are on the account, when it renews, and how billing is handled. The business should be able to access and renew the domain without relying on one developer's personal login.",
            "If the domain account needs to change hands, agree on the safest transfer method and complete it with the registrar's process. Don't share account passwords in a handover document or ordinary email.",
        ],
    },
    {
        num: "02",
        title: "Record where DNS is managed",
        paragraphs: [
            "The domain registrar and DNS provider can be different services. Ask where DNS is managed and request a current copy of the records, including the records used for the website and business email.",
            "Do not change DNS records casually. Incorrect changes can take the website offline or interrupt email. Make changes only when you know what each record does and have a rollback plan.",
        ],
    },
    {
        num: "03",
        title: "Get access to hosting and billing",
        paragraphs: [
            "Record the hosting provider, account owner, plan, renewal date, backup options and support route. Check that an authorized person at the business can sign in and see the billing and renewal information.",
            "If the developer manages hosting for you, agree in writing who is responsible for renewals, backups, security updates and urgent support.",
        ],
    },
    {
        num: "04",
        title: "Receive the source code or CMS access agreed in the contract",
        paragraphs: [
            "For a custom-built site, confirm where its source code is stored and whether the business has access to the repository. For a CMS-based site, confirm how to sign in as an administrator and how to edit pages safely.",
            "For code projects, ask for the repository location and the steps needed to build and deploy the site. Clarify in the agreement what code, design files and other project materials are included, and whether any third-party components have separate licence terms.",
        ],
    },
    {
        num: "05",
        title: "Review user accounts and permissions",
        paragraphs: [
            "Make a list of administrator accounts for the website, hosting, domain, analytics, Search Console and any connected tools. Confirm that business owners can access the accounts they need.",
            "Use individual accounts and appropriate roles rather than one shared password where the service supports it. Once the handover is verified, remove access that is no longer needed and rotate any credentials that were shared during development.",
        ],
    },
    {
        num: "06",
        title: "Collect a backup and test that it can be restored",
        paragraphs: [
            "Ask for a fresh copy of the website files and database if those apply to your setup. Confirm where ongoing backups are stored, how often they run, and who can restore them.",
            "A backup is useful only if it can be recovered. Have the developer explain or demonstrate the restore process in a safe test environment before relying on it.",
        ],
    },
    {
        num: "07",
        title: "List third-party tools, accounts and licences",
        paragraphs: [
            "Ask for a list of services connected to the site, such as forms, email delivery, payment processing, maps, chat, analytics or a CRM. For each service, record the account owner, purpose, billing contact and renewal date.",
            "Check which themes, plugins, fonts, images and other assets have separate licence or renewal requirements. Do not assume that every tool or asset becomes transferable just because the website itself is handed over.",
        ],
    },
    {
        num: "08",
        title: "Confirm who owns and can edit the content",
        paragraphs: [
            "Make sure you have the final copy, images and other materials that the project agreement says you will receive. Ask where they are stored and which account controls that storage.",
            "If you plan to update blog posts or service pages yourself, ask for a brief walkthrough or written editing instructions. Confirm whether any stock photos, fonts or licensed materials have restrictions on reuse.",
        ],
    },
    {
        num: "09",
        title: "Verify Search Console and analytics access",
        paragraphs: [
            "Confirm that an authorized business account can access Google Search Console and any analytics tool installed on the site. Check that the correct site and domain are represented, and that you can see the relevant reports.",
            "Also record how the sitemap is submitted and where contact-form events or other lead tracking are configured. A website being connected to Search Console is not the same as ongoing SEO work or a ranking guarantee.",
        ],
    },
    {
        num: "10",
        title: "Test the website's important journeys",
        paragraphs: [
            "Before signing off, test the main tasks a visitor or customer needs to complete. Check the website on a phone and computer. Submit the contact form, test email and WhatsApp links, and confirm that payment, booking or login features work if they are part of the scope.",
            "Check that the business receives each enquiry and knows where it is stored. Agree in writing how any unfinished items or known issues will be handled.",
        ],
    },
    {
        num: "11",
        title: "Clarify support, renewals and maintenance",
        paragraphs: [
            "Ask what support is included after launch, how long it lasts, and how to report a problem. Clarify what counts as a bug fix and what would be treated as new work.",
            "Write down who handles domain and hosting renewals, software updates, backups, security alerts and content edits. If maintenance is offered separately, ask for the price and the tasks it covers.",
        ],
    },
];

const handoverTableRows = [
    "Domain registrar and renewal details",
    "DNS provider and record copy",
    "Hosting account and billing",
    "Source repository or CMS administrator",
    "Backup and restore instructions",
    "Connected services and licences",
    "Search Console and analytics",
    "Forms, calls and key site functions",
    "Support period and maintenance terms",
];

const prePaymentQuestions = [
    "Can someone at the business sign in to the accounts needed to manage the site?",
    "Are the domain, hosting, repository, analytics and third-party services accounted for?",
    "Have backups and important website functions been tested?",
    "Are outstanding work, exclusions and post-launch support written down?",
    "Does the written agreement explain what project materials and usage rights are included?",
];

const faqs = [
    {
        q: "What should a website handover include?",
        a: "It should include the access, records, files and instructions agreed for the project. Common items include the domain and DNS details, hosting, CMS or source code access, backups, third-party services, Search Console and analytics, testing results, and support terms.",
    },
    {
        q: "Who should own a business website's domain and hosting?",
        a: "The business should know which accounts control its domain and hosting and have access appropriate to its needs. Agree who owns each account, who pays renewals and how access is transferred before the project starts.",
    },
    {
        q: "Should a developer send all passwords at handover?",
        a: "Avoid putting passwords or API secrets into a handover document or ordinary email. Use account invitations, role-based access or the provider's secure transfer process. Rotate credentials that were shared during development when appropriate.",
    },
    {
        q: "Does a website handover guarantee SEO rankings?",
        a: "No. A handover can help the business retain access to its search tools and preserve important information, but it cannot guarantee a search position. If URLs or domains change, plan the migration and monitor Search Console after launch.",
    },
    {
        q: "What should I check before changing website developers?",
        a: "First confirm access to the domain, DNS, hosting, code or CMS, backups, analytics, Search Console and connected services. Then ask the incoming developer to review the site and document its current state before making changes.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Handover Checklist for Small Businesses in India",
            description:
                "Use this website handover checklist to verify your domain, hosting, source code, backups, analytics, access and support before closing a website project.",
            image: "https://www.matryxtechnology.com/website-handover-hero.jpg",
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
            datePublished: "2026-12-16",
            dateModified: "2026-12-16",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-handover-checklist-india",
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
                    name: "Website Handover Checklist India",
                    item: "https://www.matryxtechnology.com/website-handover-checklist-india",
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

export default function WebsiteHandoverChecklistPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Handover%20Checklist%20guide%20and%20want%20to%20discuss%20a%20website%20project%20with%20full%20ownership.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / website-handover-checklist-india
                </span>
            </div>

            {/* Article Header */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        OWNERSHIP &amp; HANDOVER // INDIA WEBSITE GUIDE
                    </div>

                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Handover Checklist for Small Businesses in India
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
                            <span>8 min read · 12-point handover record</span>
                        </span>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/website-handover-hero.jpg"
                            alt="Website handover checklist showing domain, DNS, hosting, source code, and Search Console ownership"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 920px) 100vw, 920px"
                        />
                    </div>
                </div>
            </header>

            {/* Article Body */}
            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    {/* Intro */}
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            When a website project ends, the business should know who controls the domain, hosting, code, content and key accounts. A <strong>website handover checklist</strong> helps you confirm those details before you close the project or move to another developer.
                        </p>
                        <p className="rounded-xl border border-black/10 bg-neutral-50/70 p-4 sm:p-5 text-sm sm:text-base text-black/75">
                            This guide is for small businesses receiving a new website or taking over an existing one. It is a practical project checklist, not legal advice. Put ownership, payment, support and intellectual-property terms in your written agreement before work begins.
                        </p>
                    </section>

                    {/* 12-point handover checklist (Items 1 to 11 + Sign-off table 12) */}
                    <section className="space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            The 12-point website handover checklist
                        </h2>

                        <div className="space-y-4">
                            {checklistItems.map((item) => (
                                <div
                                    key={item.num}
                                    className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2.5"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">
                                            {item.num}
                                        </span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">
                                            {item.title}
                                        </h3>
                                    </div>
                                    {item.paragraphs.map((p) => (
                                        <p key={p} className="text-sm text-black/75 leading-relaxed">
                                            {p}
                                        </p>
                                    ))}
                                </div>
                            ))}

                            {/* Item 12: Sign off table */}
                            <div className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs font-bold text-[#ff6b00]">12</span>
                                    <h3 className="text-base sm:text-lg font-bold text-black">
                                        Sign off with a handover record
                                    </h3>
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed">
                                    Use a simple table so both sides can see what has been delivered and tested. Don&apos;t put passwords or secret API keys in this table; record where access is managed instead.
                                </p>

                                <div className="overflow-x-auto rounded-xl border border-black/15">
                                    <table className="w-full text-left border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-black text-white">
                                                <th className="p-3.5 font-bold">Handover item</th>
                                                <th className="p-3.5 font-bold text-center whitespace-nowrap">
                                                    Business owner / access confirmed
                                                </th>
                                                <th className="p-3.5 font-bold text-center whitespace-nowrap">
                                                    Tested or received
                                                </th>
                                                <th className="p-3.5 font-bold">Notes</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {handoverTableRows.map((row) => (
                                                <tr key={row} className="border-t border-black/10 bg-white">
                                                    <td className="p-3.5 font-medium text-black">{row}</td>
                                                    <td className="p-3.5 text-center text-black/40">
                                                        <Square size={16} className="inline-block" />
                                                    </td>
                                                    <td className="p-3.5 text-center text-black/40">
                                                        <Square size={16} className="inline-block" />
                                                    </td>
                                                    <td className="p-3.5 text-black/40 font-mono text-xs">—</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Mid Visual Banner */}
                    <section className="space-y-6">
                        <div className="relative w-full h-[240px] sm:h-[320px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                            <Image
                                src="/website-handover-checklist.jpg"
                                alt="Website handover sign-off record and URL migration safety flow"
                                fill
                                className="object-cover"
                                sizes="(max-width: 920px) 100vw, 920px"
                            />
                        </div>
                    </section>

                    {/* Website handover and website migration are different */}
                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Website handover and website migration are different
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            A handover is about access, records and responsibilities moving to the business or a new provider. A site migration changes the hosting, domain or page URLs. A hosting change with the same URLs has different steps from a domain or URL change.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            If the site&apos;s URLs are changing, make a list matching old URLs to their new destinations, set up appropriate redirects, update internal links and the sitemap, and monitor Search Console. Google recommends planning URL changes and monitoring the move rather than changing everything without a map —{" "}
                            <a
                                href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                Google&apos;s site-move guide
                            </a>{" "}
                            explains the process.
                        </p>
                    </section>

                    {/* Questions to ask before final payment */}
                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Questions to ask before final payment
                        </h2>
                        <p className="text-sm text-black/75">
                            Before you close out a website project, ask:
                        </p>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/85">
                            {prePaymentQuestions.map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{q}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-sm text-black/75">
                            If the answer to any question is unclear, ask for it to be clarified in writing before the handover is marked complete.
                        </p>
                    </section>

                    {/* FAQ */}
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

                    {/* Bottom CTA */}
                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Need a website built with clear ownership?
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Matryx Technology builds custom business websites and ensures clients retain ownership of their repository, source code, domain and hosting accounts from day one.
                        </p>
                        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                            <Link
                                href="/contact?focus=Website+Building"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors"
                            >
                                <span>Contact Matryx About a Project</span>
                                <ArrowUpRight size={16} />
                            </Link>
                            <Link
                                href="/services/websites"
                                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-black text-black px-6 py-3.5 text-sm font-semibold hover:bg-black hover:text-white transition-colors"
                            >
                                <span>Website Development Services</span>
                            </Link>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/20 text-black px-6 py-3.5 text-sm font-semibold hover:border-black transition-colors"
                            >
                                <MessageCircle size={16} />
                                <span>Chat on WhatsApp</span>
                            </a>
                        </div>
                    </section>

                    {/* Related Reading + Sources */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                            <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                                RELATED READING
                            </div>
                            <div className="flex flex-col gap-2.5 text-sm font-semibold">
                                <Link
                                    href="/website-redesign-checklist"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Website Redesign &amp; URL Migration Checklist →
                                </Link>
                                <Link
                                    href="/business-website-development-timeline"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Website Development Timeline (Brief to Launch) →
                                </Link>
                                <Link
                                    href="/website-cost-in-india"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Website Cost in India: Complete Price Guide →
                                </Link>
                                <Link
                                    href="/services/websites"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Matryx Custom Website Development Services →
                                </Link>
                                <Link
                                    href="/website-and-ai-automation-checklist-2027"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Business Website &amp; AI Automation Checklist (2027) →
                                </Link>
                                <Link
                                    href="/dpdp-act-compliance-small-business-website"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    DPDP Act Compliance for Small Business Websites →
                                </Link>
                            </div>
                        </div>

                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                            <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                                OFFICIAL SOURCES
                            </div>
                            <div className="flex flex-col gap-2.5 text-sm font-semibold">
                                <a
                                    href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Google Search Central: Site Move Guidance ↗
                                </a>
                                <a
                                    href="https://support.google.com/webmasters/answer/9012289?hl=en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                                >
                                    Search Console URL Inspection Tool ↗
                                </a>
                            </div>
                        </div>
                    </section>
                </div>
            </article>
        </main>
    );
}
