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
    title: "Form, Phone, WhatsApp or Booking? 4 Contact Channels Compared",
    description:
        "Choose the best 1 primary + 1 secondary contact route for your Indian website across forms, click-to-call, WhatsApp opt-in, and booking links.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/business-website-contact-options",
    },
    openGraph: {
        title: "Website Contact Options: Form, Phone, WhatsApp or Booking?",
        description:
            "Choose website contact options based on customer preference, response times, privacy, tracking and the way your business handles enquiries.",
        url: "https://www.matryxtechnology.com/business-website-contact-options",
        type: "article",
        images: [
            {
                url: "/hero-contact-options.svg",
                alt: "Comparison of website contact form, phone, WhatsApp and booking options.",
            },
        ],
    },
};

const channelMatrix = [
    {
        channel: "Website Contact Form",
        bestWhen: "Buyers have a project scope, budget question, or B2B request needing thoughtful pricing.",
        tradeoff: "Needs reliable email/Google Sheets routing and clear privacy consent so submissions never vanish silently.",
    },
    {
        channel: "Click-to-Call Phone Number",
        bestWhen: "Local emergencies, clinics, repairs, or customers who want immediate verbal clarity during office hours.",
        tradeoff: "Missed calls without voicemail or WhatsApp follow-up hurt trust; harder to track lead context automatically.",
    },
    {
        channel: "WhatsApp Button",
        bestWhen: "Indian SMB customers preferring fast conversational chat, photo sharing, or quick availability questions.",
        tradeoff: "Requires active human handoff or official WhatsApp API opt-in rules rather than blasting unsolicited follow-ups.",
    },
    {
        channel: "Appointment Booking Link",
        bestWhen: "Consultants, CAs, clinics, or discovery calls with predictable time slots.",
        tradeoff: "High friction if used as the ONLY contact option when visitors just have a quick pre-sale question.",
    },
];

const operationalChecks = [
    "Choose 1 primary contact action (such as a short form or WhatsApp button) and at most 1 secondary channel — stacking 5 icons creates decision paralysis.",
    "Only display phone numbers or WhatsApp buttons that a team member genuinely monitors within business hours.",
    "Include consent checkboxes and clear purpose wording on forms ahead of India's DPDP readiness rules.",
    "Route form submissions cleanly into Google Sheets or a CRM so no inquiry depends on a single inbox thread.",
];

const faqs = [
    {
        q: "Should an Indian small business website include both a contact form and WhatsApp?",
        a: "Usually yes, provided one sits prominently as the primary CTA and both route to actively monitored channels. Many buyers prefer WhatsApp for a quick check while detailed B2B projects use the form.",
    },
    {
        q: "Why shouldn't we add live chat widgets, forms, phone, WhatsApp, and calendar embeds all together?",
        a: "Crowding every corner with floating popups slows mobile loading, hurts Core Web Vitals, and distracts visitors from completing one reliable enquiry path.",
    },
    {
        q: "Are there compliance rules for contacting leads on WhatsApp?",
        a: "Yes. Meta requires clear business opt-in before initiating WhatsApp messages to customers. Review current WhatsApp Business Messaging Policy terms rather than messaging cold numbers indiscriminately.",
    },
    {
        q: "How do we connect a website form directly to our team workflow?",
        a: "Use webhooks via n8n, Make, or Next.js API routes to log validated enquiries in Google Sheets or CRM and trigger a concise team notification.",
    },
    {
        q: "Should a contact form show an expected reply timeframe?",
        a: "Yes — telling visitors clearly whether replies take a few business hours or within 24 hours prevents repeat submissions and builds immediate professionalism.",
    },
];

const contactSteps = [
    "Identify how your buyers prefer reaching out first (detailed scope form vs. fast mobile WhatsApp).",
    "Pick 1 primary action + at most 1 secondary backup so mobile headers stay uncluttered.",
    "Add unticked DPDP consent wording directly inside any website form before submission.",
    "Connect form submissions to Google Sheets + instant email/WhatsApp team alerts.",
    "Test click-to-call, WhatsApp deep links, and form error states on real phones weekly.",
];

const contactMistakes = [
    {
        mistake: "Stacking floating live chat, newsletter popups, WhatsApp bubbles, and call widgets together",
        example: "Multiple sticky buttons overlapped mobile paragraphs and slowed Interaction to Next Paint (INP).",
    },
    {
        mistake: "Displaying an office phone line that rings out unanswered after 6 PM",
        example: "Replacing unmonitored phone CTAs with a 24/7 contact form + clear morning callback expectation saved lost leads.",
    },
    {
        mistake: "Sending website enquiries to one employee's unshared inbox",
        example: "Logging leads in a shared team Google Sheet ensured enquiries stayed tracked during staff leave.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Form, Phone, WhatsApp or Booking? 4 Contact Channels Compared",
            description:
                "Choose the best 1 primary + 1 secondary contact route for your Indian website across forms, click-to-call, WhatsApp opt-in, and booking links.",
            image: "https://www.matryxtechnology.com/hero-contact-options.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/business-website-contact-options",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website Contact Options", item: "https://www.matryxtechnology.com/business-website-contact-options" },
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

export default function BusinessWebsiteContactOptionsPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Website%20Contact%20Options%20guide%20and%20want%20help%20setting%20up%20forms%20and%20WhatsApp%20lead%20routing.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / business-website-contact-options</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">CONVERSION UX // INDIA WEBSITE GUIDE</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Form, Phone, WhatsApp or Booking? 4 Website Contact Options Compared
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Contact strategy</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/hero-contact-options.svg"
                            alt="Comparison of website contact form, phone, WhatsApp and booking options."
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
                        summary="High-converting Indian business websites offer 1 clear primary contact route (usually a concise project/enquiry form) plus 1 monitored secondary channel (pre-filled WhatsApp or click-to-call phone) rather than five competing popups. Use forms for detailed B2B scopes, WhatsApp for quick local availability questions, and direct booking links for fixed-slot clinic or CA consultations — wired cleanly to Google Sheets and DPDP consent checkboxes."
                        metrics={[
                            { label: "Recommended Mix", value: "1 Primary + 1 Backup" },
                            { label: "Best for B2B Scopes", value: "Short Intake Form" },
                            { label: "Meta Compliance", value: "Explicit WhatsApp Opt-In" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why cluttering 5 contact widgets drops mobile enquiries
                        </h2>
                        <p>
                            Choosing the right <strong>website contact options for small business</strong> sites isn&apos;t about throwing every possible badge into your header and footer. Adding too many competing buttons clutters mobile layouts and spreads enquiries across places your team forgets to check.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            If visitors are reaching your pages without contacting you, first diagnose bottlenecks in our{" "}
                            <Link href="/website-visitors-no-enquiries" className="text-[#ff6b00] underline font-semibold">
                                visitors-but-no-enquiries guide
                            </Link>{" "}
                            and verify touch behavior on small screens with our{" "}
                            <Link href="/responsive-website-mobile-checklist" className="text-[#ff6b00] underline font-semibold">
                                mobile usability checklist
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Compare 4 website contact channels (response time, tracking &amp; compliance)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Contact Option</th>
                                        <th className="p-4 font-bold">When It Fits Best</th>
                                        <th className="p-4 font-bold">Operational Trade-off</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {channelMatrix.map((row) => (
                                        <tr key={row.channel} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.channel}</td>
                                            <td className="p-4 text-black/75">{row.bestWhen}</td>
                                            <td className="p-4 text-black/75">{row.tradeoff}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-black/75">
                            For practical form wiring — routing submissions cleanly into Sheets or CRM — read our{" "}
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-[#ff6b00] underline font-semibold">
                                website form to Sheets &amp; WhatsApp workflow guide
                            </Link>
                            . If you plan to use automated WhatsApp support, review our{" "}
                            <Link href="/automate-whatsapp-customer-support-with-ai" className="text-[#ff6b00] underline font-semibold">
                                WhatsApp customer support automation guide
                            </Link>{" "}
                            alongside the official{" "}
                            <a href="https://whatsappbusiness.com/policy/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                WhatsApp Business Messaging Policy
                            </a>{" "}
                            and our{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP consent notice checklist
                            </Link>
                            .
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Channel-selection matrix for your business workflow
                        </h2>
                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-contact-matrix.svg"
                                alt="Channel selection matrix comparing contact form, phone, WhatsApp, and booking options"
                                width={1200}
                                height={480}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Choose a simple contact setup that actually gets answered
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {operationalChecks.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            5 actionable steps to organize website contact options
                        </h2>
                        <ol className="space-y-3">
                            {contactSteps.map((step, i) => (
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
                            3 common contact setup mistakes
                        </h2>
                        <div className="space-y-3">
                            {contactMistakes.map((item) => (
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
                        title="Contact Channel Readiness Scorer"
                        subtitle="Confirm your website enquiry channels are fast, compliant, and actively monitored."
                        items={[
                            { label: "1 primary + 1 secondary contact path chosen" },
                            { label: "Form kept under 4–5 essential fields" },
                            { label: "Unticked DPDP consent notice on form" },
                            { label: "Submissions log cleanly to Sheets/CRM" },
                            { label: "Expected reply time stated clearly" },
                            { label: "Mobile tap targets tested without clutter" },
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
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; POLICIES</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/appointment-booking-business-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Appointment Booking on Your Website →</Link>
                            <Link href="/website-accessibility-checklist-small-business" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Accessibility Basics →</Link>
                            <Link href="/automate-website-leads-whatsapp-google-sheets" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Automate Website Leads (Form → Sheets/WhatsApp) →</Link>
                            <Link href="/automate-whatsapp-customer-support-with-ai" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Automate WhatsApp Support With AI →</Link>
                            <Link href="/website-visitors-no-enquiries" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Visitors But No Enquiries? →</Link>
                            <Link href="/services/ai-automation" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Lead Automation Services →</Link>
                            <a href="https://whatsappbusiness.com/policy/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">WhatsApp Messaging Policy ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Contact UX & Lead Routing Setup Checklist"
                        bonusDescription="Get our email guide to configuring 1 primary form + WhatsApp fallback with DPDP consent and Google Sheets logging."
                        bonusSummaryText="Website Contact Setup Guide: 1) Pair 1 short form + 1 WhatsApp/call path 2) Add unticked DPDP consent wording 3) Log validated leads in Google Sheets + Gmail auto-reply 4) Keep heavy third-party widgets off landing pages."
                        guideUrl="https://www.matryxtechnology.com/business-website-contact-options"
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
