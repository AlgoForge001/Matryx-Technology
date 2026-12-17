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
    title: "7 Essential Pages for a Small-Business Website in India",
    description:
        "Plan a lean 5–7 page business website in India covering Homepage, Services, About, Work Proof, Contact, Pricing FAQs, and Privacy Rights without bloated menus.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/small-business-website-pages-india",
    },
    openGraph: {
        title: "Essential Pages for a Small-Business Website in India",
        description:
            "Plan a useful business website with the right pages for services, proof, contact, FAQs and customer next steps.",
        url: "https://www.matryxtechnology.com/small-business-website-pages-india",
        type: "article",
        images: [
            {
                url: "/small-business-sitemap.jpg",
                alt: "Example sitemap showing essential pages for a small-business website.",
            },
        ],
    },
};

const corePages = [
    {
        page: "1. Homepage (/)",
        role: "States clearly who you help, what you offer, where you operate, and gives one obvious next step (Request Quote / Book Call / WhatsApp).",
    },
    {
        page: "2. Services Overview & Individual Service Pages (/services/*)",
        role: "Dedicated pages when you offer distinct services (for example Website Development vs. AI Automation vs. Mobile Apps) so buyers and search engines find targeted answers.",
    },
    {
        page: "3. About Page (/about)",
        role: "Introduces the founder or leadership team, company background, verified industry collaborations, and real delivered work to establish trust.",
    },
    {
        page: "4. Proof, Case Studies or Portfolio",
        role: "Shows real client examples, verticals served, screenshots, or testimonials rather than generic claims.",
    },
    {
        page: "5. Contact Page (/contact)",
        role: "Clean enquiry form (only necessary fields), direct email/phone/WhatsApp options, business city, and expected reply steps.",
    },
    {
        page: "6. Pricing Context & FAQs",
        role: "Answers recurring buyer questions upfront — budget ranges, timelines, and post-launch support — filtering out mismatched enquiries.",
    },
    {
        page: "7. Privacy Notice & Data Rights Pages (/privacy-policy, /your-data)",
        role: "Explains how enquiry form details or cookies/analytics are used and gives visitors an easy contact route for data questions.",
    },
];

const firmComparison = [
    {
        type: "Local Service Firm (Clinic, Car Workshop, Tuition/School)",
        priorityPages: "Homepage, individual Treatment/Course pages, Timings & Address/Map, Doctor/Faculty profile, Appointment/WhatsApp booking.",
    },
    {
        type: "Professional Practice (Chartered Accountant, Consultant, Studio)",
        priorityPages: "Homepage, specialized Service pages (Tax/Audit, Advisory, Engineering), Founder credentials & client verticals, FAQ/Guides, Consultation form.",
    },
];

const faqs = [
    {
        q: "How many pages does a small-business website actually need to launch?",
        a: "Most businesses start cleanly with 5 to 7 purposeful pages: Home, Services (or 2–4 specific service pages), About, Proof/Work, Contact, and a clear Privacy Notice.",
    },
    {
        q: "Should every service be on one long page or separate pages?",
        a: "If services target completely different buyers — such as Dental Implants vs. Teeth Cleaning, or Website Building vs. SaaS Development — separate dedicated pages convert better and help search engines understand each offering clearly.",
    },
    {
        q: "Do I need a blog section right at launch?",
        a: "Only if you plan to publish useful, original answers to real customer questions. An empty blog with two placeholder posts hurts credibility more than leaving it off until you're ready.",
    },
    {
        q: "Should I create city pages for every town in India?",
        a: "No. Creating repetitive city-swapped doorway pages for locations you don't genuinely serve hurts user trust and violates search spam guidelines.",
    },
    {
        q: "Where should links to Privacy Policy and Data Rights live?",
        a: "Place them cleanly in the global site footer and directly inside enquiry form consent notices so visitors and crawlers can access them from every page.",
    },
];

const sitemapSteps = [
    "Map the top 3 questions buyers ask before trusting you (services offered, proof, contact options).",
    "Separate distinct services onto individual URLs so search engines index each specialty clearly.",
    "Include an honest About page showing founder, Mumbai/city base, and delivered sector work.",
    "Wire Contact with 1 primary action (form/booking) plus WhatsApp/call instead of clutter.",
    "Add Privacy Policy and Data Rights pages early ahead of May 2027 DPDP enforcement.",
];

const sitemapMistakes = [
    {
        mistake: "Launching with an empty \"Blog\" tab containing 1 generic AI test post",
        example: "Buyers click the nav tab and question whether the company is still active — hide Blog until real guides go live.",
    },
    {
        mistake: "Spinning up 30 doorway pages swapping city names on identical text",
        example: "Per Google Search Central spam policies, thin location-swapped pages undermine site trust instead of ranking.",
    },
    {
        mistake: "Hiding phone, WhatsApp, and pricing context completely behind a login/popup",
        example: "Serious business buyers bounce within seconds when basic credibility details are missing.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "7 Essential Pages Every Small-Business Website in India Needs",
            description:
                "Plan a lean 5–7 page business website in India covering Homepage, Services, About, Work Proof, Contact, Pricing FAQs, and Privacy Rights without bloated menus.",
            image: "https://www.matryxtechnology.com/small-business-sitemap.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/small-business-website-pages-india",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Essential Pages for Small-Business Websites", item: "https://www.matryxtechnology.com/small-business-website-pages-india" },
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

export default function SmallBusinessWebsitePagesPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Essential%20Website%20Pages%20guide%20and%20want%20help%20planning%20the%20structure%20of%20our%20site.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / small-business-website-pages-india</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">WEBSITE ARCHITECTURE // PLANNING GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        7 Essential Pages Every Small-Business Website in India Needs
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Site structure &amp; sitemap</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/small-business-sitemap.jpg"
                            alt="Example sitemap showing essential pages for a small-business website."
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
                        summary="Most Indian small-business websites convert best with a lean 5 to 7 page architecture: Homepage, dedicated Service pages (rather than cramming distinct offers onto one URL), About & Founder story, Real Proof/Work examples, clear Contact page, transparent Pricing Context & FAQs, and Privacy/Data Rights notices. Skipping bloated placeholder pages speeds up launch and strengthens Google search clarity."
                        metrics={[
                            { label: "Recommended Core", value: "5 to 7 Pages" },
                            { label: "SEO Structure", value: "1 URL per Service" },
                            { label: "Skip at v1", value: "Empty Blog / Doorways" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why bloated menus delay launch without bringing extra leads
                        </h2>
                        <p>
                            Planning the right <strong>pages for a small business website</strong> comes down to one principle: mirror what a buyer wants to check before reaching out — what you offer, proof you can deliver, transparent pricing context, and how to contact you quickly.
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Core pages most service businesses need (7 essentials)
                        </h2>
                        <div className="space-y-3">
                            {corePages.map((item) => (
                                <div key={item.page} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-1.5">
                                    <h3 className="text-base sm:text-lg font-bold text-black">{item.page}</h3>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.role}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs sm:text-sm text-black/70">
                            When setting up contact forms and privacy notices, check our{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP readiness guide for small business websites
                            </Link>{" "}
                            for technical form and consent practices (note: that guide is technical information, not legal advice).
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Tailoring page choices by business type
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {firmComparison.map((row) => (
                                <div key={row.type} className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2 text-sm">
                                    <h3 className="text-base font-bold text-black">{row.type}</h3>
                                    <p className="text-black/75 leading-relaxed">{row.priorityPages}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-white p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Pages to skip until you actually need them
                        </h2>
                        <ul className="space-y-2 text-sm sm:text-base text-black/80">
                            {[
                                "Empty News/Blog sections that won't be updated after launch.",
                                "Separate pages for dozens of unserved cities just to stuff keywords.",
                                "Complex client portal logins when a clean booking or contact form suffices for v1.",
                            ].map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to map your website sitemap
                        </h2>
                        <ol className="space-y-3">
                            {sitemapSteps.map((step, i) => (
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
                            3 common sitemap mistakes
                        </h2>
                        <div className="space-y-3">
                            {sitemapMistakes.map((item) => (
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
                        title="Small-Business Sitemap Readiness Scorer"
                        subtitle="Confirm your core pages cover buyer trust and indexing essentials."
                        items={[
                            { label: "Clear above-the-fold offer & CTA on Homepage" },
                            { label: "Dedicated URLs per core service" },
                            { label: "Founder / About & location credibility page" },
                            { label: "Real client sector proof / work portfolio" },
                            { label: "Clean Contact form + WhatsApp/call path" },
                            { label: "Privacy Policy & Data Rights (/your-data) linked" },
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
                            <Link href="/landing-page-vs-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Landing Page vs Full Website →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Visitors But No Enquiries? →</Link>
                            <Link href="/website-development-quote-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Quote Checklist →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">DPDP Website Readiness Guide →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 7-Page Business Website Sitemap Blueprint"
                        bonusDescription="Get our email sitemap checklist showing what each core page should answer before writing content."
                        bonusSummaryText="7-Page Business Sitemap: 1) Homepage 2) Individual Service Pages 3) About & Credentials 4) Real Work Proof 5) Contact Form & Direct Channels 6) Pricing Context & FAQs 7) Privacy Policy & Data Rights."
                        guideUrl="https://www.matryxtechnology.com/small-business-website-pages-india"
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
