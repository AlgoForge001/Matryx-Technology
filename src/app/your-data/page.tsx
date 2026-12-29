import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, Check } from "lucide-react";

export const metadata: Metadata = {
    title: "Your Data & Consent Rights — Matryx Technology",
    description:
        "How to withdraw consent or request access, correction, or deletion of personal data shared with Matryx Technology.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/your-data",
    },
    openGraph: {
        title: "Your Data & Consent Rights — Matryx Technology",
        description:
            "Withdraw consent or request access, correction, or deletion of personal data shared with Matryx Technology.",
        url: "https://www.matryxtechnology.com/your-data",
        type: "website",
        images: [{ url: "/landing.jpg", width: 1200, height: 800, alt: "Matryx Technology Data Rights" }],
    },
};

export default function YourDataPage() {
    const deletionSubject = encodeURIComponent("Data Rights / Consent Withdrawal Request — Matryx Technology");
    const deletionBody = encodeURIComponent(
        "Hi Nashit,\n\nI would like to request (Access / Correction / Erasure / Consent Withdrawal) for the personal data associated with:\n- Full Name:\n- Email / Phone used:\n- Request details:\n"
    );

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
                    legal / your-data
                </span>
            </div>

            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[820px] mx-auto space-y-8 text-black/80 leading-relaxed">
                    <header className="space-y-4 border-b border-black/10 pb-8">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider">
                            DPDP DATA RIGHTS // CONSENT &amp; ERASURE
                        </div>
                        <h1 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black">
                            Manage Your Data &amp; Consent
                        </h1>
                        <p className="text-sm sm:text-base text-black/70">
                            If you submitted an inquiry through Matryx Technology and want to view, update, withdraw consent from, or permanently erase your details across our inquiry sheet and email threads, use this page.
                        </p>
                    </header>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <h2 className="text-lg font-bold text-black">What you can request</h2>
                        <ul className="space-y-2 text-sm sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span><strong>Access:</strong> Confirm what contact details or inquiry messages we hold for your email or phone number.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span><strong>Correction:</strong> Fix outdated contact information or project notes.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span><strong>Consent Withdrawal &amp; Erasure:</strong> Ask us to stop contacting you and remove your inquiry record from our Google Sheet and Gmail inbox (unless legally required to keep an invoice record).</span>
                            </li>
                        </ul>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-xl font-bold text-black">How we verify and process requests</h2>
                        <p className="text-sm sm:text-base">
                            To protect your privacy, please email us from the same email address you used in your original inquiry (or mention the phone number submitted) so we can verify ownership before modifying or deleting records. We log the receipt and completion date of every request and typically complete requests within 7 business days.
                        </p>
                    </section>

                    <section className="rounded-2xl border-2 border-black bg-white p-6 sm:p-8 space-y-4">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">
                            Direct Rights-Request Route
                        </div>
                        <p className="text-sm text-black/75">
                            Contact Founder &amp; Grievance Lead <strong>Nashit Ansari</strong> (Mumbai, India) using either route below:
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <a
                                href={`mailto:contact@matryxtechnology.com?subject=${deletionSubject}&body=${deletionBody}`}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b00] text-white px-5 py-3 text-sm font-semibold hover:bg-black transition-colors"
                            >
                                <Mail size={16} />
                                <span>Email Data Request (contact@matryxtechnology.com)</span>
                            </a>
                            <a
                                href="https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20would%20like%20to%20update%20or%20delete%20my%20inquiry%20data%20with%20Matryx%20Technology."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 text-black px-5 py-3 text-sm font-semibold hover:border-black transition-colors"
                            >
                                <MessageCircle size={16} />
                                <span>Message on WhatsApp</span>
                            </a>
                        </div>
                    </section>

                    <p className="text-xs text-black/55">
                        Read our full{" "}
                        <Link href="/privacy-policy" className="underline hover:text-[#ff6b00]">
                            Privacy Policy
                        </Link>{" "}
                        for details on how contact data is processed.
                    </p>
                </div>
            </section>
        </main>
    );
}
