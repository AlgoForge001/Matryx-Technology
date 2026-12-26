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
    title: "Website Traffic But No Enquiries? 6 Funnel Leaks & Fixes",
    description:
        "Diagnose why your site gets traffic without leads across 6 checks: intent, 5-second offer clarity, proof, CTAs, mobile forms & routing.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-visitors-no-enquiries",
    },
    openGraph: {
        title: "Website Gets Visitors but No Enquiries? What to Check",
        description:
            "Diagnose common reasons visitors do not enquire, from unclear service pages and weak proof to confusing forms and broken tracking.",
        url: "https://www.matryxtechnology.com/website-visitors-no-enquiries",
        type: "article",
        images: [
            {
                url: "/website-enquiries-hero.jpg",
                alt: "Website enquiry funnel showing common points where visitors may drop off.",
            },
        ],
    },
};

const diagnosticSequence = [
    {
        step: "01",
        title: "Traffic & search intent mismatch",
        detail: "Check Google Search Console Queries and ad keywords. If 80% of traffic lands on broad free definitions instead of buyer service pages, visitors leave without hiring — even on a polished website.",
    },
    {
        step: "02",
        title: "Unclear service offer in the first 5 seconds",
        detail: "If your hero banner relies on vague slogans instead of stating clearly what you build, who it helps, and what the buyer gets next, distracted mobile visitors bounce immediately.",
    },
    {
        step: "03",
        title: "Missing proof, real work examples, and pricing context",
        detail: "Buyers compare 3–4 studios silently. Without founder identity, client verticals served, portfolio evidence, or realistic starting ranges, prospects default to competitors showing concrete proof.",
    },
    {
        step: "04",
        title: "Weak or buried next step (CTA)",
        detail: "Hiding the only enquiry button inside a footer or using inconsistent actions across sections forces interested visitors to hunt for how to contact you.",
    },
    {
        step: "05",
        title: "Mobile layout friction or long forms",
        detail: "Asking 10 mandatory fields on a small screen, slow loading images, or missing WhatsApp contact options drops mobile completions sharply.",
    },
    {
        step: "06",
        title: "Broken submission routing or tracking blind spots",
        detail: "Sometimes visitors DO submit — yet SMTP/Apps Script silently fails, messages land in Spam, or analytics fails to fire thank-you events, leaving you thinking zero leads arrived.",
    },
];

const worksheetQuestions = [
    "Does our top headline state the exact service and target buyer clearly?",
    "Are our core services structured on clean dedicated pages rather than squeezed into one paragraph?",
    "Have we tested our contact form and WhatsApp button on a real phone this week?",
    "Do Google Search Console Queries match commercial buyer intent on our landing pages?",
    "Is every valid form enquiry logged cleanly to Google Sheets or CRM with instant alerts?",
];

const faqs = [
    {
        q: "Why would a website get traffic every month but zero leads?",
        a: "Usually because of one of two separate issues: either the traffic comes from non-buying informational keywords/wrong ad targeting, or visitors genuinely want the service yet hit unclear copy, missing trust proof, mobile friction, or broken form delivery.",
    },
    {
        q: "Should we measure traffic and conversion separately?",
        a: "Yes. Use Search Console or Vercel Analytics to see how many people arrive and which pages they view, and log actual submitted enquiries in Google Sheets or your CRM separately so a silent form bug never looks like a traffic slump.",
    },
    {
        q: "Can hiding pricing completely hurt website enquiries?",
        a: "Often yes. Even realistic starting ranges or clear factors affecting cost help serious buyers qualify themselves instead of leaving out of uncertainty.",
    },
    {
        q: "How quickly can fixing conversion leaks improve enquiries?",
        a: "Fixing a broken mobile form, adding a pre-filled WhatsApp option, and clarifying your hero CTA can impact incoming leads immediately once active visitors see the updated page.",
    },
    {
        q: "Should we inspect traffic sources before redesigning the entire website?",
        a: "Yes. Checking Google Search Console Queries first shows whether visitors actually hold commercial buyer intent or just hit broad educational phrases — saving unnecessary redesign expenses.",
    },
];

const conversionSteps = [
    "Audit Google Search Console queries to separate informational clicks from commercial buyer terms.",
    "Rewrite your hero H1 to name exact services, buyer types, and next step within 5 seconds.",
    "Add tangible credibility signals (Mumbai/city details, sector experience, transparent cost ranges).",
    "Keep 1 primary CTA (Request Quote / WhatsApp) visible above the fold without competing popups.",
    "Submit a test enquiry on an actual smartphone and verify instant arrival in Gmail/Google Sheets.",
];

const conversionMistakes = [
    {
        mistake: "Assuming zero leads means ugly design when the contact form webhook silently broke",
        example: "After a hosting change, a firm&apos;s inquiry form stayed disconnected for weeks while the team blamed Google Ads.",
    },
    {
        mistake: "Writing abstract slogans like \"Empowering Digital Excellence\" in the top hero",
        example: "Clinic or CA buyers bounce in seconds when they cannot immediately tell what services you build.",
    },
    {
        mistake: "Forcing mobile visitors through 9 mandatory dropdowns before submitting",
        example: "Simplifying forms to Name, Email/Phone, Project Type, and Message consistently reduces abandonment.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website Gets Visitors But No Enquiries? 6 Diagnostic Checkpoints",
            description:
                "Diagnose why your site gets traffic without leads across 6 checks: intent, 5-second offer clarity, proof, CTAs, mobile forms & routing.",
            image: "https://www.matryxtechnology.com/website-enquiries-hero.jpg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-visitors-no-enquiries",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Gets Visitors But No Enquiries", item: "https://www.matryxtechnology.com/website-visitors-no-enquiries" },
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

export default function WebsiteVisitorsNoEnquiriesPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20our%20website%20gets%20visitors%20but%20low%20enquiries%20—%20can%20you%20review%20our%20pages%20and%20forms%3F";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-visitors-no-enquiries</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">CONVERSION DIAGNOSTIC // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Website Gets Visitors But No Enquiries? 6 Funnel Leaks &amp; How to Fix Them
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>7 min read · Conversion worksheet</span></span>
                    </div>

                    <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-black/10 bg-neutral-100">
                        <Image
                            src="/website-enquiries-hero.jpg"
                            alt="Website enquiry funnel showing common points where visitors may drop off."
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
                        summary="When a business website attracts clicks without generating calls or quote requests, inspect six sequential checkpoints before rebuilding: Search Console buyer intent match, 5-second headline clarity, proof of real past work & starting price context, clear above-the-fold CTA placement, low-friction mobile contact forms + WhatsApp, and verified email/Google Sheets form routing so no enquiry fails silently."
                        metrics={[
                            { label: "Audit Sequence", value: "6 Funnel Checkpoints" },
                            { label: "First Tool to Open", value: "GSC Query Report" },
                            { label: "Quickest Win", value: "Hero CTA + Mobile Test" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why traffic without enquiries feels like throwing budget away
                        </h2>
                        <p>
                            Getting clicks without phone calls or quote requests is frustrating — especially if you spent real money on ads or redesigns. When diagnosing a <strong>website getting traffic but no enquiries</strong>, avoid guessing blindly. Work through traffic intent, page clarity, trust proof, mobile friction, and lead tracking in order.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Check Google&apos;s{" "}
                            <a
                                href="https://support.google.com/webmasters/answer/7576553?hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#ff6b00] underline font-semibold"
                            >
                                Search Console Performance report guide
                            </a>{" "}
                            to inspect which exact search queries bring visitors first — then compare your page layout against our{" "}
                            <Link href="/small-business-website-pages-india" className="text-[#ff6b00] underline font-semibold">
                                essential website pages checklist
                            </Link>{" "}
                            and{" "}
                            <Link href="/responsive-website-mobile-checklist" className="text-[#ff6b00] underline font-semibold">
                                mobile usability guide
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Six checkpoints in the enquiry funnel (per search &amp; UX diagnostics)
                        </h2>
                        <div className="space-y-4">
                            {diagnosticSequence.map((item) => (
                                <div key={item.step} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{item.step}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                            <Image
                                src="/diagram-enquiry-funnel.svg"
                                alt="Conversion diagnostic diagram separating traffic intent, service clarity, trust, form friction, and tracking"
                                width={1200}
                                height={500}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>

                        <p className="text-sm text-black/75">
                            If you realize valid form entries are getting missed or slow replies cost deals, connect enquiries properly using our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                form to Google Sheets &amp; WhatsApp workflow guide
                            </Link>
                            , or add automated support via our{" "}
                            <Link href="/automate-whatsapp-customer-support-with-ai" className="text-[#ff6b00] underline font-semibold">
                                WhatsApp AI customer support guide
                            </Link>
                            . Also keep consent notices clear via our{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP form compliance guide
                            </Link>
                            .
                        </p>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            5-minute page-review worksheet
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {worksheetQuestions.map((q) => (
                                <li key={q} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{q}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to audit your enquiry flow today
                        </h2>
                        <ol className="space-y-3">
                            {conversionSteps.map((step, i) => (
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
                            3 common conversion killers (with real examples)
                        </h2>
                        <div className="space-y-3">
                            {conversionMistakes.map((item) => (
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
                        title="6-Point Conversion Diagnostic Scorer"
                        subtitle="Test each layer across traffic intent, proof, and form delivery."
                        items={[
                            { label: "GSC queries match commercial service keywords" },
                            { label: "Hero clearly names service & audience in 5 seconds" },
                            { label: "Real client sector proof & pricing range visible" },
                            { label: "Primary CTA visible above the fold cleanly" },
                            { label: "Mobile form + pre-filled WhatsApp work smoothly" },
                            { label: "Form logs reliably into Gmail + Google Sheets" },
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; SERVICES</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Contact Options (Form, Phone, WhatsApp, Booking) →</Link>
                            <Link href="/landing-page-vs-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Landing Page vs Full Website →</Link>
                            <Link href="/appointment-booking-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Appointment Booking on Your Website →</Link>
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Automate Website Leads (Form → Sheets/WhatsApp) →</Link>
                            <Link href="/responsive-website-mobile-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Mobile Usability Checklist →</Link>
                            <Link href="/small-business-website-pages-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Essential Business Website Pages →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx Website Development Services →</Link>
                            <Link href="/services/ai-automation" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Lead &amp; Workflow Automation Services →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 6-Point Conversion Leak Audit Sheet"
                        bonusDescription="Get our practical diagnostic checklist emailed to you to pinpoint whether your drop-off is search intent, page clarity, or broken form delivery."
                        bonusSummaryText="6-Point Conversion Audit: 1) Check GSC Query Intent 2) Hero 5-Second Clarity 3) Founder Proof & Price Context 4) Primary CTA Placement 5) Mobile Form Friction 6) Live Submission Logging Check."
                        guideUrl="https://www.matryxtechnology.com/website-visitors-no-enquiries"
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
