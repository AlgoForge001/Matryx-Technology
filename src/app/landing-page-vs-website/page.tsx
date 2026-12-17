import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Landing Page vs Website: Which Does Your Business Need?",
    description:
        "Compare a focused landing page with a full business website by campaign goals, service range, customer questions and future content needs.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/landing-page-vs-website",
    },
    openGraph: {
        title: "Landing Page vs Website: Which Does Your Business Need?",
        description:
            "Compare a focused landing page with a full business website by campaign goals, service range, customer questions and future content needs.",
        url: "https://www.matryxtechnology.com/landing-page-vs-website",
        type: "article",
        images: [
            {
                url: "/landing-vs-website-hero.jpg",
                alt: "Wireframe comparison of a landing page and a full business website.",
            },
        ],
    },
};

const formatComparison = [
    {
        dimension: "Primary Visitor Intent",
        landingPage: "Paid search, social ads, or outbound email clicks focused on one single offer.",
        website: "Buyers checking your credibility, comparing multiple services, or discovering you via Google & AI Search.",
    },
    {
        dimension: "Navigation & Distractions",
        landingPage: "Minimal or zero top navigation so visitors stay focused on one clear enquiry/booking action.",
        website: "Structured header linking Home, individual Services, About, Case Studies, Blogs, and Contact.",
    },
    {
        dimension: "Organic SEO Coverage",
        landingPage: "Limited — targets one narrow offer cleanly, rarely builds broad informational authority alone.",
        website: "Strong — dedicated service pages plus guides support multiple buyer queries across India or globally.",
    },
    {
        dimension: "Speed to Launch",
        landingPage: "Fastest path to test a new campaign, SaaS waitlist, or single clinic/consulting package.",
        website: "Requires planning sitemap copy, proof assets, and interlinked pages upfront.",
    },
];

const scenarios = [
    {
        title: "1. Single Paid Ad Offer or Product Waitlist",
        recommendation: "Start With a Focused Landing Page",
        detail: "If you are running Google or Instagram ads for one specific offer (e.g., a free dental implant consultation or a SaaS beta waitlist), a single focused page avoids leaking ad clicks to unrelated menu links.",
    },
    {
        title: "2. Local Service Firm or Multi-Offer Studio",
        recommendation: "Build a Structured Multi-Page Website",
        detail: "If customers search for 3–5 distinct services, read your About story, check pricing context, and want proof of past work before reaching out, a full multi-page business site builds deeper trust.",
    },
    {
        title: "3. Growing Brand Combining Ads + Organic SEO",
        recommendation: "Full Website + Dedicated Campaign Landing Pages",
        detail: "Most mature businesses keep a clean multi-page site as their home base while spinning up dedicated landing pages for specific seasonal offers or ad campaigns.",
    },
];

const faqs = [
    {
        q: "Do landing pages always convert better than a full website?",
        a: "No. Landing pages work well for focused ad traffic that matches one specific offer, whereas buyers arriving through referral or organic search often want to read your About page, multiple service specs, and FAQs before submitting a form.",
    },
    {
        q: "Can a single landing page grow into a full business website later?",
        a: "Yes — especially when built cleanly on a modular Next.js or component stack. You can start with one campaign page to validate demand and add dedicated Services, About, and Blog routes cleanly later without throwing away your foundation.",
    },
    {
        q: "How should enquiries from a campaign landing page be handled?",
        a: "Connect the landing form directly to Google Sheets or a CRM with instant team alerts and opt-in acknowledgements so paid ad leads never wait hours in an unmonitored inbox.",
    },
    {
        q: "How much difference is there in build cost between the two?",
        a: "A single focused landing page costs significantly less and launches faster than a multi-page custom site. See exact India ranges in our website cost guide.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Should You Build a Landing Page or a Full Website?",
            description:
                "Compare a focused landing page with a full business website by campaign goals, service range, customer questions and future content needs.",
            image: "https://www.matryxtechnology.com/landing-vs-website-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            mainEntityOfPage: "https://www.matryxtechnology.com/landing-page-vs-website",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Landing Page vs Website", item: "https://www.matryxtechnology.com/landing-page-vs-website" },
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

export default function LandingPageVsWebsitePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Landing%20Page%20vs%20Website%20guide%20and%20want%20help%20choosing%20which%20to%20launch%20first.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / landing-page-vs-website</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">FORMAT COMPARISON // STRATEGY GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Should You Build a Landing Page or a Full Website?
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Format decision</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                        <Image
                            src="/landing-vs-website-hero.jpg"
                            alt="Wireframe comparison of a landing page and a full business website."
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
                            Deciding between a <strong>landing page vs website</strong> is one of the smartest ways to avoid overspending on pages you don&apos;t need — or launching a one-page site that fails to rank or answer buyer questions.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Both formats serve distinct jobs in{" "}
                            <Link href="/services/websites" className="text-[#ff6b00] underline font-semibold">
                                custom website &amp; landing page development
                            </Link>
                            . Choose based on how visitors find you, how many offers you sell, and what proof buyers expect before messaging you.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Compare campaign, service and trust needs
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Factor</th>
                                        <th className="p-4 font-bold">Focused Landing Page</th>
                                        <th className="p-4 font-bold">Full Multi-Page Website</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {formatComparison.map((row) => (
                                        <tr key={row.dimension} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.dimension}</td>
                                            <td className="p-4 text-black/75">{row.landingPage}</td>
                                            <td className="p-4 text-black/75">{row.website}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                            <Image
                                src="/diagram-landing-vs-website.svg"
                                alt="Wireframe comparison of campaign landing page versus full business website"
                                width={1200}
                                height={520}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Which format fits these business scenarios?
                        </h2>
                        <div className="space-y-4">
                            {scenarios.map((item) => (
                                <div key={item.title} className="rounded-xl border border-black/10 bg-white p-6 space-y-1.5 text-sm">
                                    <div className="font-mono text-xs font-bold text-[#ff6b00] uppercase">{item.recommendation}</div>
                                    <h3 className="text-lg font-bold text-black">{item.title}</h3>
                                    <p className="text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            For multi-page planning, see which{" "}
                            <Link href="/small-business-website-pages-india" className="text-[#ff6b00] underline font-semibold">
                                essential pages a small-business website needs
                            </Link>
                            . For paid campaign lead handling, wire your landing form using our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                contact form to Sheets and WhatsApp automation guide
                            </Link>{" "}
                            with clear consent checkboxes per our{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP form notice checklist
                            </Link>
                            .
                        </p>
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
                            <Link href="/small-business-website-pages-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Essential Small-Business Website Pages →</Link>
                            <Link href="/website-cost-in-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Cost in India →</Link>
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Automate Website Leads →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website &amp; Landing Page Services →</Link>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Start lean or build the complete site?</h2>
                        <p className="text-sm sm:text-base text-black/75">Tell us how customers discover you and we&apos;ll recommend whether a focused launch page or a multi-page website makes more financial sense right now.</p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Get Recommendation &amp; Quote</span>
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
