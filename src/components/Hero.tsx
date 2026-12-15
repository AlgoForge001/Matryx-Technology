"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative pt-[60px] bg-white border-b border-black/10 overflow-hidden"
        >
            {/* 1. Giant Hero Title Box (Replicating UNIVERSE '26) */}
            <div className="w-full border-b border-black/10 px-4 sm:px-8 md:px-12 py-8 sm:py-12 md:py-16 bg-white select-none">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full"
                >
                    <div className="text-[clamp(2.6rem,8.8vw,9.8rem)] font-black uppercase tracking-[-0.04em] leading-[0.88] text-black flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="shrink-0">MATRYX</span>
                        <span className="shrink-0 flex items-baseline">
                            <span>TECHNOLOGY</span>
                            <span className="inline-flex items-baseline text-[clamp(1.8rem,6vw,6.5rem)] ml-1 sm:ml-2">
                                <span className="text-[#ff6b00] font-black">&apos;</span>
                                <span className="text-black font-black">26</span>
                            </span>
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* 2. Modular Grid Container (Left Meta/Prompt Box + Right Description/CTA Box) */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-black/10">
                {/* Left Column Box */}
                <div className="flex flex-col justify-between min-h-[340px] sm:min-h-[400px] relative">
                    {/* Top Metadata Row */}
                    <div className="flex items-center justify-between px-6 sm:px-10 py-5 text-[12px] sm:text-[13px] font-mono tracking-wider text-black/70 border-b border-black/10 uppercase">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                            <span>web, mobile, saas &amp; ai automation / working worldwide</span>
                        </div>
                        <div className="hidden sm:block text-black/60">
                            practical &amp; production-ready
                        </div>
                    </div>

                    {/* Middle Prompt & SEO H1 Heading */}
                    <div className="px-6 sm:px-10 py-10 sm:py-14 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <div className="font-mono text-sm sm:text-base font-bold text-black/55 mb-3">
                                scale-today<span className="text-[#ff6b00]">/</span>
                            </div>
                            <h1 className="text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.12] text-black max-w-[680px]">
                                Custom Websites, Mobile Apps, SaaS &amp; AI Automation
                            </h1>
                        </motion.div>
                    </div>

                    {/* Bottom Fine Coordinate Graph Paper Grid */}
                    <div
                        className="h-28 sm:h-36 w-full border-t border-black/10 relative overflow-hidden bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:28px_28px]"
                        aria-hidden="true"
                    >
                        {/* Crosshairs & Ticks */}
                        <div className="absolute top-2 left-3 font-mono text-[10px] text-black/40">
                            + GRID.X_01
                        </div>
                        <div className="absolute bottom-2 right-4 font-mono text-[10px] text-black/40">
                            DELIVERY.GLOBAL // REMOTE-FIRST
                        </div>
                    </div>
                </div>

                {/* Right Column Box */}
                <div className="flex flex-col justify-between bg-white divide-y divide-black/10">
                    {/* Top Description Box */}
                    <div className="p-6 sm:p-10 lg:p-12 flex-1 flex flex-col justify-center">
                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="text-[clamp(1.05rem,1.4vw,1.25rem)] text-black/85 leading-relaxed font-normal"
                        >
                            Matryx Technology partners with founders and businesses worldwide to build
                            custom websites, mobile apps, SaaS products, practical AI automation,
                            and SEO &amp; GEO growth — engineered for real operations, not buzzwords.
                        </motion.p>
                    </div>

                    {/* Bottom CTA Box (Replicating wide solid button) */}
                    <div className="p-6 sm:p-10 lg:p-12 bg-neutral-50/50">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                        >
                            <a
                                href="#contact"
                                className="group w-full py-4 sm:py-5 px-6 sm:px-8 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] active:bg-[#d65500] text-white flex items-center justify-between text-base sm:text-lg font-bold tracking-tight transition-all duration-200 shadow-[0_4px_20px_rgba(255,107,0,0.25)] hover:shadow-[0_6px_28px_rgba(255,107,0,0.35)]"
                            >
                                <span>Get Free Consultation</span>
                                <ArrowUpRight
                                    size={22}
                                    strokeWidth={2.6}
                                    className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
