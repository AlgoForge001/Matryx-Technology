import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";

export const metadata: Metadata = {
    title: "Products — Matryx Technology",
    description:
        "Matryx Technology software and SaaS products are launching soon. Explore our custom website, mobile app, SaaS & AI automation services.",
    robots: {
        index: false,
        follow: true,
    },
    alternates: {
        canonical: "https://www.matryxtechnology.com/products",
    },
    openGraph: {
        title: "Products — Matryx Technology",
        description:
            "Matryx Technology software and SaaS products are launching soon. Explore our custom website, mobile app, SaaS & AI automation services.",
        url: "https://www.matryxtechnology.com/products",
        type: "website",
        images: [{ url: "/landing.jpg", alt: "Matryx Technology Products" }],
    },
};

export default function ProductsPage() {
    return (
        <main className="pt-[60px] bg-white min-h-[75vh] flex flex-col">
            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Back to Home</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    products / status
                </span>
            </div>

            {/* Clean Coming Soon Section */}
            <section className="flex-1 flex items-center px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
                <div className="max-w-[720px]">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-black/15 bg-neutral-50 font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                        <span>Launching Soon</span>
                    </div>

                    <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black mb-5">
                        Products will be launched soon.
                    </h1>

                    <p className="text-base sm:text-lg text-black/65 leading-relaxed mb-8">
                        Stay tuned — we will share updates here as soon as our first products go live. In the meantime, feel free to explore our services or reach out if you want to build something together.
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <Link
                            href="/#services"
                            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_16px_rgba(255,107,0,0.22)]"
                        >
                            <span>Explore Our Services</span>
                            <ArrowUpRight
                                size={16}
                                strokeWidth={2.5}
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                        <a
                            href="mailto:matryxtechnology@gmail.com?subject=Matryx%20Products%20Inquiry"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                        >
                            <Mail size={16} />
                            <span>Contact Us</span>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
