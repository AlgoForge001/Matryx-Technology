import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Building2, Briefcase, MapPin, Calendar, User, Check, Mail } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us — Matryx Technology",
        description:
            "Founded in March 2026 by Nashit Ansari in Mumbai. Matryx Technology builds websites, SaaS MVPs, mobile apps & AI automation worldwide.",
        alternates: {
            canonical: "https://www.matryxtechnology.com/about",
        },
        openGraph: {
            title: "About Us — Matryx Technology",
            description:
                "Founded in March 2026 by Nashit Ansari in Mumbai. Matryx Technology builds websites, SaaS MVPs, mobile apps & AI automation worldwide.",
            url: "https://www.matryxtechnology.com/about",
            type: "website",
            images: [{ url: "/landing.jpg", alt: "About Matryx Technology" }],
        },
};

const companyFacts = [
    { icon: User, label: "Founder", value: "Nashit Ansari" },
    { icon: Calendar, label: "Founded", value: "March 2026" },
    { icon: MapPin, label: "Location", value: "Mumbai, India" },
    { icon: Building2, label: "Delivery", value: "Worldwide Remote" },
];

const collaborators = [
    {
        name: "Techinnosphere",
        role: "Technology & Digital Collaboration",
        url: "https://www.techinnosphere.com",
        displayUrl: "www.techinnosphere.com",
        summary:
            "Collaborated on client engineering, web delivery, and technical implementation across business projects.",
    },
    {
        name: "DigitalMediaBombay",
        role: "Digital & Brand Collaboration",
        url: "https://www.digitalmediabombay.com",
        displayUrl: "www.digitalmediabombay.com",
        summary:
            "Worked alongside digital marketing and brand teams to ship conversion-ready client websites and campaign builds.",
    },
];

const deliveredWork = [
    {
        category: "SaaS Product",
        title: "Car Services SaaS Platform",
        detail: "Built a SaaS product tailored for car service operations, bookings, and workflow management.",
    },
    {
        category: "Websites",
        title: "Schools & Educational Institutions",
        detail: "Designed and built clean, easy-to-navigate websites for schools with admissions and info pages.",
    },
    {
        category: "Websites",
        title: "Chartered Accountants (CA)",
        detail: "Professional service websites for CA practitioners to showcase tax, audit, and compliance services.",
    },
    {
        category: "Websites",
        title: "Doctors & Medical Clinics",
        detail: "Trust-focused websites for doctors and clinics with clear profiles, treatments, and appointment inquiry flows.",
    },
    {
        category: "Mobile Apps",
        title: "Custom Mobile Applications",
        detail: "Built custom mobile applications for Android and cross-platform users using Kotlin, Flutter, and React Native.",
    },
    {
        category: "Web & Automation",
        title: "Business Websites & AI Workflows",
        detail: "Custom websites, landing pages, SEO/GEO setups, and everyday AI automations for growing businesses.",
    },
];

const aboutFaqs = [
    {
        q: "What is Matryx Technology?",
        a: "Matryx Technology is an independent software and digital solutions studio based in Mumbai, India, serving startups, professionals, and businesses worldwide across website development, SaaS products, mobile app building (Kotlin, Flutter, React Native), AI workflow automation, and SEO & GEO.",
    },
    {
        q: "Who founded Matryx Technology and when?",
        a: "Matryx Technology was founded in March 2026 by Nashit Ansari in Mumbai, Maharashtra, India.",
    },
    {
        q: "What companies and industries has Matryx Technology worked with?",
        a: "Matryx Technology has collaborated with teams including Techinnosphere and DigitalMediaBombay, and has delivered websites for schools, Chartered Accountants (CAs), and doctors & medical clinics, custom mobile apps, and a Car Services SaaS platform.",
    },
];

const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "AboutPage",
            name: "About Matryx Technology",
            url: "https://www.matryxtechnology.com/about",
            about: {
                "@id": "https://www.matryxtechnology.com/#organization",
            },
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
                    name: "About Us",
                    item: "https://www.matryxtechnology.com/about",
                },
            ],
        },
        {
            "@type": "FAQPage",
            mainEntity: aboutFaqs.map((faq) => ({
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

export default function AboutPage() {
    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
            />
            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Back to Home</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    about / matryx-technology
                </span>
            </div>

            {/* Hero Split */}
            <section className="w-full grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-black/10 border-b border-black/10">
                <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                            01 // ABOUT MATRYX TECHNOLOGY
                        </div>
                        <h1 className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black mb-5">
                            Built in Mumbai, shipping software worldwide
                        </h1>
                        <p className="text-base sm:text-lg text-black/75 leading-relaxed max-w-[650px] mb-5">
                            Matryx Technology was founded in <strong>March 2026</strong> by{" "}
                            <strong>Nashit Ansari</strong> in <strong>Mumbai, India</strong> with a straightforward goal: build clean, reliable software without inflated agency layers or empty buzzwords.
                        </p>
                        <p className="text-sm sm:text-base text-black/65 leading-relaxed max-w-[650px]">
                            From custom websites and mobile apps to SaaS products, practical AI automations, and SEO/GEO growth, we work directly with founders, professionals, and businesses around the world.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <Link
                                href="/#contact"
                                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_16px_rgba(255,107,0,0.22)]"
                            >
                                <span>Work With Us</span>
                                <ArrowUpRight
                                    size={16}
                                    strokeWidth={2.5}
                                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </Link>
                            <Link
                                href="/#services"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                            >
                                <span>Explore Services</span>
                            </Link>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-black/60">
                            <span>CONNECT:</span>
                            <a
                                href="https://clutch.co/profile/matryx-technology"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-black/80 hover:text-[#ff6b00] transition-colors underline underline-offset-4"
                            >
                                <span>Clutch</span>
                                <ArrowUpRight size={12} />
                            </a>
                            <a
                                href="https://www.youtube.com/@matryxtechnologyofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-black/80 hover:text-[#ff6b00] transition-colors underline underline-offset-4"
                            >
                                <span>YouTube</span>
                                <ArrowUpRight size={12} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/ansari-mohd-nashit-mohd-naseem-82217a372"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-black/80 hover:text-[#ff6b00] transition-colors underline underline-offset-4"
                            >
                                <span>LinkedIn</span>
                                <ArrowUpRight size={12} />
                            </a>
                            <a
                                href="https://x.com/Nashit_Matryx"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-black/80 hover:text-[#ff6b00] transition-colors underline underline-offset-4"
                            >
                                <span>X (@Nashit_Matryx)</span>
                                <ArrowUpRight size={12} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Facts Grid */}
                <div className="flex flex-col divide-y divide-black/10 bg-neutral-50/40">
                    <div className="px-6 sm:px-8 py-5 font-mono text-xs text-black/50 uppercase tracking-wider flex items-center justify-between">
                        <span>company.profile()</span>
                        <span>status: active</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-black/10 flex-1">
                        {companyFacts.map((fact, idx) => {
                            const Icon = fact.icon;
                            return (
                                <div
                                    key={fact.label}
                                    className={`p-6 sm:p-8 flex flex-col justify-between bg-white hover:bg-neutral-50/60 transition-colors ${
                                        idx >= 2 ? "sm:border-t sm:border-black/10" : ""
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                                            {fact.label}
                                        </span>
                                        <Icon size={16} className="text-[#ff6b00]" />
                                    </div>
                                    <span className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                                        {fact.value}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Agency Collaborations */}
            <section className="w-full border-b border-black/10">
                <div className="px-6 sm:px-10 lg:px-12 py-10 sm:py-12 border-b border-black/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                            02 // EXPERIENCE &amp; COLLABORATIONS
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Companies &amp; Teams We&apos;ve Worked With
                        </h2>
                    </div>
                    <span className="font-mono text-xs text-black/55">
                        {"// real industry & agency delivery experience"}
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/10">
                    {collaborators.map((company) => (
                        <div
                            key={company.name}
                            className="p-6 sm:p-10 lg:p-12 bg-white hover:bg-neutral-50/60 transition-colors flex flex-col justify-between gap-6"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#ff6b00] uppercase tracking-wider font-bold">
                                        <Briefcase size={14} />
                                        <span>{company.role}</span>
                                    </span>
                                </div>
                                <h3 className="text-2xl font-extrabold text-black tracking-tight mb-3">
                                    {company.name}
                                </h3>
                                <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                                    {company.summary}
                                </p>
                            </div>

                            <a
                                href={company.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-black/15 bg-neutral-50 hover:bg-black hover:border-black hover:text-white text-black text-xs font-mono font-semibold transition-colors w-fit"
                            >
                                <span>{company.displayUrl}</span>
                                <ArrowUpRight
                                    size={14}
                                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </a>
                        </div>
                    ))}
                </div>
            </section>

            {/* Delivered Products & Industries Served */}
            <section className="w-full border-b border-black/10">
                <div className="px-6 sm:px-10 lg:px-12 py-10 sm:py-12 border-b border-black/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                            03 // PRODUCTS &amp; INDUSTRIES SERVED
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Work Delivered Across Real Businesses
                        </h2>
                    </div>
                    <span className="font-mono text-xs text-black/55">
                        {"// websites, mobile apps & saas products shipped"}
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 sm:px-10 lg:px-12 py-10 sm:py-12 bg-white">
                    {deliveredWork.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-xl border border-black/10 bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#ff6b00]/50 transition-colors"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="rounded-md bg-neutral-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-black/75">
                                        {item.category}
                                    </span>
                                    <span className="w-5 h-5 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center">
                                        <Check size={12} strokeWidth={3} />
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-black tracking-tight mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                                    {item.detail}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quick Facts Q&A (GEO / AI Search Clarity) */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-12 bg-white">
                <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                    04 // QUICK FACTS
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-6">
                    About Matryx Technology at a Glance
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {aboutFaqs.map((faq) => (
                        <div
                            key={faq.q}
                            className="rounded-xl border border-black/10 bg-neutral-50/50 p-6 space-y-2"
                        >
                            <h3 className="text-base font-bold text-black">{faq.q}</h3>
                            <p className="text-xs sm:text-sm text-black/70 leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom Contact CTA */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-neutral-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-[680px]">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                        let&apos;s collaborate
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-2">
                        Looking to build a website, mobile app, SaaS, or automation?
                    </h2>
                    <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                        Work directly with Nashit Ansari and Matryx Technology — based in Mumbai, serving clients worldwide.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <Link
                        href="/#contact"
                        className="group inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_20px_rgba(255,107,0,0.25)]"
                    >
                        <span>Start a Conversation</span>
                        <ArrowUpRight
                            size={17}
                            strokeWidth={2.5}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                    <a
                        href="mailto:nashit@matryxtechnology.com"
                        className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                    >
                        <Mail size={16} />
                        <span>Email Directly</span>
                    </a>
                </div>
            </section>
        </main>
    );
}
