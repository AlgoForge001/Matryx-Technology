import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
    title: "Start Your Project | Get a Free Quote — Matryx Technology",
    description:
        "Tell us about your project and get a free quote. Websites, apps, SaaS, SEO and AI automation for clients in Mumbai, India and worldwide.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/contact",
    },
    openGraph: {
        title: "Start Your Project | Get a Free Quote — Matryx Technology",
        description:
            "Tell us about your project and get a free quote. Websites, apps, SaaS, SEO and AI automation for clients worldwide.",
        url: "https://www.matryxtechnology.com/contact",
        type: "website",
        images: [{ url: "/landing.jpg", alt: "Contact Matryx Technology for a free quote" }],
    },
};

export default function ContactPage() {
    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Back to Home</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    contact / free-quote
                </span>
            </div>

            {/* Server-rendered H1 & intro so crawlers see complete page semantics immediately */}
            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="max-w-[760px] space-y-4">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider">
                            04 // START A PROJECT
                        </div>
                        <h1 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            Let&apos;s Build Your Project
                        </h1>
                        <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                            Share your website, SaaS MVP, mobile app (Kotlin, Flutter, React Native), AI workflow
                            automation, or SEO &amp; GEO requirement with <strong>Matryx Technology</strong>. Based in
                            Mumbai, India and working remotely worldwide, founder <strong>Nashit Ansari</strong> replies
                            directly within 24 hours with a clear scope, timeline, and fixed-milestone estimate.
                        </p>
                    </div>
                    <div className="text-black/60 font-mono text-xs max-w-[280px] shrink-0">
                        {"// direct builder consultation · remote worldwide"}
                    </div>
                </div>
            </header>

            <Suspense fallback={<div className="min-h-[600px] bg-white" />}>
                <Contact hideHeader />
            </Suspense>

            {/* Quick SSR Contact & Resources Footer Band */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-10 bg-neutral-50/60 border-b border-black/10">
                <div className="max-w-[1120px] grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-black/75">
                    <div>
                        <h2 className="font-bold text-black mb-1.5">What Happens After You Submit</h2>
                        <p className="leading-relaxed">
                            You receive an instant confirmation email from matryxtechnology@gmail.com. We review your
                            goals, prepare scope and pricing options, and schedule a quick call if helpful.
                        </p>
                    </div>
                    <div>
                        <h2 className="font-bold text-black mb-1.5">Direct Channels</h2>
                        <p className="leading-relaxed">
                            Sales:{" "}
                            <a href="mailto:sales@matryxtechnology.com" className="text-[#ff6b00] underline">
                                sales@matryxtechnology.com
                            </a>
                            <br />
                            General:{" "}
                            <a href="mailto:contact@matryxtechnology.com" className="text-[#ff6b00] underline">
                                contact@matryxtechnology.com
                            </a>
                            <br />
                            Direct:{" "}
                            <a href="mailto:nashit@matryxtechnology.com" className="text-[#ff6b00] underline">
                                nashit@matryxtechnology.com
                            </a>
                            <br />
                            Phone / WhatsApp: +91 9137857420 (Mumbai, IST)
                        </p>
                    </div>
                    <div>
                        <h2 className="font-bold text-black mb-1.5">Helpful Cost Guides</h2>
                        <p className="leading-relaxed">
                            <Link href="/website-cost-in-india" className="underline hover:text-[#ff6b00]">
                                Website Development Cost
                            </Link>{" "}
                            ·{" "}
                            <Link href="/ai-automation-cost-in-india" className="underline hover:text-[#ff6b00]">
                                AI Automation Cost
                            </Link>{" "}
                            ·{" "}
                            <Link href="/saas-mvp-development-cost-in-india" className="underline hover:text-[#ff6b00]">
                                SaaS MVP Cost
                            </Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
