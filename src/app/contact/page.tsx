import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
    title: "Start Your Project | Get a Free Quote — Matryx Technology",
    description:
        "Tell us about your project and get a free quote. Websites, apps, SaaS, SEO and AI automation for clients worldwide.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/contact",
    },
    openGraph: {
        title: "Start Your Project | Get a Free Quote — Matryx Technology",
        description:
            "Tell us about your project and get a free quote. Websites, apps, SaaS, SEO and AI automation for clients worldwide.",
        url: "https://www.matryxtechnology.com/contact",
        type: "website",
        images: [{ url: "/landing.png", alt: "Contact Matryx Technology for a free quote" }],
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

            <Suspense fallback={<div className="min-h-[600px] bg-white" />}>
                <Contact headingAs="h1" />
            </Suspense>
        </main>
    );
}
