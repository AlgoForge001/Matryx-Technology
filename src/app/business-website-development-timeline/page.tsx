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
    title: "Website Development Timeline: 5 Stages From Brief to Launch",
    description:
        "See how long building a business website takes across 5 illustrated stages (brief, copy, UI design, build, launch QA) and prevent the top 4 project delays.",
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
    {
        q: "Can a starter business website launch in under 2 weeks?",
        a: "Yes — when you have finalized pages, brand logo, real photos, and text ready at kickoff, a clean 4–5 page site can often go from brief to staging and live deployment in 7 to 14 days.",
    },
];

const timelineSteps = [
    "Prepare logos, service copy, and authentic photos in one shared folder before signing kickoff.",
    "Designate 1 decision-maker on your team so UI revisions happen in one consolidated pass.",
    "Lock your page list and platform (WordPress vs Next.js) inside an itemized scope first.",
    "Verify registrar and hosting access during Week 1 instead of launch evening.",
    "Test contact forms, WhatsApp links, and Search Console on live staging before DNS cutover.",
];

const timelineMistakes = [
    {
        mistake: "Starting UI design with \"Lorem ipsum\" placeholder text",
        example: "Final text arrived 3 weeks later at triple the word length, forcing layout rework and delaying launch.",
    },
    {
        mistake: "Adding custom booking or payment portals mid-build",
        example: "An unexpected Razorpay & CRM webhook integration pushed a 2-week brochure site into Week 5.",
    },
    {
        mistake: "Waiting until launch day to hunt down registrar passwords",
        example: "Go-live slipped a full weekend because the old GoDaddy/Hostinger verification code went to a former employee's phone.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Development Timeline: 5 Stages From Brief to Live Launch",
            description:
                "See how long building a business website takes across 5 illustrated stages (brief, copy, UI design, build, launch QA) and prevent the top 4 project delays.",
            image: "https://www.matryxtechnology.com/website-timeline-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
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
                        How Long Does a Business Website Take? (5-Stage Timeline From Brief to Launch)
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
                    <BlogAtAGlance
                        summary="A well-scoped multi-page business website usually moves across 5 stages in roughly 2 to 4 weeks: discovery & brief lock (Days 1–3), content & asset gathering (Days 3–7), UI design & staging review (Week 2), frontend build & integrations (Weeks 2–3), and mobile QA, DNS/SSL & Search Console handover (final 2–4 days). Most delays happen from late copywriting, fragmented feedback, or unscoped features."
                        metrics={[
                            { label: "Basic Brochure Site", value: "1 to 2 Weeks" },
                            { label: "Multi-Page Business", value: "2 to 4 Weeks" },
                            { label: "Top Bottleneck", value: "Content & Approvals" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why &ldquo;it&apos;ll take 2 weeks&rdquo; often stretches into 2 months
                        </h2>
                        <p>
                            One of the first questions business owners ask when planning a launch is <strong>how long to build a business website</strong> — and why two quotes promise completely different dates. In reality, launches run on two parallel tracks: developer engineering and client decisions.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before locking dates, check our{" "}
                            <Link href="/website-development-quote-checklist" className="text-[#ff6b00] underline font-semibold">
                                website development quote checklist
                            </Link>{" "}
                            and decide which{" "}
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

                    <section id="data-breakdown" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Illustrative stage-by-stage project timeline (5 stages)
                        </h2>
                        <p className="text-sm text-black/70">
                            Illustrative pacing per Matryx Technology 2026 sprint tracking across standard multi-page builds (custom portals, e-commerce catalogs, or slow copy sign-offs extend schedules):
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

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 steps to hit your launch date without delays
                        </h2>
                        <ol className="space-y-3">
                            {timelineSteps.map((step, i) => (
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
                            3 common mistakes that delay website launches
                        </h2>
                        <div className="space-y-3">
                            {timelineMistakes.map((item) => (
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
                            <Link href="/website-development-quote-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Quote Checklist →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/website-handover-checklist-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Handover Checklist →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 5-Stage Launch Sprint & Readiness Sheet"
                        bonusDescription="Get our email copy of the exact pre-kickoff content & login checklist so your build hits launch on schedule."
                        bonusSummaryText="5-Stage Timeline Checklist: Days 1–3 Discovery & Brief -> Days 3–7 Copy & Photos -> Week 2 UI Staging -> Weeks 2–3 Build & Integrations -> Final 2–4 Days QA, DNS/SSL & Search Console Handover."
                        guideUrl="https://www.matryxtechnology.com/business-website-development-timeline"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="general" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
