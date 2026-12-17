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
    title: "Website Development Brief Template: 7 Sections for Exact Quotes",
    description:
        "Copy our 7-section website project brief template covering business goals, buyers, sitemap, integrations, content ownership, references & budget window.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-development-brief-template",
    },
    openGraph: {
        title: "Website Development Brief Template for Small Businesses",
        description:
            "Prepare a clear website brief with business goals, audiences, pages, features, content, examples, integrations, responsibilities and launch needs.",
        url: "https://www.matryxtechnology.com/website-development-brief-template",
        type: "article",
        images: [
            {
                url: "/hero-website-brief-template.svg",
                alt: "Website development brief template fields for goals, pages and features.",
            },
        ],
    },
};

const copyableBriefTemplate = `WEBSITE PROJECT BRIEF — [YOUR COMPANY NAME]

1. Business Overview & Main Goal
- What we do:
- Primary goal of this website (e.g. phone/WhatsApp enquiries, quote requests, consultation bookings):
- Success after launch looks like:

2. Target Audience & Geography
- Primary buyers (e.g. local clinic patients, B2B startups, India SMBs, global clients):
- Top 2 questions buyers ask before contacting us:

3. Proposed Pages & Sitemap
- Core pages needed (e.g. Home, Services, About, Work/Proof, Contact, Privacy Policy):
- Do distinct services need separate landing pages? (Yes / Not sure)

4. Features & Integrations
- Contact paths desired (Form / WhatsApp button / Click-to-call / Booking link):
- Destinations (Google Sheets / CRM / Gmail auto-acknowledgement):
- Special functions (Payments, user logins, blog/CMS, multilingual):

5. Content, Photos & Ownership
- Who will supply copy, logos, and team/work photos?
- Current domain registrar & hosting details (or confirm new registration in company name):

6. Design References (2–3 URLs + why you like them)
- Link 1:
- Link 2:

7. Timeline, Budget & Decision-Maker
- Target launch window:
- Approximate budget range:
- Final approver name & contact:`;

const faqs = [
    {
        q: "Does my website brief need to be completely finished before contacting a developer?",
        a: "No. Even answering 60% of the template — your core services, target buyers, 2–3 reference links, and contact goal — gives any studio enough context to hold a focused discovery call and resolve open platform or integration questions together.",
    },
    {
        q: "Why does sharing a written brief lead to more accurate website quotes?",
        a: "When multiple providers receive the exact same written page list, content responsibility note, and integration list, their proposals become apples-to-apples comparable instead of wildly different assumptions.",
    },
    {
        q: "Should we attach competitor URLs or design inspiration inside the brief?",
        a: "Yes — include 2 or 3 websites you admire and briefly note WHY (for instance 'clean navigation' or 'transparent pricing layout') rather than asking anyone to copy a site verbatim.",
    },
    {
        q: "What happens right after sending a website brief to Matryx Technology?",
        a: "We review your scope, confirm CMS vs custom Next.js options, clarify content/hosting ownership, and reply within 24 hours with a written milestone breakdown and quote.",
    },
    {
        q: "How long does filling out a website brief actually take?",
        a: "Around 15 minutes for a typical small-business website — answering simple bullet points about what you sell, who buys, desired pages, and contact actions is enough.",
    },
];

const briefSteps = [
    "Copy the 7-section brief template into Google Docs or Notion before reaching out to agencies.",
    "Write 2 clear sentences on what primary action visitors should take (quote, call, WhatsApp, or booking).",
    "List your exact initial pages (5–7 core pages is plenty for most SMB launches).",
    "Note integrations explicitly (Google Sheets lead sync, Razorpay, booking calendar, or login).",
    "Confirm who handles copywriting/photos and attach 2–3 admired design links with reasons why.",
];

const briefMistakes = [
    {
        mistake: "Messaging \"Need an agency-style site, price please\" with zero page or feature notes",
        example: "Developers have to guess whether you need 4 static pages or a custom booking dashboard, returning unusable ballpark quotes.",
    },
    {
        mistake: "Listing 5 competitor websites and saying \"combine them all\"",
        example: "Mixing conflicting styles without naming what you like about each leaves designers guessing layout priorities.",
    },
    {
        mistake: "Leaving out budget comfort window out of fear of overpaying",
        example: "Sharing an honest bracket (for instance ₹20k–₹50k vs ₹1.5L+) helps engineers recommend WordPress vs custom Next.js immediately.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Development Brief Template: 7 Sections for Faster, Accurate Quotes",
            description:
                "Copy our 7-section website project brief template covering business goals, buyers, sitemap, integrations, content ownership, references & budget window.",
            image: "https://www.matryxtechnology.com/hero-website-brief-template.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-development-brief-template",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Development Brief Template", item: "https://www.matryxtechnology.com/website-development-brief-template" },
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

export default function WebsiteBriefTemplatePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20filled%20out%20your%20Website%20Development%20Brief%20Template%20and%20want%20to%20get%20a%20clear%20quote%20and%20timeline.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-development-brief-template</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">PROJECT READINESS // COPYABLE TEMPLATE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Development Brief Template: 7 Sections to Get Accurate Quotes Fast
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Copy-paste template</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/hero-website-brief-template.svg"
                            alt="Website development brief template fields for goals, pages and features."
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
                        summary="Spending 15 minutes completing our 7-section website brief template — Business Goal, Buyers, Proposed Pages, Integrations, Content/Ownership, 2–3 Design References, and Target Launch/Budget Window — turns vague vendor guesswork into apples-to-apples itemized quotes. You don't need technical jargon: plain bullets on services and contact routes give any engineering studio enough clarity to scope accurately."
                        metrics={[
                            { label: "Template Sections", value: "7 Short Blocks" },
                            { label: "Prep Time Needed", value: "~15 Minutes" },
                            { label: "Payoff", value: "Comparable Quotes" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why &ldquo;How much for a website?&rdquo; returns mismatched guesses
                        </h2>
                        <p>
                            Sending &ldquo;How much for a business website?&rdquo; without context almost always returns wild guesses or generic packages. Spending 15 minutes filling out a clean <strong>website development brief template</strong> clarifies what you are building, speeds up estimation, and lets you compare resulting proposals fairly using our{" "}
                            <Link href="/website-development-quote-checklist" className="text-[#ff6b00] underline font-semibold">
                                website quote checklist
                            </Link>
                            .
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before writing your brief, review which{" "}
                            <Link href="/small-business-website-pages-india" className="text-[#ff6b00] underline font-semibold">
                                pages a small business website needs
                            </Link>
                            , weigh{" "}
                            <Link href="/wordpress-vs-custom-website-india" className="text-[#ff6b00] underline font-semibold">
                                WordPress vs custom builds
                            </Link>
                            , and explore realistic launch stages in our{" "}
                            <Link href="/business-website-development-timeline" className="text-[#ff6b00] underline font-semibold">
                                website development timeline guide
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Copyable 7-section website brief template
                        </h2>
                        <p className="text-sm text-black/75">
                            Copy this worksheet into Google Docs or Notion and fill in the lines you already know — leave &ldquo;Not sure&rdquo; wherever you want engineering guidance:
                        </p>
                        <pre className="overflow-x-auto rounded-2xl bg-neutral-950 text-neutral-100 p-5 sm:p-6 text-xs sm:text-sm font-mono leading-relaxed border border-black/15">
                            <code>{copyableBriefTemplate}</code>
                        </pre>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            What happens after you send the brief?
                        </h2>
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-brief-to-quote.svg"
                                alt="Workflow from website brief worksheet to discovery, itemized quote, and clean launch"
                                width={1200}
                                height={440}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80 pt-2">
                            {[
                                "A discovery call resolves open technical questions (CMS vs Next.js, booking links, payment gateways).",
                                "You receive an itemized scope proposal matching your exact pages, timeline, and budget window.",
                                "Domain, hosting, and source repository ownership terms are confirmed cleanly before kickoff.",
                            ].map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs sm:text-sm text-black/70">
                            When comparing providers who reply to your brief, use our{" "}
                            <Link href="/freelancer-vs-agency-website-development" className="text-[#ff6b00] underline font-semibold">
                                provider comparison guide
                            </Link>{" "}
                            and verify{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                handover requirements
                            </Link>{" "}
                            upfront.
                        </p>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to finalize your website brief
                        </h2>
                        <ol className="space-y-3">
                            {briefSteps.map((step, i) => (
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
                            3 common project brief mistakes
                        </h2>
                        <div className="space-y-3">
                            {briefMistakes.map((item) => (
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
                        title="Pre-Brief Readiness Scorer"
                        subtitle="Make sure your brief covers all 6 items before emailing agencies."
                        items={[
                            { label: "Primary customer conversion goal written down" },
                            { label: "Target audience & geography defined" },
                            { label: "Rough 5–10 page list drafted" },
                            { label: "Contact, booking, or payment needs noted" },
                            { label: "Content & photo provider clarified" },
                            { label: "2–3 reference links + target budget noted" },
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/website-development-quote-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Quote Checklist →</Link>
                            <Link href="/business-website-development-timeline" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Development Timeline →</Link>
                            <Link href="/small-business-website-pages-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Essential Small-Business Website Pages →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get the Editable Website Brief Worksheet Emailed"
                        bonusDescription="Send your email to receive a clean copy-paste brief checklist directly in your inbox, ready to share with any developer."
                        bonusSummaryText={copyableBriefTemplate}
                        guideUrl="https://www.matryxtechnology.com/website-development-brief-template"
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
