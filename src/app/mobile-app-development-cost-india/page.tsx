import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump, type QuickJumpItem } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";

const PAGE_URL = "https://www.matryxtechnology.com/mobile-app-development-cost-india";

export const metadata: Metadata = {
    title: "Mobile App Development Cost in India (2027 Real Guide)",
    description:
        "Realistic mobile app development cost in India for 2027: Flutter, React Native & Kotlin pricing, backend fees, Play Store/App Store rules & hidden costs.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "Mobile App Development Cost in India (2027): Flutter, RN & Kotlin",
        description:
            "Compare real INR & USD mobile app build tiers, Play Store ($25) & App Store ($99/yr) fees, backend costs, and how small businesses avoid overpaying.",
        url: PAGE_URL,
        type: "article",
        images: [
            {
                url: "/og-mobile-app-cost-india.jpg",
                width: 1200,
                height: 630,
                alt: "Mobile app development cost tiers in India for 2027",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Mobile App Development Cost in India (2027 Real Guide)",
        description:
            "Companion apps ₹45k–₹1.2L, business MVPs ₹1.2L–₹3.5L, multi-role marketplaces ₹3.5L–₹12L+ — plus real store & server costs.",
        images: ["/og-mobile-app-cost-india.jpg"],
    },
};

const quickJumpItems: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#tiers", label: "INR / USD Tiers" },
    { href: "#tech-choice", label: "Kotlin vs Flutter vs RN" },
    { href: "#hidden-costs", label: "Store & Hidden Fees" },
    { href: "#cut-cost", label: "Lower Your Cost" },
    { href: "#faq", label: "FAQs" },
];

const appTiers = [
    {
        tier: "Companion / Utility App",
        inr: "₹45,000 – ₹1,20,000",
        usd: "$650 – $1,600",
        timeline: "3 – 5 weeks",
        scope: "5–10 screens connected to Firebase or an existing API, login, forms, push alerts",
    },
    {
        tier: "Cross-Platform Business MVP (Android + iOS)",
        inr: "₹1,20,000 – ₹3,50,000",
        usd: "$1,600 – $4,600",
        timeline: "5 – 9 weeks",
        scope: "Flutter/React Native app + backend API, payments (Razorpay/Stripe), bookings, web admin",
    },
    {
        tier: "Marketplace, Live Maps or AI Product",
        inr: "₹3,50,000 – ₹12,00,000+",
        usd: "$4,600 – $15,000+",
        timeline: "9 – 16 weeks",
        scope: "Multi-role apps (customer + partner/driver), real-time chat, live GPS, offline sync, AI steps",
    },
];

const stackRows = [
    {
        stack: "Flutter (Dart)",
        platforms: "Android + iOS",
        costImpact: "Best value for two stores from one codebase",
        whenToPick: "Custom polished UI, booking/service apps, fast MVPs",
    },
    {
        stack: "React Native (TypeScript)",
        platforms: "Android + iOS",
        costImpact: "Low if your team already builds Next.js / React",
        whenToPick: "Shared logic/developers with your existing web app",
    },
    {
        stack: "Kotlin + Jetpack Compose",
        platforms: "Android only",
        costImpact: "Lean for India Android-first; iOS costs extra later",
        whenToPick: "Heavy offline storage, Bluetooth/hardware sensors, native Android UX",
    },
];

const hiddenFees = [
    { item: "Google Play Developer Account", cost: "$25 one-time (~₹2,200)", note: "Register under your own email/company; new personal accounts require a 12-tester closed test before production." },
    { item: "Apple Developer Program", cost: "$99 / year (~₹8,500/yr)", note: "Required to publish on the iOS App Store and TestFlight." },
    { item: "Backend, database & file storage", cost: "₹800 – ₹8,000+ / mo", note: "Firebase, Supabase, or VPS hosting scales with active users and uploads." },
    { item: "OTP SMS / WhatsApp verification", cost: "₹0.12 – ₹0.30 / SMS or OTP", note: "DLT registration rules apply in India for SMS OTP routes." },
    { item: "OS update & Play/App Store policy edits", cost: "₹5,000 – ₹25,000 / yr", note: "Google & Apple bump target SDK / privacy form requirements annually." },
];

const mistakes = [
    {
        mistake: "Paying for both native Android and native iOS on day one",
        example: "Two separate codebases nearly double build and bug-fix bills. Unless you need deep hardware access, one Flutter or React Native app validates demand faster.",
    },
    {
        mistake: "Forgetting the web admin panel in the quote",
        example: "A customer app is useless without somewhere for staff to approve orders, manage prices, or block abusive accounts. Check whether admin screens are included.",
    },
    {
        mistake: "Ignoring Apple App Store review & privacy rules early",
        example: "Apps offering account creation must include in-app account deletion, and digital goods sold inside iOS trigger Apple In-App Purchase rules — plan those before coding.",
    },
];

const faqs = [
    {
        q: "How much does a simple mobile app cost in India for a small business?",
        a: "If you already have a backend or only need a clean 5–10 screen companion app (catalog, inquiry form, login, push alerts), builds typically start around ₹45,000–₹1,20,000. Adding custom APIs, payments, and an admin panel puts most small-business MVPs between ₹1,20,000 and ₹3,50,000.",
    },
    {
        q: "Is Flutter cheaper than Kotlin for launching on both Android and iOS?",
        a: "Yes. Kotlin only builds Android (so you need a separate Swift/iOS build for iPhones). Flutter or React Native ships Android and iOS from roughly one codebase, usually cutting total dual-platform cost by 30–40%.",
    },
    {
        q: "Do Play Store and App Store charge yearly fees?",
        a: "Google Play Console charges a one-time $25 registration fee. Apple Developer Program charges $99 every year. Both accounts should always sit directly under your own business name and email.",
    },
    {
        q: "Do I even need a mobile app, or is a responsive website enough?",
        a: "If customers only visit you once or twice (clinics, CA firms, industrial B2B websites), a fast responsive website costs far less and ranks on Google. Build a mobile app when users open it repeatedly every week — bookings, loyalty, field staff ops, tracking, or push reminders.",
    },
    {
        q: "What pushes a mobile app quote past ₹5 lakh?",
        a: "Multiple user roles (customer + vendor + driver), real-time GPS tracking, in-app voice/video/chat, complex offline conflict syncing, custom hardware/Bluetooth integration, and heavy compliance audits.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Mobile App Development Cost in India (2027 Real Guide)",
            description:
                "Realistic mobile app development cost in India for 2027: Flutter, React Native & Kotlin pricing, backend fees, Play Store/App Store rules & hidden costs.",
            image: "https://www.matryxtechnology.com/og-mobile-app-cost-india.jpg",
            author: { "@type": "Person", name: "Nashit Ansari", url: "https://www.matryxtechnology.com/about" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2027-01-01",
            dateModified: "2027-01-01",
            mainEntityOfPage: PAGE_URL,
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Mobile App Development Cost in India", item: PAGE_URL },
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

export default function MobileAppCostIndiaPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Mobile%20App%20Development%20Cost%20guide%20and%20want%20an%20estimate%20for%20our%20app%20idea.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    guide / mobile-app-development-cost-india
                </span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                        MOBILE APP PRICING // 2027 INDIA
                    </div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Mobile App Development Cost in India (2027 Real Guide)
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>Published Jan 1, 2027</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>8 min read</span></span>
                    </div>

                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/10 bg-[#0A0A0A]">
                        <Image
                            src="/hero-mobile-app-cost-india.svg"
                            alt="Mobile app development cost tiers in India for 2027"
                            fill
                            priority
                            unoptimized
                            className="object-contain"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[840px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Mobile app development cost in India in 2027 generally falls into three bands: ₹45,000–₹1,20,000 ($650–$1,600) for a focused 5–10 screen companion app, ₹1,20,000–₹3,50,000 ($1,600–$4,600) for a cross-platform Android + iOS business MVP with backend APIs and payments, and ₹3,50,000–₹12,00,000+ for multi-role marketplaces, live GPS, or AI products. Plan separately for Google Play ($25 one-time), Apple ($99/year), cloud hosting, and OTP costs."
                        metrics={[
                            { label: "Companion App", value: "₹45k – ₹1.2L" },
                            { label: "Business MVP", value: "₹1.2L – ₹3.5L" },
                            { label: "Store Fees", value: "$25 Play · $99/yr iOS" },
                        ]}
                    />

                    <BlogQuickJump items={quickJumpItems} />

                    <section className="space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why app quotes jump from ₹40,000 to ₹15 lakh
                        </h2>
                        <p>
                            Ask five agencies what &ldquo;an app&rdquo; costs and you&apos;ll get five completely
                            different numbers — because nobody quotes the same backend, admin panel, or store release
                            work. A quick Android catalog sitting on Firebase is genuinely affordable; a two-sided
                            delivery marketplace with driver GPS, OTP logins, refunds, and an iOS build takes months.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            Before committing budget, check honestly whether repeat usage warrants an app over a fast{" "}
                            <Link href="/website-cost-in-india" className="text-[#ff6b00] underline font-semibold">
                                business website
                            </Link>{" "}
                            or a web-first{" "}
                            <Link href="/how-to-build-a-saas-product" className="text-[#ff6b00] underline font-semibold">
                                SaaS MVP
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="tiers" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            2027 mobile app pricing tiers in India (INR &amp; USD)
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Tier</th>
                                        <th className="p-4">INR / USD</th>
                                        <th className="p-4">Timeline</th>
                                        <th className="p-4">Typical Scope</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {appTiers.map((row) => (
                                        <tr key={row.tier} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black">{row.tier}</td>
                                            <td className="p-4 font-mono whitespace-nowrap">
                                                <div className="font-bold text-[#ff6b00]">{row.inr}</div>
                                                <div className="text-xs text-black/55">{row.usd}</div>
                                            </td>
                                            <td className="p-4 font-mono text-black/80 whitespace-nowrap">{row.timeline}</td>
                                            <td className="p-4 text-black/75">{row.scope}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="tech-choice" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            How Kotlin, Flutter, and React Native affect cost
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Stack</th>
                                        <th className="p-4">Platforms</th>
                                        <th className="p-4">Cost Impact</th>
                                        <th className="p-4">Best Fit</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {stackRows.map((row) => (
                                        <tr key={row.stack} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-[#ff6b00] whitespace-nowrap">{row.stack}</td>
                                            <td className="p-4 font-semibold text-black whitespace-nowrap">{row.platforms}</td>
                                            <td className="p-4 text-black/75">{row.costImpact}</td>
                                            <td className="p-4 text-black/75">{row.whenToPick}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs sm:text-sm text-black/65">
                            Official platform docs:{" "}
                            <a href="https://flutter.dev/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Flutter
                            </a>
                            ,{" "}
                            <a href="https://reactnative.dev/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                React Native
                            </a>
                            ,{" "}
                            <a href="https://developer.android.com/distribute/console" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Google Play Console
                            </a>
                            , and{" "}
                            <a href="https://developer.apple.com/programs/" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline">
                                Apple Developer Program
                            </a>
                            .
                        </p>
                    </section>

                    <section id="hidden-costs" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Store &amp; ongoing costs quotes often leave out
                        </h2>
                        <div className="overflow-x-auto rounded-xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                        <th className="p-4">Cost Item</th>
                                        <th className="p-4">Typical Fee</th>
                                        <th className="p-4">Watch Out For</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/10 bg-white">
                                    {hiddenFees.map((row) => (
                                        <tr key={row.item} className="hover:bg-neutral-50">
                                            <td className="p-4 font-bold text-black">{row.item}</td>
                                            <td className="p-4 font-mono text-[#ff6b00] whitespace-nowrap">{row.cost}</td>
                                            <td className="p-4 text-black/75">{row.note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="cut-cost" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 mistakes that blow up mobile app budgets
                        </h2>
                        <div className="space-y-3">
                            {mistakes.map((item) => (
                                <div key={item.mistake} className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5">
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-black/75">
                            Need privacy consent &amp; account deletion covered before store submission? Check our{" "}
                            <Link href="/dpdp-act-compliance-small-business-website" className="text-[#ff6b00] underline font-semibold">
                                DPDP Act compliance guide
                            </Link>
                            . Want a clear fixed quote across Kotlin, Flutter, or React Native? Visit{" "}
                            <Link href="/services/mobile-apps" className="text-[#ff6b00] underline font-semibold">
                                Matryx Mobile App Development Services
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="faq" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Frequently asked questions</h2>
                        {faqs.map((faq) => (
                            <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our Mobile App Quote & Store Checklist"
                        bonusDescription="Compare app quotes accurately — includes backend/admin exclusions, Play Store 12-tester rule, Apple deletion rules, and source-code ownership."
                        bonusSummaryText="Mobile App Cost India Summary: Companion app ₹45k–₹1.2L, Business MVP (Android + iOS) ₹1.2L–₹3.5L, Multi-role/AI app ₹3.5L–₹12L+. Register Play Store ($25 one-time), Apple ($99/yr), Firebase/Supabase, and Git repos directly in your own company accounts."
                        guideUrl={PAGE_URL}
                        whatsappHref={whatsappHref}
                        defaultFocus="Mobile App (Android / Flutter / RN)"
                    />

                    <BlogDisclaimer type="pricing" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
