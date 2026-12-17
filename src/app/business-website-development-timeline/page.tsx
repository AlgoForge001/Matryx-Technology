import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "How Long Does It Take to Build a Business Website?",
    description:
        "Understand the stages that affect a business website timeline, from discovery and content to design, development, testing and launch.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/business-website-development-timeline",
    },
    openGraph: {
        title: "How Long Does It Take to Build a Business Website?",
        description:
            "Understand the stages that affect a business website timeline, from discovery and content to design, development, testing and launch.",
        url: "https://www.matryxtechnology.com/business-website-development-timeline",
        type: "article",
        images: [
            {
                url: "/website-timeline-hero.jpg",
                alt: "Business website project timeline from brief through launch.",
            },
        ],
    },
};

const illustrativeStages = [
    {
        stage: "Stage 1: Discovery & Brief Alignment",
        illustrativeWindow: "Days 1 – 3 (Illustrative)",
        clientTask: "Confirm business goals, target buyers, required pages, and decision-makers.",
        studioTask: "Lock written scope, page sitemap, and platform choices before coding.",
    },
    {
        stage: "Stage 2: Content, Copy & Asset Gathering",
        illustrativeWindow: "Days 3 – 7 (Illustrative)",
        clientTask: "Share logo files, service details, real photos, pricing notes, and contact numbers.",
        studioTask: "Organize headings, calls to action, and copy structure into clean wireframes.",
    },
    {
        stage: "Stage 3: UI Design & Staging Preview",
        illustrativeWindow: "Week 2 (Illustrative)",
        clientTask: "Review layout direction and provide consolidated notes in one pass.",
        studioTask: "Refine responsive sections for mobile and desktop layouts.",
    },
    {
        stage: "Stage 4: Frontend Build & Integrations",
        illustrativeWindow: "Weeks 2 – 3 (Illustrative)",
        clientTask: "Confirm domain registrar login, business email, and WhatsApp/CRM targets.",
        studioTask: "Code components, forms, Google Sheets/CRM routing, and metadata.",
    },
    {
        stage: "Stage 5: Testing, Handover & Launch",
        illustrativeWindow: "Final 2 – 4 Days (Illustrative)",
        clientTask: "Test forms on your phone and verify the handover record before sign-off.",
        studioTask: "Configure DNS/SSL, deploy live, submit sitemap, and transfer repository access.",
    },
];

const commonDelays = [
    "Waiting weeks after design approval to send service text, team photos, or pricing ranges.",
    "Collecting fragmented feedback from multiple stakeholders instead of one consolidated list.",
    "Adding major mid-project features — such as booking engines, multilingual pages, or payment portals — after scope sign-off.",
    "Tracking down lost domain registrar or hosting passwords right before launch week.",
];

const readinessChecklist = [
    "Final list of pages and core services written down in a website brief.",
    "Logo vector/PNG files, authentic photos, and brand colors gathered in one shared folder.",
    "One nominated person authorized to approve layouts and copy cleanly.",
    "Domain registrar and hosting logins checked and accessible in advance.",
    "Exact form destination (business email, Google Sheet, CRM, or WhatsApp) confirmed.",
];

const faqs = [
    {
        q: "Is there a fixed timeline that fits every business website?",
        a: "No universal duration applies to every site. A focused landing page or 4-page brochure site can launch faster than a 15-page corporate build with custom booking workflows, payment integrations, or portal logins.",
    },
    {
        q: "What causes the biggest delays in website projects?",
        a: "Client-side content preparation and unclear feedback loops slow down more launches than coding itself. Having copy, pricing notes, and photos ready before build starts keeps timelines predictable.",
    },
    {
        q: "How can we prevent mid-project scope creep from delaying launch?",
        a: "Approve an itemized quotation upfront, finish v1 around core buyer actions first, and log extra feature requests for a clean Phase 2 update.",
    },
    {
        q: "What happens during the final launch and handover week?",
        a: "Forms are end-to-end tested on mobile and desktop, DNS/SSL records are switched safely, Search Console sitemap indexing is configured, and repository/hosting access is verified against a handover checklist.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Development Timeline: From Brief to Launch",
            description:
                "Understand the stages that affect a business website timeline, from discovery and content to design, development, testing and launch.",
            image: "https://www.matryxtechnology.com/website-timeline-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            mainEntityOfPage: "https://www.matryxtechnology.com/business-website-development-timeline",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Development Timeline", item: "https://www.matryxtechnology.com/business-website-development-timeline" },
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

export default function BusinessWebsiteTimelinePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Development%20Timeline%20guide%20and%20want%20to%20plan%20a%20realistic%20launch%20schedule.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / business-website-development-timeline</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">PROJECT PLANNING // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Development Timeline: From Brief to Launch
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Illustrative project plan</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/website-timeline-hero.jpg"
                            alt="Business website project timeline from brief through launch."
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
                            One of the first questions business owners ask when planning a launch is <strong>how long to build a business website</strong> — and why two quotes for a similar-looking site promise completely different delivery windows.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            In practice, a website timeline moves on two parallel tracks: engineering work and client decisions. Before locking dates, make sure you have reviewed our{" "}
                            <Link href="/website-development-quote-checklist" className="text-[#ff6b00] underline font-semibold">
                                website development quote checklist
                            </Link>{" "}
                            and decided which{" "}
                            <Link href="/small-business-website-pages-india" className="text-[#ff6b00] underline font-semibold">
                                essential business website pages
                            </Link>{" "}
                            you genuinely need in v1.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What happens before design starts?
                        </h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Projects stall when design begins before goals, audience priorities, and platform constraints are written down. Choosing early between a{" "}
                            <Link href="/wordpress-vs-custom-website-india" className="text-[#ff6b00] underline font-semibold">
                                WordPress or custom-coded website
                            </Link>{" "}
                            and clarifying{" "}
                            <Link href="/website-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                build budget expectations in India
                            </Link>{" "}
                            prevents throwing away early wireframes later.
                        </p>
                    </section>

                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Illustrative stage-by-stage project timeline
                        </h2>
                        <p className="text-sm text-black/70">
                            The table below is an <em>illustrative example</em> for a standard multi-page service website — not a universal guarantee. Custom portals, large catalogs, or slow asset sign-offs extend the schedule.
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Project Stage</th>
                                        <th className="p-4 font-bold">Illustrative Window</th>
                                        <th className="p-4 font-bold">Client Responsibility</th>
                                        <th className="p-4 font-bold">Development Milestone</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {illustrativeStages.map((row) => (
                                        <tr key={row.stage} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.stage}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-bold whitespace-nowrap">{row.illustrativeWindow}</td>
                                            <td className="p-4 text-black/75">{row.clientTask}</td>
                                            <td className="p-4 text-black/75">{row.studioTask}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-timeline.svg"
                                alt="Dual-track website development timeline showing client and developer responsibilities"
                                width={1200}
                                height={540}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What commonly delays a website project?
                        </h2>

                        <div className="relative w-full h-[240px] sm:h-[320px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                            <Image
                                src="/website-timeline-delays.jpg"
                                alt="Common website project delay causes vs clean launch track"
                                fill
                                className="object-cover"
                                sizes="(max-width: 920px) 100vw, 920px"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {commonDelays.map((delay, idx) => (
                                <div key={delay} className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 text-sm space-y-1">
                                    <div className="font-mono text-xs font-bold text-[#ff6b00]">BOTTLENECK 0{idx + 1}</div>
                                    <p className="text-black/80">{delay}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            If you connect enquiries to CRM or messaging tools, test those paths early using our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                contact form to Google Sheets and WhatsApp guide
                            </Link>{" "}
                            and confirm every item on our{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                12-point website handover checklist
                            </Link>{" "}
                            before sign-off.
                        </p>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">Project-readiness checklist</h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {readinessChecklist.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{item}</span>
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
                            <Link href="/website-development-quote-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Quote Checklist →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Planning a website launch soon?</h2>
                        <p className="text-sm sm:text-base text-black/75">
                            Explore our{" "}
                            <Link href="/services/websites" className="text-[#ff6b00] underline font-semibold">
                                custom website development process
                            </Link>{" "}
                            or share your target go-live date to receive a clear milestone plan and quote within 24 hours.
                        </p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Get Milestone &amp; Quote Plan</span>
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
