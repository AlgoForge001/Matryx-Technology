"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, ArrowUp, Phone, Github, Linkedin, Youtube, ArrowUpRight } from "lucide-react";

const serviceLinks = [
    { name: "Website Building", href: "/services/websites" },
    { name: "SaaS Products", href: "/services/saas" },
    { name: "AI Automation", href: "/services/ai-automation" },
    { name: "Mobile Apps", href: "/services/mobile-apps" },
    { name: "SEO & GEO", href: "/services/seo-geo" },
    { name: "Social Media Management", href: "/services/social-media" },
];

const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Mumbai Web Agency", href: "/web-development-agency-mumbai" },
    { name: "Why Choose Us", href: "/#why-us" },
    { name: "Products", href: "/products" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Your Data", href: "/your-data" },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="md:sticky md:bottom-0 md:z-0 bg-white text-black border-t border-black/10">
            {/* Top Modular Columns */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-black/10 border-b border-black/10">
                {/* Brand & Big Logo Column */}
                <div className="lg:col-span-4 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3.5 mb-5"
                        >
                            <Image
                                src="/logo-mark.png"
                                alt="Matryx Technology"
                                width={80}
                                height={84}
                                className="h-16 sm:h-20 w-auto object-contain"
                            />
                            <div className="flex flex-col leading-none">
                                <span className="text-xl sm:text-2xl font-black tracking-[-0.03em] text-black">
                                    MATRYX
                                </span>
                                <span className="font-mono text-[11px] font-bold tracking-widest text-[#ff6b00] uppercase mt-1">
                                    TECHNOLOGY
                                </span>
                            </div>
                        </Link>

                        <p className="text-sm text-black/65 leading-relaxed max-w-[340px]">
                            Mumbai-based web development, mobile app (Kotlin, Flutter, React Native), SaaS, AI automation, and SEO/GEO agency working with clients in Mumbai and worldwide.
                        </p>
                    </div>

                    <div className="pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-black/70">
                        <span>© 2026 Matryx Technology · Mumbai</span>
                        <span className="inline-flex items-center gap-1.5 text-black/75 font-semibold">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>MUMBAI &amp; WORLDWIDE</span>
                        </span>
                    </div>
                </div>

                {/* Services Column */}
                <div className="lg:col-span-3 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider mb-5">
                            01 // Services
                        </div>
                        <nav className="flex flex-col space-y-3">
                            {serviceLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm sm:text-base font-medium text-black/75 hover:text-[#ff6b00] transition-colors w-fit"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Studio / Company Column */}
                <div className="lg:col-span-2 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider mb-5">
                            02 // Studio
                        </div>
                        <nav className="flex flex-col space-y-3">
                            {companyLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm sm:text-base font-medium text-black/75 hover:text-[#ff6b00] transition-colors w-fit"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Connect & Top Action Column */}
                <div className="lg:col-span-3 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider mb-5">
                            03 // Connect
                        </div>
                        <div className="space-y-3 text-sm sm:text-base">
                            <a
                                href="mailto:sales@matryxtechnology.com"
                                className="flex items-start gap-2.5 text-black/80 hover:text-[#ff6b00] transition-colors break-all font-medium"
                            >
                                <Mail size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span>
                                    <span className="block font-mono text-[10px] uppercase tracking-wider text-black/50 leading-tight">
                                        Sales &amp; Quotes
                                    </span>
                                    <span>sales@matryxtechnology.com</span>
                                </span>
                            </a>
                            <a
                                href="mailto:contact@matryxtechnology.com"
                                className="flex items-start gap-2.5 text-black/80 hover:text-[#ff6b00] transition-colors break-all font-medium"
                            >
                                <Mail size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span>
                                    <span className="block font-mono text-[10px] uppercase tracking-wider text-black/50 leading-tight">
                                        General
                                    </span>
                                    <span>contact@matryxtechnology.com</span>
                                </span>
                            </a>
                            <a
                                href="mailto:nashit@matryxtechnology.com"
                                className="flex items-start gap-2.5 text-black/80 hover:text-[#ff6b00] transition-colors break-all font-medium"
                            >
                                <Mail size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                <span>
                                    <span className="block font-mono text-[10px] uppercase tracking-wider text-black/50 leading-tight">
                                        Direct
                                    </span>
                                    <span>nashit@matryxtechnology.com</span>
                                </span>
                            </a>
                            <a
                                href="tel:+919137857420"
                                className="flex items-center gap-2.5 text-black/80 hover:text-[#ff6b00] transition-colors font-medium pt-1"
                            >
                                <Phone size={16} className="text-[#ff6b00] shrink-0" />
                                <span>+91 9137857420</span>
                            </a>
                            <a
                                href="https://clutch.co/profile/matryx-technology"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors pt-1"
                            >
                                <span>Clutch Profile</span>
                                <ArrowUpRight size={14} className="text-[#ff6b00] shrink-0" />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-black/10">
                        <div className="flex flex-wrap items-center gap-2">
                            <a
                                href="https://www.instagram.com/matryx_technology?igsh=MWJzM3V4c2F2Z21xOQ=="
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-9 h-9 rounded-lg border border-black/15 bg-neutral-50 hover:bg-[#ff6b00] hover:border-[#ff6b00] hover:text-white text-black/75 flex items-center justify-center transition-colors"
                            >
                                <Instagram size={16} />
                            </a>
                            <a
                                href="https://www.youtube.com/@matryxtechnologyofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="w-9 h-9 rounded-lg border border-black/15 bg-neutral-50 hover:bg-[#ff6b00] hover:border-[#ff6b00] hover:text-white text-black/75 flex items-center justify-center transition-colors"
                            >
                                <Youtube size={16} />
                            </a>
                            <a
                                href="https://github.com/matryx-technology"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="w-9 h-9 rounded-lg border border-black/15 bg-neutral-50 hover:bg-[#ff6b00] hover:border-[#ff6b00] hover:text-white text-black/75 flex items-center justify-center transition-colors"
                            >
                                <Github size={16} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/ansari-mohd-nashit-mohd-naseem-82217a372"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-9 h-9 rounded-lg border border-black/15 bg-neutral-50 hover:bg-[#ff6b00] hover:border-[#ff6b00] hover:text-white text-black/75 flex items-center justify-center transition-colors"
                            >
                                <Linkedin size={16} />
                            </a>
                            <a
                                href="https://x.com/Nashit_Matryx"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                                className="w-9 h-9 rounded-lg border border-black/15 bg-neutral-50 hover:bg-[#ff6b00] hover:border-[#ff6b00] hover:text-white text-black/75 flex items-center justify-center transition-colors"
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:contact@matryxtechnology.com"
                                aria-label="Email"
                                className="w-9 h-9 rounded-lg border border-black/15 bg-neutral-50 hover:bg-[#ff6b00] hover:border-[#ff6b00] hover:text-white text-black/75 flex items-center justify-center transition-colors"
                            >
                                <Mail size={16} />
                            </a>
                        </div>

                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-black/15 bg-neutral-50 hover:bg-black hover:border-black hover:text-white text-black text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                            <span>TOP</span>
                            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Giant Wordmark Band (Orange, Black & White) */}
            <div className="w-full px-4 sm:px-8 lg:px-10 py-10 sm:py-14 bg-neutral-50/70 flex flex-col items-center justify-center overflow-hidden">
                <div
                    className="w-full select-none text-center font-black uppercase tracking-[-0.045em] leading-[0.9] whitespace-nowrap text-[clamp(1.95rem,8.1vw,9.2rem)]"
                    aria-label="Matryx Technology"
                >
                    <span className="text-[#ff6b00]">MATRYX</span>
                    <span className="text-white [-webkit-text-stroke:2px_#0a0a0a] sm:[-webkit-text-stroke:2.5px_#0a0a0a] ml-2 sm:ml-4 drop-shadow-[3px_3px_0px_#0a0a0a]">
                        TECHNOLOGY
                    </span>
                </div>
            </div>
        </footer>
    );
}
