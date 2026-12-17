import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";

/**
 * Consistent E-E-A-T author credentials block for Nashit Ansari / Matryx Technology.
 */
export function BlogAuthorBox() {
    return (
        <section
            aria-label="About the author"
            className="rounded-2xl border border-black/15 bg-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start justify-between"
        >
            <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#ff6b00] font-bold">
                    <ShieldCheck size={14} />
                    <span>About the Author</span>
                    <span className="text-black/30">·</span>
                    <span className="inline-flex items-center gap-1 text-black/60">
                        <MapPin size={12} /> Mumbai, India
                    </span>
                </div>

                <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-black tracking-tight">
                        Nashit Ansari — Founder &amp; Lead Engineer, Matryx Technology
                    </h2>
                    <p className="text-sm text-black/75 leading-relaxed mt-2 max-w-[740px]">
                        Nashit founded Matryx Technology in Mumbai (March 2026) to build custom Next.js websites,
                        SaaS MVPs, mobile apps (Kotlin, Flutter, React Native), and practical AI workflows without
                        bloated agency layers. He has delivered digital products across car-service SaaS, schools,
                        Chartered Accountants, doctors &amp; medical clinics, and collaborated with teams including
                        Techinnosphere and DigitalMediaBombay.
                    </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
                    <Link href="/about" className="text-black hover:text-[#ff6b00] underline underline-offset-4">
                        Founder Profile &amp; Work →
                    </Link>
                    <Link
                        href="/web-development-agency-mumbai"
                        className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                    >
                        Mumbai Web Agency Overview →
                    </Link>
                    <Link href="/contact" className="text-black hover:text-[#ff6b00] underline underline-offset-4 inline-flex items-center gap-1">
                        <span>Ask a Question</span>
                        <ArrowUpRight size={13} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
