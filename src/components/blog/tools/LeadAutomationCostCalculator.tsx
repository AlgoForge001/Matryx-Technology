"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Check, MessageCircle } from "lucide-react";

type LeadModule = {
    id: string;
    label: string;
    setupMin: number;
    setupMax: number;
    monthlyMin: number;
    monthlyMax: number;
    hoursSavedPer100: number;
    defaultOn?: boolean;
};

const LEAD_MODULES: LeadModule[] = [
    {
        id: "capture",
        label: "Multi-source capture & cleanup (Web / Ads / IndiaMART)",
        setupMin: 8000,
        setupMax: 16000,
        monthlyMin: 500,
        monthlyMax: 1100,
        hoursSavedPer100: 4,
        defaultOn: true,
    },
    {
        id: "crm-sync",
        label: "CRM updates & duplicate checks (Zoho / HubSpot / Sheets)",
        setupMin: 9000,
        setupMax: 18000,
        monthlyMin: 500,
        monthlyMax: 1000,
        hoursSavedPer100: 5,
        defaultOn: true,
    },
    {
        id: "routing",
        label: "Territory / rep auto-assignment + instant alerts",
        setupMin: 6000,
        setupMax: 12000,
        monthlyMin: 300,
        monthlyMax: 600,
        hoursSavedPer100: 2.5,
        defaultOn: true,
    },
    {
        id: "followups",
        label: "Scheduled email & WhatsApp follow-up sequences",
        setupMin: 12000,
        setupMax: 24000,
        monthlyMin: 1200,
        monthlyMax: 3200,
        hoursSavedPer100: 6,
    },
    {
        id: "ai-scoring",
        label: "AI lead qualification & reply drafting",
        setupMin: 14000,
        setupMax: 28000,
        monthlyMin: 1000,
        monthlyMax: 2800,
        hoursSavedPer100: 5,
    },
    {
        id: "quotation",
        label: "Automated PDF quotation draft from rate sheet",
        setupMin: 18000,
        setupMax: 38000,
        monthlyMin: 800,
        monthlyMax: 1800,
        hoursSavedPer100: 7,
    },
];

function round500(n: number) {
    return Math.round(n / 500) * 500;
}

function round100(n: number) {
    return Math.round(n / 100) * 100;
}

/**
 * Interactive cost & payback estimator specifically tailored for AI lead automation workflows.
 */
export function LeadAutomationCostCalculator() {
    const [monthlyLeads, setMonthlyLeads] = useState(400);
    const [teamSize, setTeamSize] = useState(5);
    const [hourlyCostInr, setHourlyCostInr] = useState(300);
    const [selectedIds, setSelectedIds] = useState<string[]>(
        LEAD_MODULES.filter((m) => m.defaultOn).map((m) => m.id)
    );

    const toggle = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const activeModules = LEAD_MODULES.filter((m) => selectedIds.includes(m.id));
    const hasSelection = activeModules.length > 0;

    // Gentle scaling for larger teams (round-robin logic, extra CRM permissions, more QA)
    const teamMultiplier = teamSize >= 20 ? 1.35 : teamSize >= 10 ? 1.18 : 1;
    const setupMin = hasSelection
        ? round500(activeModules.reduce((sum, m) => sum + m.setupMin, 0) * teamMultiplier)
        : 0;
    const setupMax = hasSelection
        ? round500(activeModules.reduce((sum, m) => sum + m.setupMax, 0) * teamMultiplier)
        : 0;

    const usageBumpMin = hasSelection ? Math.round((monthlyLeads / 400) * 350) : 0;
    const usageBumpMax = hasSelection ? Math.round((monthlyLeads / 400) * 1000) : 0;

    const monthlyMin = hasSelection
        ? round100(activeModules.reduce((sum, m) => sum + m.monthlyMin, 0) + usageBumpMin)
        : 0;
    const monthlyMax = hasSelection
        ? round100(activeModules.reduce((sum, m) => sum + m.monthlyMax, 0) + usageBumpMax)
        : 0;

    const hoursSaved = hasSelection
        ? Math.round(
              activeModules.reduce((sum, m) => sum + m.hoursSavedPer100, 0) * (monthlyLeads / 100)
          )
        : 0;
    const valueSavedInr = hoursSaved * hourlyCostInr;
    const avgSetup = (setupMin + setupMax) / 2;
    const avgMonthly = (monthlyMin + monthlyMax) / 2;
    const netMonthlyGain = valueSavedInr - avgMonthly;
    const paybackMonths = netMonthlyGain > 0 ? (avgSetup / netMonthlyGain).toFixed(1) : null;

    const whatsappHref = `https://wa.me/919137857420?text=${encodeURIComponent(
        hasSelection
            ? `Hi Nashit, I estimated my AI Lead Automation budget:\nLeads/mo: ${monthlyLeads}\nTeam size: ${teamSize}\nModules: ${activeModules.map((m) => m.label).join(", ")}\nEst. Setup: ₹${setupMin.toLocaleString("en-IN")}–₹${setupMax.toLocaleString("en-IN")}\nEst. Monthly: ₹${monthlyMin.toLocaleString("en-IN")}–₹${monthlyMax.toLocaleString("en-IN")}\nCan we review scope?`
            : "Hi Nashit, I'd like a quote for AI lead automation for my sales team."
    )}`;

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-white overflow-hidden shadow-[0_6px_28px_rgba(0,0,0,0.06)]"
        >
            <div className="bg-black text-white px-6 sm:px-8 py-5 border-b-2 border-[#ff6b00] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
                        <Calculator size={14} />
                        <span>Interactive Lead Automation Cost &amp; Payback Calculator</span>
                    </div>
                    <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight mt-0.5">
                        Calculate Your Setup Fee &amp; Break-Even Time
                    </h2>
                </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-black/75">
                            <label htmlFor="la-leads">Monthly Leads</label>
                            <span className="font-mono text-[#ff6b00]">{monthlyLeads.toLocaleString("en-IN")}</span>
                        </div>
                        <input
                            id="la-leads"
                            type="range"
                            min={50}
                            max={3000}
                            step={50}
                            value={monthlyLeads}
                            onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                            className="w-full accent-[#ff6b00]"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-black/75">
                            <label htmlFor="la-team">Sales Team Size</label>
                            <span className="font-mono text-[#ff6b00]">{teamSize} people</span>
                        </div>
                        <input
                            id="la-team"
                            type="range"
                            min={1}
                            max={40}
                            step={1}
                            value={teamSize}
                            onChange={(e) => setTeamSize(Number(e.target.value))}
                            className="w-full accent-[#ff6b00]"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-black/75">
                            <label htmlFor="la-rate">Staff Time Value (₹/hr)</label>
                            <span className="font-mono text-[#ff6b00]">₹{hourlyCostInr}/hr</span>
                        </div>
                        <input
                            id="la-rate"
                            type="range"
                            min={150}
                            max={1500}
                            step={50}
                            value={hourlyCostInr}
                            onChange={(e) => setHourlyCostInr(Number(e.target.value))}
                            className="w-full accent-[#ff6b00]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {LEAD_MODULES.map((mod) => {
                        const checked = selectedIds.includes(mod.id);
                        return (
                            <button
                                key={mod.id}
                                type="button"
                                role="checkbox"
                                aria-checked={checked}
                                onClick={() => toggle(mod.id)}
                                className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                                    checked
                                        ? "border-[#ff6b00] bg-[#ff6b00]/5"
                                        : "border-black/15 bg-neutral-50/50 hover:border-black/30"
                                }`}
                            >
                                <span
                                    className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                                        checked
                                            ? "bg-[#ff6b00] border-[#ff6b00] text-white"
                                            : "bg-white border-black/25 text-transparent"
                                    }`}
                                >
                                    <Check size={13} strokeWidth={3} />
                                </span>
                                <span className="text-xs sm:text-sm font-bold text-black leading-snug">
                                    {mod.label}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="rounded-xl border border-black/15 bg-neutral-50 p-5 space-y-4">
                    {hasSelection ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                <div className="rounded-lg bg-white border border-black/10 p-3.5">
                                    <div className="font-mono text-[10px] uppercase text-black/50">Est. One-Time Setup</div>
                                    <div className="text-lg font-black text-black mt-0.5">
                                        ₹{setupMin.toLocaleString("en-IN")}–₹{setupMax.toLocaleString("en-IN")}
                                    </div>
                                </div>
                                <div className="rounded-lg bg-white border border-black/10 p-3.5">
                                    <div className="font-mono text-[10px] uppercase text-black/50">Est. Monthly Running</div>
                                    <div className="text-lg font-black text-[#ff6b00] mt-0.5">
                                        ₹{monthlyMin.toLocaleString("en-IN")}–₹{monthlyMax.toLocaleString("en-IN")}
                                    </div>
                                </div>
                                <div className="rounded-lg bg-white border border-black/10 p-3.5">
                                    <div className="font-mono text-[10px] uppercase text-black/50">Time Saved / Month</div>
                                    <div className="text-lg font-black text-emerald-700 mt-0.5">
                                        ~{hoursSaved} hrs (₹{valueSavedInr.toLocaleString("en-IN")})
                                    </div>
                                </div>
                                <div className="rounded-lg bg-white border border-black/10 p-3.5">
                                    <div className="font-mono text-[10px] uppercase text-black/50">Est. Payback</div>
                                    <div className="text-lg font-black text-black mt-0.5">
                                        {paybackMonths ? `~${paybackMonths} months` : "Low volume"}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Link
                                    href="/contact?focus=AI%20Automation"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors"
                                >
                                    <span>Get Exact Scope &amp; Quote</span>
                                    <ArrowUpRight size={15} />
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-black/20 bg-white hover:border-black text-black text-sm font-bold transition-colors"
                                >
                                    <MessageCircle size={15} className="text-emerald-600" />
                                    <span>Share Estimate on WhatsApp</span>
                                </a>
                            </div>
                        </>
                    ) : (
                        <p className="text-sm font-semibold text-black/65 text-center py-3">
                            Select at least one lead automation module to calculate setup cost and payback time.
                        </p>
                    )}

                    <p className="text-[11px] text-black/55 border-t border-black/10 pt-3">
                        Indicative 2027 estimates (excl. GST). Payback reflects time savings only — faster response speed typically adds revenue lift on top, depending on your close rate.
                    </p>
                </div>
            </div>
        </section>
    );
}
