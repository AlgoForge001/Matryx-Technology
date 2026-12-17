import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Essential Pages for a Small-Business Website in India",
    description:
        "Plan a useful business website with the right pages for services, proof, contact, FAQs and customer next steps.",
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
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Which Pages Does a Small-Business Website Need?",
            description:
                "Plan a useful business website with the right pages for services, proof, contact, FAQs and customer next steps.",
            image: "https://www.matryxtechnology.com/small-business-sitemap.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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
                        Which Pages Does a Small-Business Website Need?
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
                    <section className="space-y-4 text-base sm:text-lg">
                        <p>
                            Planning the right <strong>pages for a small business website</strong> comes down to one principle: start with what a visitor wants to verify before contacting you, not a bloated menu copied from a huge enterprise.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            When navigation mirrors real buyer tasks — checking what you offer, verifying your track record, seeing pricing context, and reaching you cleanly — even a lean 6-page website converts well.
                        </p>
                    </section>

                    <section className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Core pages most service businesses need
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
                            <Link href="/landing-page-vs-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Landing Page vs Full Website →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Visitors But No Enquiries? →</Link>
                            <Link href="/website-development-quote-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Quote Checklist →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">DPDP Website Readiness Guide →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Want help planning your website sitemap?</h2>
                        <p className="text-sm sm:text-base text-black/75">Tell us what services you sell and we&apos;ll suggest a clean, conversion-focused page structure and quote within 24 hours.</p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Plan Your Website</span>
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
