"use client";

import { ShieldCheck, Zap, Globe2, Headphones } from "lucide-react";

const reasons = [
    {
        num: "01",
        code: "SCOPE.CLARITY",
        icon: ShieldCheck,
        title: "Clear Scope & Honest Pricing",
        description: "Defined milestones, upfront deliverables, and full code ownership — no hidden retainers or vague estimates.",
        metric: "Fixed Milestones",
    },
    {
        num: "02",
        code: "STACK.PRODUCTION",
        icon: Zap,
        title: "Clean, Maintainable Stack",
        description: "Built on TypeScript, Next.js, Postgres, and proven automation APIs so your team can scale or hand off cleanly.",
        metric: "You Own The Code",
    },
    {
        num: "03",
        code: "REACH.WORLDWIDE",
        icon: Globe2,
        title: "Timezone-Flexible Global Delivery",
        description: "Async-first collaboration with live sync windows for founders and teams across North America, Europe, MENA, and APAC.",
        metric: "Worldwide Remote",
    },
    {
        num: "04",
        code: "ACCESS.DIRECT",
        icon: Headphones,
        title: "Direct Builder Communication",
        description: "No middlemen or account managers — work directly with the engineer building, automating, and shipping your project.",
        metric: "Same-Day Updates",
    },
];

export default function WhyChooseUs() {
    return (
        <section id="why-us" className="bg-white border-b border-black/10">
            {/* Header */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                            03 // HOW WE WORK
                        </div>
                        <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            Why founders and teams work with Matryx
                        </h2>
                    </div>
                    <div className="text-black/60 font-mono text-xs max-w-[280px]">
                        {"// practical engineering, transparent milestones, global delivery"}
                    </div>
                </div>
            </div>

            {/* 4 Modular Columns Edge-to-Edge */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
                {reasons.map((reason) => {
                    const Icon = reason.icon;
                    return (
                        <div
                            key={reason.num}
                            className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[320px] hover:bg-neutral-50/80 transition-colors group"
                        >
                            <div>
                                {/* Monospace code index */}
                                <div className="flex items-center justify-between text-xs font-mono text-black/50 mb-6 pb-4 border-b border-black/10">
                                    <span>{`[${reason.num} // ${reason.code}]`}</span>
                                    <Icon size={16} className="text-[#ff6b00]" />
                                </div>

                                <h3 className="text-xl font-bold text-black mb-3 tracking-tight group-hover:text-[#ff6b00] transition-colors">
                                    {reason.title}
                                </h3>

                                <p className="text-sm text-black/70 leading-relaxed font-normal">
                                    {reason.description}
                                </p>
                            </div>

                            <div className="pt-8 mt-auto border-t border-black/10">
                                <span className="font-mono text-xs text-black/50 uppercase tracking-wider block mb-1">
                                    Benchmark
                                </span>
                                <span className="font-mono text-base font-bold text-black">
                                    {reason.metric}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
