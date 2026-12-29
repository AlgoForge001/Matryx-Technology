import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
    title: "Privacy Policy — Matryx Technology",
    description:
        "How Matryx Technology collects, uses, stores, and protects contact and inquiry information across our website and communication channels.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/privacy-policy",
    },
    openGraph: {
        title: "Privacy Policy — Matryx Technology",
        description:
            "How Matryx Technology collects, uses, stores, and protects contact and inquiry information.",
        url: "https://www.matryxtechnology.com/privacy-policy",
        type: "website",
        images: [{ url: "/landing.jpg", width: 1200, height: 800, alt: "Matryx Technology Privacy Policy" }],
    },
};

export default function PrivacyPolicyPage() {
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
                    legal / privacy-policy
                </span>
            </div>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[820px] mx-auto space-y-8 text-black/80 leading-relaxed">
                    <header className="space-y-4 border-b border-black/10 pb-8">
                        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#ff6b00] uppercase tracking-wider">
                            <ShieldCheck size={15} />
                            <span>Privacy Notice · Updated December 2026</span>
                        </div>
                        <h1 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black">
                            Privacy Policy
                        </h1>
                        <p className="text-sm sm:text-base text-black/70">
                            Matryx Technology (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), founded by Nashit Ansari in Mumbai, India, respects your personal data and keeps data collection limited to what is strictly necessary to respond to your project inquiry.
                        </p>
                    </header>

                    <section className="space-y-2">
                        <h2 className="text-xl font-bold text-black">1. Personal data we collect</h2>
                        <p className="text-sm sm:text-base">
                            When you submit the project intake form on our website, we collect your selected project category, full name, email address, optional phone number, project message, and your timestamped consent confirmation (<code className="font-mono text-xs bg-neutral-100 px-1.5 py-0.5 rounded">consentGivenAt</code>, <code className="font-mono text-xs bg-neutral-100 px-1.5 py-0.5 rounded">noticeVersion</code>, <code className="font-mono text-xs bg-neutral-100 px-1.5 py-0.5 rounded">purpose</code>).
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-xl font-bold text-black">2. Why we collect this data</h2>
                        <p className="text-sm sm:text-base">
                            We use your submitted contact details solely to review your project requirements, send an inquiry acknowledgment email, prepare a project quote, and communicate with you about your requested service. We do not sell, rent, or trade your personal data.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-xl font-bold text-black">3. Tools and third-party processors</h2>
                        <p className="text-sm sm:text-base">
                            To deliver reliable communication and site analytics, inquiry data or basic site traffic telemetry may pass through our service providers:
                        </p>
                        <ul className="list-disc pl-5 text-sm sm:text-base space-y-1.5">
                            <li><strong>Google Workspace / Gmail &amp; Google Sheets:</strong> stores submitted inquiry records and sends inquiry confirmation emails.</li>
                            <li><strong>Vercel Hosting &amp; Vercel Web Analytics:</strong> hosts this website and measures aggregated page views without selling personal profiles.</li>
                            <li><strong>WhatsApp (when initiated by you):</strong> if you choose to message us directly on WhatsApp (<code className="font-mono text-xs">+91 9137857420</code>), your chat is handled within WhatsApp.</li>
                        </ul>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-xl font-bold text-black">4. Data retention and security</h2>
                        <p className="text-sm sm:text-base">
                            We keep inquiry records only for as long as needed to handle your consultation, deliver contracted work, or maintain standard accounting and consent audit records. Access to inquiry records is restricted to authorized accounts protected with two-step verification.
                        </p>
                    </section>

                    <section className="space-y-2">
                        <h2 className="text-xl font-bold text-black">5. Your rights &amp; withdrawing consent</h2>
                        <p className="text-sm sm:text-base">
                            You may request access to, correction of, or deletion of your inquiry data, or withdraw your consent at any time via our{" "}
                            <Link href="/your-data" className="text-[#ff6b00] underline font-semibold">
                                Your Data &amp; Consent Rights page
                            </Link>
                            .
                        </p>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-2 text-sm">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                            Contact for Data Questions
                        </div>
                        <p className="text-black/80">
                            <strong>Contact Person:</strong> Nashit Ansari (Founder, Matryx Technology)
                            <br />
                            <strong>Email:</strong>{" "}
                            <a href="mailto:contact@matryxtechnology.com" className="underline">
                                contact@matryxtechnology.com
                            </a>
                            <br />
                            <strong>Phone / WhatsApp:</strong> +91 9137857420 · Mumbai, Maharashtra, India
                        </p>
                    </section>
                </div>
            </article>
        </main>
    );
}
