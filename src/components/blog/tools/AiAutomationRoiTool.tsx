"use client";

import { useState } from "react";
import { Calculator, ExternalLink } from "lucide-react";

const TOOLS = [
    { name: "n8n Self-Hosting Docs", href: "https://docs.n8n.io/hosting/" },
    { name: "OpenAI API Pricing", href: "https://openai.com/api/pricing/" },
    { name: "Anthropic Claude Pricing", href: "https://www.anthropic.com/pricing" },
    { name: "WhatsApp Business Platform Pricing", href: "https://developers.facebook.com/docs/whatsapp/pricing" },
];

/**
 * Interactive calculator comparing monthly AI customer-chat / workflow volume vs saved team hours.
 */
export function AiAutomationRoiTool() {
    const [dailyLeadsOrChats, setDailyLeadsOrChats] = useState(40);
    const [hostingMode, setHostingMode] = useState<"n8n-vps" | "make-cloud">("n8n-vps");
    const [modelTier, setModelTier] = useState<"mini" | "hybrid">("mini");

    const monthlyItems = dailyLeadsOrChats * 30;
    const apiEstimateInr =
        modelTier === "mini"
            ? Math.max(150, Math.round(monthlyItems * 0.45))
            : Math.max(400, Math.round(monthlyItems * 1.4));
    const toolEstimateInr = hostingMode === "n8n-vps" ? 900 : Math.max(850, Math.round(monthlyItems * 0.7));
    const savedHoursPerMonth = Math.round((monthlyItems * 3) / 60);

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border border-black/15 bg-neutral-50/70 p-6 sm:p-8 space-y-6"
        >
            <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Calculator size={14} />
                    <span>Interactive Calculator // AI Workflow &amp; API Cost Estimator</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                    Estimate Monthly Automation Volume &amp; API Spend
                </h2>
                <p className="text-xs sm:text-sm text-black/65">
                    Adjust daily enquiries/messages and stack mode to estimate recurring infrastructure vs. hours saved.
                </p>
            </div>

            <div className="space-y-4">
                <div>
                    <div className="flex justify-between text-xs sm:text-sm font-semibold text-black mb-2">
                        <span>Daily Leads / Customer Messages</span>
                        <span className="font-mono text-[#ff6b00]">{dailyLeadsOrChats} / day ({monthlyItems}/mo)</span>
                    </div>
                    <input
                        type="range"
                        min={10}
                        max={500}
                        step={10}
                        value={dailyLeadsOrChats}
                        onChange={(e) => setDailyLeadsOrChats(Number(e.target.value))}
                        className="w-full accent-[#ff6b00]"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <span className="font-mono text-[10px] uppercase text-black/55">Orchestration Mode</span>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setHostingMode("n8n-vps")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    hostingMode === "n8n-vps"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Self-Hosted n8n
                            </button>
                            <button
                                type="button"
                                onClick={() => setHostingMode("make-cloud")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    hostingMode === "make-cloud"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Make / Zapier Cloud
                            </button>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="font-mono text-[10px] uppercase text-black/55">AI Model Routing</span>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setModelTier("mini")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    modelTier === "mini"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Fast / Mini Model
                            </button>
                            <button
                                type="button"
                                onClick={() => setModelTier("hybrid")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    modelTier === "hybrid"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Hybrid Reasoning
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-black/10 bg-white p-4">
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Est. Monthly API Spend</div>
                    <div className="text-base sm:text-lg font-extrabold text-[#ff6b00] mt-0.5">
                        ~₹{apiEstimateInr.toLocaleString("en-IN")} / mo
                    </div>
                </div>
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Est. Workflow Infra</div>
                    <div className="text-base sm:text-lg font-extrabold text-black mt-0.5">
                        ~₹{toolEstimateInr.toLocaleString("en-IN")} / mo
                    </div>
                </div>
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Manual Handling Saved</div>
                    <div className="text-base sm:text-lg font-extrabold text-emerald-700 mt-0.5">
                        ~{savedHoursPerMonth} hrs / mo
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-black/10 text-xs text-black/65">
                {TOOLS.map((tool) => (
                    <a
                        key={tool.name}
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#ff6b00] underline underline-offset-2"
                    >
                        <span>{tool.name}</span>
                        <ExternalLink size={11} />
                    </a>
                ))}
            </div>
        </section>
    );
}
