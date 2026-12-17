"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Globe2, Layers, Cpu } from "lucide-react";

const metrics = [
    { label: "Client Reach", value: "Worldwide", desc: "Remote delivery across North America, Europe, MENA & APAC" },
    { label: "Core Disciplines", value: "Web · Apps · AI", desc: "Websites, mobile apps, SaaS products & practical automation" },
    { label: "Delivery Model", value: "Direct Build", desc: "Work directly with the engineer scoping and shipping your code" },
];

export default function About() {
    return (
        <section id="about" className="bg-white border-b border-black/10">
            {/* 1. Header Box (Replicating "Universe is where builders become orchestrators") */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="max-w-[1200px]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black max-w-[850px] mb-6">
                            Matryx turns product ideas and manual workflows into reliable software
                        </h2>

                        {/* Pixel Glyph Grid (Replicating the colored pixel art from the screenshot) */}
                        <div className="flex items-center gap-1.5 pt-2" aria-hidden="true">
                            <span className="w-3.5 h-3.5 bg-[#ff6b00]" />
                            <span className="w-3.5 h-3.5 bg-black" />
                            <span className="w-3.5 h-3.5 bg-neutral-300" />
                            <span className="w-3.5 h-3.5 bg-[#ff6b00]/30" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 2. Modular Architecture Grid */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/10">
                {/* Left Column: Mission & Highlights */}
                <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-12">
                    <div>
                        <div className="font-mono text-xs text-black/50 tracking-wider mb-6">
                            dev.mission()
                        </div>
                        <p className="text-lg sm:text-xl text-black/85 leading-relaxed font-normal mb-6">
                            Matryx Technology is a Mumbai-based web development, mobile app, SaaS, and
                            AI automation agency working with founders, businesses, and brands worldwide.
                            We build clean custom websites, Android &amp; cross-platform apps, SaaS products,
                            and practical automations that save real hours.
                        </p>
                        <p className="text-sm sm:text-base text-black/60 leading-relaxed mb-8">
                            No bloated agency layers or inflated claims — you collaborate directly with
                            the builder from product architecture and UI design through APIs, billing
                            setup, and live deployment.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-black hover:bg-[#ff6b00] text-white text-sm font-semibold transition-colors w-fit"
                        >
                            <span>Read About Us</span>
                            <ArrowUpRight size={16} />
                        </Link>
                        <a
                            href="#services"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/15 bg-neutral-50 hover:bg-neutral-100 text-black text-sm font-semibold transition-colors w-fit"
                        >
                            <span>Explore Our Capabilities</span>
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>

                {/* Right Column: Tabular Metrics & System Capabilities */}
                <div className="flex flex-col divide-y divide-black/10 bg-neutral-50/40">
                    <div className="p-6 sm:p-8 flex items-center justify-between font-mono text-xs text-black/50 uppercase tracking-wider">
                        <span>system.overview // global-remote</span>
                        <span>status: accepting_projects</span>
                    </div>

                    {metrics.map((metric, i) => (
                        <div key={metric.label} className="p-6 sm:p-8 flex flex-col justify-between group hover:bg-white transition-colors">
                            <div className="flex items-baseline justify-between mb-2">
                                <span className="font-mono text-xs text-black/60 uppercase tracking-wider">
                                    {`0${i + 1} // ${metric.label}`}
                                </span>
                                <span className="text-2xl sm:text-3xl font-extrabold text-[#ff6b00]">
                                    {metric.value}
                                </span>
                            </div>
                            <p className="text-sm text-black/65">
                                {metric.desc}
                            </p>
                        </div>
                    ))}

                    {/* Tech Capabilities Row */}
                    <div className="p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white">
                        <div className="flex items-center gap-2 text-xs font-mono text-black/80">
                            <Code2 size={16} className="text-[#ff6b00]" />
                            <span>Web &amp; SaaS</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-black/80">
                            <Layers size={16} className="text-[#ff6b00]" />
                            <span>Mobile Apps</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-black/80">
                            <Globe2 size={16} className="text-[#ff6b00]" />
                            <span>Global Remote</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-black/80">
                            <Cpu size={16} className="text-[#ff6b00]" />
                            <span>AI Workflows</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
