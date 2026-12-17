import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Appointment Booking on Your Website: Options and Checklist",
    description:
        "Compare booking links, embedded schedulers and custom booking flows by availability, reminders, payments, privacy and staff workflow.",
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
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "How to Add Appointment Booking to a Business Website",
            description:
                "Compare booking links, embedded schedulers and custom booking flows by availability, reminders, payments, privacy and staff workflow.",
            image: "https://www.matryxtechnology.com/hero-appointment-booking.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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
                        How to Add Appointment Booking to a Business Website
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
                    <section className="space-y-4 text-base sm:text-lg">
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

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Choose a booking link, embed, or custom workflow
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
                            <Link href="/business-website-contact-options" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Contact Options →</Link>
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">DPDP Consent &amp; Data Notice →</Link>
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Automate Booking Confirmations →</Link>
                            <Link href="/services/websites" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Custom Web Portals &amp; Sites →</Link>
                        </div>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Need online appointment booking integrated cleanly?</h2>
                        <p className="text-sm sm:text-base text-black/75">From custom multi-staff portals (like our Car Services SaaS platform) to lean calendar &amp; Razorpay booking flows, we scope around your exact schedule rules.</p>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link href="/contact?focus=Website+Building" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-6 py-3.5 text-sm font-semibold hover:bg-black transition-colors">
                                <span>Discuss Booking Flow</span>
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
