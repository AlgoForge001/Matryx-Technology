import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MapPin, MessageSquare, Code2, Sparkles, ShieldCheck } from "lucide-react";

const PAGE_URL = "https://www.matryxtechnology.com/web-development-agency-mumbai";

export const metadata: Metadata = {
    title: "Web Development Company in Mumbai | Design, SaaS & AI",
    description:
        "Need a web development company in Mumbai? Matryx Technology offers website design, Next.js apps, SaaS MVPs & AI automation with direct engineering.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "Web Development Company in Mumbai | Matryx Technology",
        description:
            "Mumbai-based web development company led by Nashit Ansari. Website design, Next.js apps, SaaS MVPs, mobile apps, AI automation & SEO/GEO.",
        url: PAGE_URL,
        type: "website",
        images: [{ url: "/landing.jpg", alt: "Web Development Company in Mumbai — Matryx Technology" }],
    },
};

const coreServices = [
    {
        code: "01 // WEBSITES",
        title: "Custom Business Websites & Next.js Builds",
        summary:
            "Fast, mobile-first business websites, landing pages, school portals, clinic websites, and CA practitioner sites built on Next.js, React, or clean WordPress.",
        href: "/services/websites",
        linkText: "Explore Website Building",
    },
    {
        code: "02 // SAAS & WEB APPS",
        title: "SaaS MVPs, Client Portals & Dashboards",
        summary:
            "Custom dashboards, booking portals, user authentication, and Razorpay or Stripe billing flows designed to take your software product from idea to live users.",
        href: "/services/saas",
        linkText: "Explore SaaS Development",
    },
    {
        code: "03 // AI AUTOMATION",
        title: "AI Chatbots, Lead Routing & Workflow Automation",
        summary:
            "Practical n8n, Make, Zapier, WhatsApp Business API, and Google Sheets automations that turn incoming Mumbai or global enquiries into immediate follow-ups.",
        href: "/services/ai-automation",
        linkText: "Explore AI Automation",
    },
    {
        code: "04 // MOBILE APPS",
        title: "Android (Kotlin), Flutter & React Native Apps",
        summary:
            "Production mobile applications for iOS and Android built with clean APIs, push notifications, and reliable backend integration.",
        href: "/services/mobile-apps",
        linkText: "Explore Mobile Development",
    },
    {
        code: "05 // SEO & GEO",
        title: "Technical SEO & Generative Engine Optimization",
        summary:
            "Structured JSON-LD schema, canonical architecture, Core Web Vitals optimization, Google Search Console setup, and GEO signals for Google and AI search engines.",
        href: "/services/seo-geo",
        linkText: "Explore SEO & GEO",
    },
    {
        code: "06 // SOCIAL & VIDEO",
        title: "Social Media Management & Video Production",
        summary:
            "YouTube channel management, Instagram Reels, Facebook page operations, and short-form video shooting for Mumbai brands building local authority.",
        href: "/services/social-media",
        linkText: "Explore Social Media Services",
    },
];

const sectorExperience = [
    "Custom car-service operations SaaS platform",
    "Websites for schools and educational institutions",
    "Professional service websites for Chartered Accountants (CA)",
    "Appointment-focused websites for doctors and medical clinics",
    "Technical web delivery alongside Mumbai partners including Techinnosphere and DigitalMediaBombay",
];

const faqs = [
    {
        q: "Where is Matryx Technology located in Mumbai?",
        a: "Matryx Technology is founded and operated from Mumbai, Maharashtra, India by Nashit Ansari (established March 2026), collaborating directly with clients across Mumbai — including Andheri, Bandra, BKC, Lower Parel, Powai, Navi Mumbai, and Thane — as well as businesses worldwide.",
    },
    {
        q: "How is working with Matryx Technology different from a large Mumbai agency?",
        a: "You work directly with the founder and lead engineer scoping, designing, and shipping your code rather than getting passed through sales representatives and junior account managers. Every build follows clear scope documents, source code ownership, and direct communication.",
    },
    {
        q: "How much does website development cost in Mumbai?",
        a: "Website pricing depends on page count, custom UI vs CMS setup, booking or payment integrations, and SEO scope. Check our transparent Website Cost in India breakdown for typical ranges, or send a short brief for an exact fixed-scope quote.",
    },
    {
        q: "Do we get full ownership of our domain, hosting, and code?",
        a: "Yes. Every client retains direct billing and admin control over their domain registrar, DNS, hosting account, analytics, and GitHub source repository — documented in our standard website handover checklist.",
    },
    {
        q: "Can you meet or coordinate remotely for Mumbai projects?",
        a: "Yes. We support remote discovery calls, WhatsApp/email coordination, and scheduled Mumbai project consultations depending on project scope.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": ["ProfessionalService", "Organization"],
            "@id": "https://www.matryxtechnology.com/#organization",
            name: "Matryx Technology",
            url: "https://www.matryxtechnology.com",
            logo: {
                "@type": "ImageObject",
                url: "https://www.matryxtechnology.com/icon.png",
            },
            image: "https://www.matryxtechnology.com/landing.jpg",
            description:
                "Matryx Technology is a Mumbai-based independent web development agency and software engineering studio led by Nashit Ansari, specializing in custom websites, Next.js apps, SaaS MVPs, mobile apps, AI automation, and technical SEO & GEO.",
            foundingDate: "2026-03",
            email: "contact@matryxtechnology.com",
            telephone: "+91-9137857420",
            address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
            },
            areaServed: [
                { "@type": "City", name: "Mumbai" },
                { "@type": "City", name: "Navi Mumbai" },
                { "@type": "City", name: "Thane" },
                { "@type": "Country", name: "India" },
                "Worldwide",
            ],
            founder: {
                "@type": "Person",
                "@id": "https://www.matryxtechnology.com/#founder",
                name: "Nashit Ansari",
                url: "https://www.matryxtechnology.com/about",
                sameAs: [
                    "https://x.com/Nashit_Matryx",
                    "https://www.linkedin.com/in/ansari-mohd-nashit-mohd-naseem-82217a372",
                ],
            },
            sameAs: [
                "https://www.instagram.com/matryx_technology?igsh=MWJzM3V4c2F2Z21xOQ==",
                "https://www.youtube.com/@matryxtechnologyofficial",
                "https://github.com/matryx-technology",
                "https://clutch.co/profile/matryx-technology",
            ],
        },
        {
            "@type": "WebPage",
            name: "Web Development Agency in Mumbai — Matryx Technology",
            url: PAGE_URL,
            isPartOf: { "@id": "https://www.matryxtechnology.com/#website" },
            about: { "@id": "https://www.matryxtechnology.com/#organization" },
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "About", item: "https://www.matryxtechnology.com/about" },
                { "@type": "ListItem", position: 3, name: "Web Development Agency in Mumbai", item: PAGE_URL },
            ],
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: item.a,
                },
            })),
        },
    ],
};

export default function WebDevelopmentAgencyMumbaiPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%27m%20looking%20for%20a%20web%20development%20agency%20in%20Mumbai%20and%20want%20to%20discuss%20our%20project.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Top Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Back to Home</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    mumbai / web-development-agency
                </span>
            </div>

            {/* Hero */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="max-w-[1120px]">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        <MapPin size={14} />
                        <span>MUMBAI, MAHARASHTRA · FOUNDER-LED WEB &amp; SOFTWARE AGENCY</span>
                    </div>
                    <h1 className="text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black mb-6">
                        Web Development Company in Mumbai for Websites, SaaS &amp; AI Automation
                    </h1>
                    <p className="text-base sm:text-xl text-black/75 leading-relaxed max-w-[820px] mb-8">
                        <strong>Matryx Technology</strong> is an independent <strong>web development company in Mumbai</strong>{" "}
                        and website design studio led by founder <strong>Nashit Ansari</strong>. As a hands-on{" "}
                        <strong>website design company in Mumbai</strong>, we build fast business websites, Next.js web
                        applications, SaaS MVPs, mobile apps, and practical AI automations for Mumbai companies and
                        global clients — with direct engineer access and transparent code ownership.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors"
                        >
                            <span>Request a Free Project Quote</span>
                            <ArrowUpRight size={16} />
                        </Link>
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/15 bg-white hover:bg-neutral-50 text-black text-sm font-semibold transition-colors"
                        >
                            <MessageSquare size={15} />
                            <span>Chat on WhatsApp</span>
                        </a>
                        <Link
                            href="/website-cost-in-india"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/15 bg-neutral-50 hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                        >
                            <span>See Website Cost Guide</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Core Services Grid */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-neutral-50/50">
                <div className="max-w-[1120px]">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                        WEB DEVELOPMENT SERVICES IN MUMBAI
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-8">
                        What Matryx Technology Builds
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coreServices.map((service) => (
                            <div
                                key={service.code}
                                className="rounded-xl border border-black/10 bg-white p-6 flex flex-col justify-between hover:border-[#ff6b00]/40 transition-colors"
                            >
                                <div>
                                    <div className="font-mono text-[11px] font-bold text-[#ff6b00] uppercase tracking-wider mb-2">
                                        {service.code}
                                    </div>
                                    <h3 className="text-lg font-bold text-black mb-2">{service.title}</h3>
                                    <p className="text-sm text-black/65 leading-relaxed mb-5">{service.summary}</p>
                                </div>
                                <Link
                                    href={service.href}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-black hover:text-[#ff6b00] transition-colors"
                                >
                                    <span>{service.linkText}</span>
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Website Design Services in Mumbai */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="max-w-[1120px]">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                        WEBSITE DESIGN COMPANY MUMBAI
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-4">
                        Website Design Services in Mumbai
                    </h2>
                    <p className="text-sm sm:text-base text-black/75 leading-relaxed max-w-[780px] mb-8">
                        Whether you are launching a new company or replacing an outdated template, our Mumbai website
                        design services focus on mobile usability, clean structure, fast Core Web Vitals, and direct
                        enquiry capture across WhatsApp, forms, and bookings.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2">
                            <h3 className="text-base font-bold text-black">Business &amp; Local Service Sites</h3>
                            <p className="text-sm text-black/70 leading-relaxed">
                                Responsive multi-page websites for clinics, schools, Chartered Accountants, and B2B
                                service firms across Andheri, Bandra, BKC, Powai, Navi Mumbai, and Thane.
                            </p>
                        </div>
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2">
                            <h3 className="text-base font-bold text-black">High-Converting Landing Pages</h3>
                            <p className="text-sm text-black/70 leading-relaxed">
                                Focused ad and product-launch landing pages built with clear proof, fast load times,
                                GA4 event tracking, and instant WhatsApp or Sheets lead sync.
                            </p>
                        </div>
                        <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2">
                            <h3 className="text-base font-bold text-black">Website Redesigns &amp; SEO Continuity</h3>
                            <p className="text-sm text-black/70 leading-relaxed">
                                Safe rebuilds from slow WordPress or outdated templates onto modern Next.js with 1-to-1
                                301 redirect mapping so existing Google rankings stay protected.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Work Direct + Experience */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="max-w-[1120px] grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                            EXPERIENCE &amp; COLLABORATIONS
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-4">
                            Real Industry Delivery Across Mumbai &amp; Beyond
                        </h2>
                        <p className="text-sm sm:text-base text-black/70 leading-relaxed mb-6">
                            Rather than outsourcing client code across layers of subcontractors, every website,
                            SaaS MVP, and automation flow is architected cleanly with maintainable source code and
                            documented handover.
                        </p>
                        <ul className="space-y-3">
                            {sectorExperience.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-black/80">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-5">
                        <div className="flex items-center gap-2 font-mono text-xs text-[#ff6b00] uppercase tracking-wider">
                            <ShieldCheck size={15} />
                            <span>HOW EVERY BUILD IS DELIVERED</span>
                        </div>
                        <div className="space-y-4 text-sm text-black/75 leading-relaxed">
                            <div className="flex items-start gap-3">
                                <Code2 size={18} className="text-black shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-black block">Direct Engineer Communication</strong>
                                    Speak directly with Nashit Ansari from discovery and wireframes through launch.
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Sparkles size={18} className="text-black shrink-0 mt-0.5" />
                                <div>
                                    <strong className="text-black block">100% Client Ownership</strong>
                                    Your domain, hosting, analytics, Search Console, and code repository stay under
                                    your business accounts. Read our{" "}
                                    <Link
                                        href="/website-handover-checklist-india"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        website handover checklist
                                    </Link>{" "}
                                    or prepare requirements with our{" "}
                                    <Link
                                        href="/website-development-brief-template"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        website brief template
                                    </Link>
                                    .
                                </div>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-black/10 flex flex-wrap gap-3 text-xs font-mono">
                            <Link href="/about" className="text-black underline hover:text-[#ff6b00]">
                                About Matryx Technology
                            </Link>
                            <span className="text-black/30">·</span>
                            <Link
                                href="/freelancer-vs-agency-website-development"
                                className="text-black underline hover:text-[#ff6b00]"
                            >
                                Solo vs Agency Guide
                            </Link>
                            <span className="text-black/30">·</span>
                            <Link href="/blogs" className="text-black underline hover:text-[#ff6b00]">
                                20+ Website Guides
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-neutral-50/50">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                        FREQUENTLY ASKED QUESTIONS
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-8">
                        Hiring a Web Development Company in Mumbai
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq) => (
                            <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-6">
                                <h3 className="text-base sm:text-lg font-bold text-black mb-2">{faq.q}</h3>
                                <p className="text-sm sm:text-base text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
