"use client";

import { useState } from "react";
import { Calculator, ExternalLink } from "lucide-react";

const OFFICIAL_LINKS = [
    { name: "Asana Official Pricing", href: "https://asana.com/pricing" },
    { name: "monday.com Official Pricing", href: "https://monday.com/pricing" },
    {
        name: "monday.com Seat-Bucket Docs",
        href: "https://support.monday.com/hc/en-us/articles/4405633151634",
    },
    { name: "Capterra Asana Pricing", href: "https://www.capterra.com/p/184581/Asana-PM/pricing/" },
];

function getAsanaBilledSeats(users: number): number {
    if (users <= 2) return 2;
    if (users <= 5) return users;
    return Math.ceil(users / 5) * 5;
}

function getMondayBilledSeats(users: number): number {
    if (users <= 3) return 3;
    if (users <= 5) return 5;
    return Math.ceil(users / 5) * 5;
}

function formatUsd(amount: number): string {
    return `$${amount.toLocaleString("en-US", {
        minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
    })}`;
}

/**
 * Interactive seat-bracket cost calculator comparing Asana and monday.com across team sizes and billing cycles.
 */
export function AsanaVsMondayCalculatorTool() {
    const [teamSize, setTeamSize] = useState(6);
    const [tierMode, setTierMode] = useState<"starter-standard" | "advanced-pro">("starter-standard");
    const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");
    const [includeMondayAiBundle, setIncludeMondayAiBundle] = useState(false);

    const asanaSeats = getAsanaBilledSeats(teamSize);
    const mondaySeats = getMondayBilledSeats(teamSize);

    const asanaRate =
        tierMode === "starter-standard"
            ? billingCycle === "annual"
                ? 10.99
                : 13.49
            : billingCycle === "annual"
              ? 24.99
              : 30.49;

    const mondayRate =
        tierMode === "starter-standard"
            ? billingCycle === "annual"
                ? 12
                : 14
            : billingCycle === "annual"
              ? 19
              : 24;

    const mondayAiYearlyAddon =
        includeMondayAiBundle ? (tierMode === "starter-standard" ? 20 * 12 : 30 * 12) : 0;

    const asanaYearly = Number((asanaSeats * asanaRate * 12).toFixed(2));
    const mondayYearly = Number((mondaySeats * mondayRate * 12 + mondayAiYearlyAddon).toFixed(2));
    const diff = Number(Math.abs(mondayYearly - asanaYearly).toFixed(2));
    const cheaperLabel =
        asanaYearly < mondayYearly
            ? `Asana saves ~${formatUsd(diff)}/yr`
            : mondayYearly < asanaYearly
              ? `monday.com saves ~${formatUsd(diff)}/yr`
              : "Equal annual cost";

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border border-black/15 bg-neutral-50/70 p-6 sm:p-8 space-y-6"
        >
            <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Calculator size={14} />
                    <span>Interactive Seat-Bracket Calculator // USD Yearly Spend</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                    Compare Your Real Annual Bill (2 to 25 Users)
                </h2>
                <p className="text-xs sm:text-sm text-black/65">
                    Includes Asana&apos;s 2-seat minimum and 6–25 user 5-seat increments alongside monday.com&apos;s
                    3-seat minimum and 5-seat buckets. Notice what happens when you move from 5 to 6 users.
                </p>
            </div>

            <div className="space-y-4">
                <div>
                    <div className="flex justify-between text-xs sm:text-sm font-semibold text-black mb-2">
                        <span>Internal Staff Needing Paid Seats</span>
                        <span className="font-mono text-[#ff6b00]">
                            {teamSize} {teamSize === 1 ? "person" : "people"} → Asana {asanaSeats} seats / monday{" "}
                            {mondaySeats} seats
                        </span>
                    </div>
                    <input
                        type="range"
                        min={2}
                        max={25}
                        step={1}
                        value={teamSize}
                        onChange={(e) => setTeamSize(Number(e.target.value))}
                        className="w-full accent-[#ff6b00]"
                    />
                    <div className="flex justify-between font-mono text-[10px] text-black/45 mt-1">
                        <span>2 (Asana min)</span>
                        <span>3 (monday min)</span>
                        <span>5 (no jump)</span>
                        <span>6 (both jump to 10)</span>
                        <span>15</span>
                        <span>25</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <span className="font-mono text-[10px] uppercase text-black/55">Like-for-Like Tier</span>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setTierMode("starter-standard")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    tierMode === "starter-standard"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Starter vs Standard
                            </button>
                            <button
                                type="button"
                                onClick={() => setTierMode("advanced-pro")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    tierMode === "advanced-pro"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Advanced vs Pro
                            </button>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="font-mono text-[10px] uppercase text-black/55">Billing Term</span>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setBillingCycle("annual")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    billingCycle === "annual"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Annual (Best Rate)
                            </button>
                            <button
                                type="button"
                                onClick={() => setBillingCycle("monthly")}
                                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                                    billingCycle === "monthly"
                                        ? "border-[#ff6b00] bg-white text-black"
                                        : "border-black/10 bg-white/60 text-black/65"
                                }`}
                            >
                                Monthly (Flexible)
                            </button>
                        </div>
                    </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-black/75 cursor-pointer select-none pt-1">
                    <input
                        type="checkbox"
                        checked={includeMondayAiBundle}
                        onChange={(e) => setIncludeMondayAiBundle(e.target.checked)}
                        className="mt-0.5 accent-[#ff6b00]"
                    />
                    <span>
                        Add monday.com May 2026+ AI credit baseline (approx. +$20/mo Standard or +$30/mo Pro — confirm
                        exact account terms at checkout)
                    </span>
                </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-black/10 bg-white p-4">
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">
                        Asana ({asanaSeats} billed seats × ${asanaRate})
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-black mt-0.5">
                        {formatUsd(asanaYearly)} / yr
                    </div>
                    <div className="text-[11px] font-mono text-black/55 mt-0.5">
                        ~{formatUsd(Number((asanaYearly / 12 / teamSize).toFixed(2)))} effective / real user / mo
                    </div>
                </div>
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">
                        monday ({mondaySeats} bucket seats × ${mondayRate})
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-black mt-0.5">
                        {formatUsd(mondayYearly)} / yr
                    </div>
                    <div className="text-[11px] font-mono text-black/55 mt-0.5">
                        ~{formatUsd(Number((mondayYearly / 12 / teamSize).toFixed(2)))} effective / real user / mo
                    </div>
                </div>
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Annual Cost Outcome</div>
                    <div className="text-base sm:text-lg font-extrabold text-[#ff6b00] mt-0.5">{cheaperLabel}</div>
                    <div className="text-[11px] font-mono text-black/55 mt-0.5">
                        Excludes local tax / card FX fees
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-black/10 text-xs text-black/65">
                {OFFICIAL_LINKS.map((tool) => (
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
