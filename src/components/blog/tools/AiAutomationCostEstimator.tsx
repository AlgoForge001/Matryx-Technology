"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Check, MessageCircle } from "lucide-react";

const BUSINESS_TYPES = [
    "Manufacturing / B2B Supplier",
    "Clinic / Healthcare",
    "Real Estate / Brokerage",
    "Coaching / Education",
    "E-commerce / D2C",
    "Agency / Services / CA Firm",
] as const;

type AutomationModule = {
    id: string;
    label: string;
    hint: string;
    setupMin: number;
    setupMax: number;
    monthlyMin: number;
    monthlyMax: number;
    defaultChecked?: boolean;
};

const MODULES: AutomationModule[] = [
    {
        id: "lead-capture",
        label: "Lead capture & instant alerts",
        hint: "Website / IndiaMART / ad form → Google Sheets & email/WhatsApp alert",
        setupMin: 6000,
        setupMax: 11000,
        monthlyMin: 400,
        monthlyMax: 900,
        defaultChecked: true,
    },
    {
        id: "whatsapp",
        label: "WhatsApp follow-ups & replies",
        hint: "Official API replies, booking prompts & scheduled reminders",
        setupMin: 11000,
        setupMax: 19000,
        monthlyMin: 1200,
        monthlyMax: 2800,
        defaultChecked: true,
    },
    {
        id: "crm",
        label: "CRM integration & lead routing",
        hint: "Zoho, HubSpot, Pipedrive or custom sheet pipeline + auto-assignment",
        setupMin: 8000,
        setupMax: 14000,
        monthlyMin: 400,
        monthlyMax: 900,
        defaultChecked: true,
    },
    {
        id: "web-chatbot",
        label: "AI website chatbot (FAQ / docs)",
        hint: "Trained on your services, pricing PDFs & human handoff rules",
        setupMin: 15000,
        setupMax: 30000,
        monthlyMin: 1000,
        monthlyMax: 2500,
    },
    {
        id: "invoice-po",
        label: "Invoice / PO / PDF extraction",
        hint: "Extract line items from PDFs/emails into Excel, Sheets, or Tally export",
        setupMin: 20000,
        setupMax: 45000,
        monthlyMin: 1500,
        monthlyMax: 3500,
    },
    {
        id: "quotation",
        label: "Automated quotation generator",
        hint: "Turn incoming RFQs/enquiries into formatted PDF quotes",
        setupMin: 18000,
        setupMax: 38000,
        monthlyMin: 800,
        monthlyMax: 1800,
    },
    {
        id: "custom-agent",
        label: "Custom multi-department AI agent",
        hint: "Internal ops, approvals, custom APIs & dashboard",
        setupMin: 60000,
        setupMax: 140000,
        monthlyMin: 4000,
        monthlyMax: 10000,
    },
];

function roundTo500(val: number) {
    return Math.round(val / 500) * 500;
}

function roundTo100(val: number) {
    return Math.round(val / 100) * 100;
}

/**
 * Interactive one-time setup + monthly recurring budget estimator for Indian AI automation projects.
 */
export function AiAutomationCostEstimator() {
    const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
    const [monthlyEnquiries, setMonthlyEnquiries] = useState<number>(500);
    const [selectedIds, setSelectedIds] = useState<string[]>(
        MODULES.filter((m) => m.defaultChecked).map((m) => m.id)
    );

    const toggleModule = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const selectedModules = MODULES.filter((m) => selectedIds.includes(m.id));
    const hasSelection = selectedModules.length > 0;

    // Gentle volume scaling for higher throughput, retries, and message/token consumption
    const setupMultiplier = monthlyEnquiries > 3000 ? 1.25 : monthlyEnquiries > 1500 ? 1.12 : 1;
    const variableMonthlyMin = hasSelection ? Math.round((monthlyEnquiries / 500) * 400) : 0;
    const variableMonthlyMax = hasSelection ? Math.round((monthlyEnquiries / 500) * 1100) : 0;

    const setupMin = hasSelection
        ? roundTo500(selectedModules.reduce((acc, m) => acc + m.setupMin, 0) * setupMultiplier)
        : 0;
    const setupMax = hasSelection
        ? roundTo500(selectedModules.reduce((acc, m) => acc + m.setupMax, 0) * setupMultiplier)
        : 0;
    const monthlyMin = hasSelection
        ? roundTo100(selectedModules.reduce((acc, m) => acc + m.monthlyMin, 0) + variableMonthlyMin)
        : 0;
    const monthlyMax = hasSelection
        ? roundTo100(selectedModules.reduce((acc, m) => acc + m.monthlyMax, 0) + variableMonthlyMax)
        : 0;

    const moduleNames = selectedModules.map((m) => m.label).join(", ");
    const whatsappText = hasSelection
        ? `Hi Nashit, I used your AI Automation Cost Estimator.\nBusiness: ${businessType}\nMonthly Enquiries/Docs: ${monthlyEnquiries}\nSelected: ${moduleNames}\nEst. Setup: ₹${setupMin.toLocaleString("en-IN")}–₹${setupMax.toLocaleString("en-IN")}\nEst. Monthly: ₹${monthlyMin.toLocaleString("en-IN")}–₹${monthlyMax.toLocaleString("en-IN")}\nCan you share a detailed quote?`
        : "Hi Nashit, I'd like a detailed quotation for AI automation for my business.";
    const whatsappHref = `https://wa.me/919137857420?text=${encodeURIComponent(whatsappText)}`;

    const handleEnquiryInput = (raw: string) => {
        const parsed = Number(raw);
        if (Number.isNaN(parsed)) return;
        setMonthlyEnquiries(Math.min(10000, Math.max(50, parsed)));
    };

    return (
        <section
            id="cost-estimator"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-white overflow-hidden shadow-[0_6px_28px_rgba(0,0,0,0.06)]"
        >
            {/* Header Bar */}
            <div className="bg-black text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-[#ff6b00]">
                <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
                        <Calculator size={14} />
                        <span>AI Automation Cost Estimator // 2027 India</span>
                    </div>
                    <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
                        Estimate Your Setup &amp; Monthly Budget
                    </h2>
                </div>
                <span className="font-mono text-[11px] text-white/60">
                    Instant range · No email required
                </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
                {/* Business Type + Monthly Enquiries */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <label
                            htmlFor="ai-est-business-type"
                            className="block font-mono text-xs font-bold uppercase tracking-wider text-black/70"
                        >
                            Business Type
                        </label>
                        <select
                            id="ai-est-business-type"
                            value={businessType}
                            onChange={(e) => setBusinessType(e.target.value)}
                            className="w-full rounded-lg border border-black/20 bg-neutral-50 px-3.5 py-2.5 text-sm font-semibold text-black focus:border-[#ff6b00] focus:outline-none"
                        >
                            {BUSINESS_TYPES.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <label
                                htmlFor="ai-est-enquiries"
                                className="font-mono text-xs font-bold uppercase tracking-wider text-black/70"
                            >
                                Monthly Enquiries / Docs
                            </label>
                            <input
                                id="ai-est-enquiries"
                                type="number"
                                min={50}
                                max={10000}
                                step={50}
                                value={monthlyEnquiries}
                                onChange={(e) => handleEnquiryInput(e.target.value)}
                                className="w-24 rounded-md border border-black/20 bg-neutral-50 px-2.5 py-1 text-right font-mono text-sm font-bold text-[#ff6b00] focus:border-[#ff6b00] focus:outline-none"
                            />
                        </div>
                        <input
                            type="range"
                            aria-label="Monthly enquiries or documents slider"
                            min={50}
                            max={5000}
                            step={50}
                            value={Math.min(5000, monthlyEnquiries)}
                            onChange={(e) => setMonthlyEnquiries(Number(e.target.value))}
                            className="w-full accent-[#ff6b00]"
                        />
                        <div className="flex justify-between font-mono text-[10px] text-black/45">
                            <span>50 / mo</span>
                            <span>2,500 / mo</span>
                            <span>5,000+ / mo</span>
                        </div>
                    </div>
                </div>

                {/* Module Checkboxes */}
                <div className="space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-black/70">
                        Required Automation Modules
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {MODULES.map((mod) => {
                            const checked = selectedIds.includes(mod.id);
                            return (
                                <button
                                    key={mod.id}
                                    type="button"
                                    role="checkbox"
                                    aria-checked={checked}
                                    onClick={() => toggleModule(mod.id)}
                                    className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                                        checked
                                            ? "border-[#ff6b00] bg-[#ff6b00]/5"
                                            : "border-black/15 bg-neutral-50/50 hover:border-black/35"
                                    }`}
                                >
                                    <span
                                        className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                            checked
                                                ? "bg-[#ff6b00] border-[#ff6b00] text-white"
                                                : "bg-white border-black/25 text-transparent"
                                        }`}
                                    >
                                        <Check size={13} strokeWidth={3} />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-bold text-black leading-snug">
                                            {mod.label}
                                        </span>
                                        <span className="block text-xs text-black/60 leading-snug mt-0.5">
                                            {mod.hint}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Result Box */}
                <div className="rounded-xl border border-black/15 bg-neutral-50 p-5 sm:p-6 space-y-5">
                    {hasSelection ? (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="rounded-lg bg-white border border-black/10 p-4">
                                    <div className="font-mono text-[10px] uppercase tracking-wider text-black/55">
                                        Estimated One-Time Setup
                                    </div>
                                    <div className="text-2xl sm:text-3xl font-black text-black tracking-tight mt-1">
                                        ₹{setupMin.toLocaleString("en-IN")} – ₹{setupMax.toLocaleString("en-IN")}
                                    </div>
                                    <div className="text-xs text-black/55 mt-1">
                                        {selectedModules.length} module{selectedModules.length > 1 ? "s" : ""} · {businessType}
                                    </div>
                                </div>

                                <div className="rounded-lg bg-white border border-black/10 p-4">
                                    <div className="font-mono text-[10px] uppercase tracking-wider text-black/55">
                                        Estimated Monthly Running Cost
                                    </div>
                                    <div className="text-2xl sm:text-3xl font-black text-[#ff6b00] tracking-tight mt-1">
                                        ₹{monthlyMin.toLocaleString("en-IN")} – ₹{monthlyMax.toLocaleString("en-IN")}
                                        <span className="text-sm font-bold text-black/50"> / mo</span>
                                    </div>
                                    <div className="text-xs text-black/55 mt-1">
                                        VPS/n8n hosting, API tokens &amp; approx. usage for {monthlyEnquiries.toLocaleString("en-IN")}/mo
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Link
                                    href="/contact?focus=AI%20Automation"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors"
                                >
                                    <span>Request Detailed Quotation</span>
                                    <ArrowUpRight size={15} />
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-black/20 bg-white hover:border-black text-black text-sm font-bold transition-colors"
                                >
                                    <MessageCircle size={15} className="text-emerald-600" />
                                    <span>Send Estimate on WhatsApp</span>
                                </a>
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-4 text-sm font-semibold text-black/65">
                            Select at least one automation module above to calculate your estimated setup and monthly budget.
                        </div>
                    )}

                    <p className="text-[11px] text-black/55 leading-relaxed border-t border-black/10 pt-3">
                        Indicative 2027 India planning ranges (excluding GST). Direct third-party charges (Meta WhatsApp templates, OpenAI/Claude API tokens, Zoho/HubSpot plans, Indian VPS) stay billed directly in your own company accounts with zero markup.
                    </p>
                </div>
            </div>
        </section>
    );
}
