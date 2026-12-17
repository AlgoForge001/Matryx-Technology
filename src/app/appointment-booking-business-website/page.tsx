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
    title: "Website Appointment Booking: 3 Setup Options & Workflow",
    description:
        "Compare 3 appointment booking architectures for clinics, CAs & workshops: external booking links, embedded widgets, and custom Razorpay/CRM scheduling.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/appointment-booking-business-website",
    },
    openGraph: {
        title: "Appointment Booking on Your Website: Options and Checklist",
        description:
            "Compare booking links, embedded schedulers and custom booking flows by availability, reminders, payments, privacy and staff workflow.",
        url: "https://www.matryxtechnology.com/appointment-booking-business-website",
        type: "article",
        images: [
            {
                url: "/hero-appointment-booking.svg",
                alt: "Customer appointment booking journey on a business website.",
            },
        ],
    },
};

const bookingOptions = [
    {
        option: "1. Direct Booking Link",
        howItWorks: "Your CTA button opens an external scheduler page (e.g., Google Appointment Schedules, Calendly, or Cal.com).",
        bestFor: "Solo consultants, CA discovery calls, and fast MVPs needing zero heavy scripts on the site.",
    },
    {
        option: "2. Embedded On-Page Scheduler",
        howItWorks: "Calendar time slots render directly inside your /book or /contact page.",
        bestFor: "Clinics or studios wanting visitors to stay inside their domain (verify mobile scroll & speed impact).",
    },
    {
        option: "3. Custom Integrated Booking Workflow",
        howItWorks: "Custom UI connected to multi-staff calendars, Razorpay/Stripe consultation deposits, CRM status, and opt-in reminders.",
        bestFor: "Multi-doctor clinics, automotive workshops, or SaaS booking portals with custom rules.",
    },
];

const setupChecklist = [
    "Set clear meeting lengths, buffer windows between slots, and minimum notice before last-minute bookings.",
    "Match Indian/international timezones cleanly if serving remote global clients.",
    "Include easy reschedule/cancel links inside confirmation emails to prevent silent no-shows.",
    "Only send WhatsApp appointment reminders when visitors opt in clearly and comply with Meta messaging policies.",
    "Check mobile keyboard usability and form accessibility before pushing live.",
];

const faqs = [
    {
        q: "Should every service website replace its contact form with an appointment calendar?",
        a: "Not necessarily. Calendar booking works great for fixed consultations, whereas custom software or agency projects often convert better with a short project brief form alongside an optional scheduling step.",
    },
    {
        q: "Can we collect consultation fees upfront during booking in India?",
        a: "Yes — schedulers and custom Next.js booking flows can integrate Razorpay (for UPI/INR cards) or Stripe before locking the calendar slot.",
    },
    {
        q: "Do embedded calendar widgets slow down website speed?",
        a: "Heavy third-party iframe embeds loaded immediately on your homepage can hurt INP and LCP scores. Put embedded schedulers on a dedicated /book route or link cleanly from a lightweight CTA button.",
    },
    {
        q: "What privacy rules apply when collecting patient or client booking data?",
        a: "Show a short notice explaining why details are collected, keep fields minimal, secure access to calendar/CRM sheets, and avoid stuffing sensitive personal records into open WhatsApp alerts.",
    },
    {
        q: "How can clinics or service businesses reduce consultation no-shows?",
        a: "Set automatic calendar invites with easy reschedule links, add minimum notice buffers, and require small refundable consultation deposits via Razorpay/Stripe when appropriate.",
    },
];

const bookingSteps = [
    "Pick your setup tier: external Cal.com/Google link (fastest), /book page embed, or custom workflow.",
    "Configure slot length, between-meeting buffers, and staff calendar sync to block conflicts.",
    "Keep intake fields short (Name, Phone/Email, Service) plus a brief DPDP collection notice.",
    "Add Razorpay/Stripe deposit checkout only if paid appointments fit your service model.",
    "Test timezones, cancellation links, and opt-in reminders cleanly on smartphone browsers.",
];

const bookingMistakes = [
    {
        mistake: "Embedding heavy third-party booking iframes directly inside the main homepage Hero",
        example: "Multiple external JavaScript scripts delayed initial page render and worsened mobile Core Web Vitals.",
    },
    {
        mistake: "Collecting sensitive medical or financial details inside unencrypted chat notifications",
        example: "Patient symptoms or tax attachments belong in secure portal databases, not team group chats.",
    },
    {
        mistake: "Forgetting reschedule/cancel self-service links in confirmation emails",
        example: "Clients simply missed slots instead of clicking a 1-tap reschedule link.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Appointment Booking on a Business Website: 3 Options & Workflow Checklist",
            description:
                "Compare 3 appointment booking architectures for clinics, CAs & workshops: external booking links, embedded widgets, and custom Razorpay/CRM scheduling.",
            image: "https://www.matryxtechnology.com/hero-appointment-booking.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/appointment-booking-business-website",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Appointment Booking Website Guide", item: "https://www.matryxtechnology.com/appointment-booking-business-website" },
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

export default function AppointmentBookingBusinessWebsitePage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Appointment%20Booking%20guide%20and%20want%20to%20add%20online%20scheduling%20or%20paid%20consultations%20to%20our%20website.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / appointment-booking-business-website</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">FUNCTIONAL USE CASE // SCHEDULING GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Appointment Booking on a Business Website: 3 Setups &amp; Checklist
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Booking comparison</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/hero-appointment-booking.svg"
                            alt="Customer appointment booking journey on a business website."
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
                        summary="Indian clinics, Chartered Accountants, and service workshops can add website appointment booking across three tiers: a lightweight external link (Cal.com or Google Appointment Schedules) for zero homepage script bloat, an embedded scheduler inside a dedicated /book route, or a custom Next.js booking portal synced with Razorpay UPI deposits, staff calendars, and opt-in reminders. Always minimize intake fields and test timezone alignment."
                        metrics={[
                            { label: "Booking Models", value: "3 Setup Tiers" },
                            { label: "Fastest Launch", value: "External Scheduler Link" },
                            { label: "Speed Tip", value: "Keep Embeds Off Home" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why back-and-forth WhatsApp slot confirmation wastes daily hours
                        </h2>
                        <p>
                            Clinics, Chartered Accountants, coaching studios, and car workshops waste hours trading WhatsApp messages just to pick a 20-minute slot. Adding an <strong>appointment booking website for small business</strong> customers streamlines intake — provided it matches how your team actually manages calendars, cancellations, and customer privacy.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before wiring scheduling tools, compare booking links alongside forms and WhatsApp in our{" "}
                            <Link href="/business-website-contact-options" className="text-[#ff6b00] underline font-semibold">
                                website contact options guide
                            </Link>
                            , check data-notice requirements in our{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP technical readiness checklist
                            </Link>
                            , and keep heavy booking scripts off your main landing page per our{" "}
                            <Link href="/website-speed-core-web-vitals-checklist" className="text-[#ff6b00] underline font-semibold">
                                speed checklist
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 website booking setups compared (per Calendar &amp; speed docs)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Approach</th>
                                        <th className="p-4 font-bold">How It Works</th>
                                        <th className="p-4 font-bold">Best Fit</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookingOptions.map((row) => (
                                        <tr key={row.option} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.option}</td>
                                            <td className="p-4 text-black/75">{row.howItWorks}</td>
                                            <td className="p-4 text-black/75">{row.bestFor}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-booking-options.svg"
                                alt="Three website booking setups compared: external link, embedded widget, and custom workflow"
                                width={1200}
                                height={460}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Booking launch checklist
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {setupChecklist.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs sm:text-sm text-black/70 pt-1">
                            If you want automated reminders synced cleanly with n8n or WhatsApp, review{" "}
                            <a href="https://developers.google.com/workspace/calendar/api/guides/overview" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                Google Calendar API capabilities
                            </a>
                            , our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                lead &amp; reminder workflow guide
                            </Link>
                            , and our{" "}
                            <Link href="/services/ai-automation" className="text-[#ff6b00] underline font-semibold">
                                AI automation service
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to launch website appointment booking
                        </h2>
                        <ol className="space-y-3">
                            {bookingSteps.map((step, i) => (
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
                            3 common website booking mistakes
                        </h2>
                        <div className="space-y-3">
                            {bookingMistakes.map((item) => (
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
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Contact Options →</Link>
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">DPDP Consent &amp; Data Notice →</Link>
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Automate Booking Confirmations →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Custom Web Portals &amp; Sites →</Link>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Booking Workflow & No-Show Prevention Sheet"
                        bonusDescription="Get our email setup checklist covering link vs embed vs custom booking, buffer times, Razorpay deposits, and privacy notices."
                        bonusSummaryText="Booking Setup Summary: Option 1 Direct Scheduler Link (zero speed penalty), Option 2 Dedicated /book Embed, Option 3 Custom Next.js + Razorpay/CRM Portal. Always add buffers, reschedule links, and short DPDP notices."
                        guideUrl="https://www.matryxtechnology.com/appointment-booking-business-website"
                        whatsappHref={whatsappHref}
                        defaultFocus="Website Building"
                    />

                    <BlogDisclaimer type="compliance" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
