"use client";

import { useState } from "react";
import { Check, Copy, FileSpreadsheet, FileText, MessageCircle, Play, RotateCcw } from "lucide-react";

type SamplePreset = {
    id: string;
    label: string;
    buyerName: string;
    company: string;
    city: string;
    phone: string;
    product: string;
    qty: number;
    unit: string;
    unitPrice: number;
    gstRate: number;
    leadTimeDays: number;
};

const PRESETS: SamplePreset[] = [
    {
        id: "valves",
        label: "Industrial Valves (Pune)",
        buyerName: "Rohan Deshmukh",
        company: "Sample Precision Works Pvt. Ltd.",
        city: "Pune, Maharashtra",
        phone: "+91 98XXX XX410",
        product: "SS 304 Flanged Ball Valve (2 Inch)",
        qty: 120,
        unit: "pcs",
        unitPrice: 1450,
        gstRate: 18,
        leadTimeDays: 7,
    },
    {
        id: "corrugated",
        label: "Packaging Boxes (Ahmedabad)",
        buyerName: "Meera Patel",
        company: "Demo Fresh Foods LLP",
        city: "Ahmedabad, Gujarat",
        phone: "+91 97XXX XX821",
        product: "5-Ply Printed Corrugated Export Box",
        qty: 2500,
        unit: "boxes",
        unitPrice: 38,
        gstRate: 18,
        leadTimeDays: 10,
    },
    {
        id: "fasteners",
        label: "CNC Fasteners (Mumbai)",
        buyerName: "Vikram Nair",
        company: "Illustrative Marine Engineering",
        city: "Navi Mumbai, Maharashtra",
        phone: "+91 99XXX XX109",
        product: "M12 High-Tensile Hex Bolt Set",
        qty: 5000,
        unit: "sets",
        unitPrice: 19,
        gstRate: 18,
        leadTimeDays: 5,
    },
];

const PIPELINE_STEPS = [
    { id: 1, title: "Lead Push Received", detail: "IndiaMART webhook JSON captured" },
    { id: 2, title: "Validated & Assigned", detail: "Phone formatted, duplicate check passed" },
    { id: 3, title: "Logged to Sheets / CRM", detail: "Row appended with sales owner tag" },
    { id: 4, title: "GST Quotation Drafted", detail: "Tax, subtotal & dispatch note calculated" },
    { id: 5, title: "Follow-Up Ready", detail: "Email / opted-in WhatsApp message drafted" },
];

/**
 * Interactive illustrative demo showing how an IndiaMART enquiry becomes a CRM row,
 * a sample GST quotation, and a follow-up message draft.
 */
export function IndiamartQuotationDemo() {
    const [selectedPresetId, setSelectedPresetId] = useState<string>(PRESETS[0].id);
    const [product, setProduct] = useState<string>(PRESETS[0].product);
    const [qty, setQty] = useState<number>(PRESETS[0].qty);
    const [unitPrice, setUnitPrice] = useState<number>(PRESETS[0].unitPrice);
    const [gstRate, setGstRate] = useState<number>(PRESETS[0].gstRate);
    const [leadTimeDays, setLeadTimeDays] = useState<number>(PRESETS[0].leadTimeDays);
    const [activeStep, setActiveStep] = useState<number>(5);
    const [copied, setCopied] = useState<boolean>(false);

    const preset = PRESETS.find((p) => p.id === selectedPresetId) ?? PRESETS[0];

    const applyPreset = (item: SamplePreset) => {
        setSelectedPresetId(item.id);
        setProduct(item.product);
        setQty(item.qty);
        setUnitPrice(item.unitPrice);
        setGstRate(item.gstRate);
        setLeadTimeDays(item.leadTimeDays);
        setActiveStep(5);
        setCopied(false);
    };

    const safeQty = Math.max(1, qty || 1);
    const safePrice = Math.max(1, unitPrice || 1);
    const subtotal = safeQty * safePrice;
    const gstAmount = Math.round(subtotal * (gstRate / 100));
    const grandTotal = subtotal + gstAmount;
    const quoteNumber = `QTN-DEMO-${preset.id.toUpperCase()}-2027`;

    const whatsappDraft = `Hello ${preset.buyerName}, thank you for your IndiaMART enquiry for ${safeQty.toLocaleString("en-IN")} ${preset.unit} of ${product}.\n\nIllustrative Estimate (${quoteNumber}):\n• Subtotal: ₹${subtotal.toLocaleString("en-IN")}\n• GST (${gstRate}%): ₹${gstAmount.toLocaleString("en-IN")}\n• Total: ₹${grandTotal.toLocaleString("en-IN")}\n• Dispatch Timeline: ~${leadTimeDays} working days (ex-works)\n\nReply if you'd like the formal PDF quotation or a quick callback.`;

    const runStepAnimation = () => {
        setActiveStep(1);
        [2, 3, 4, 5].forEach((step, idx) => {
            window.setTimeout(() => setActiveStep(step), (idx + 1) * 320);
        });
    };

    const copyDraft = async () => {
        try {
            await navigator.clipboard.writeText(whatsappDraft);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable in restricted browser context
        }
    };

    return (
        <section
            id="live-demo"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-white overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
        >
            {/* Header */}
            <div className="bg-black text-white px-6 sm:px-8 py-5 border-b-2 border-[#ff6b00] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
                        INTERACTIVE WORKFLOW DEMO // ILLUSTRATIVE SAMPLE DATA
                    </div>
                    <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight mt-0.5">
                        Test an IndiaMART Enquiry → Quotation Flow
                    </h2>
                </div>
                <button
                    type="button"
                    onClick={runStepAnimation}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                    <Play size={13} fill="currentColor" />
                    <span>Simulate Lead Run</span>
                </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
                {/* Preset Selector */}
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase text-black/55 mr-1">Sample Enquiry:</span>
                    {PRESETS.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => applyPreset(item)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                                selectedPresetId === item.id
                                    ? "border-[#ff6b00] bg-[#ff6b00]/10 text-black"
                                    : "border-black/15 bg-neutral-50 text-black/70 hover:border-black/35"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Editable Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-neutral-50/80 border border-black/10 rounded-xl p-4">
                    <div className="sm:col-span-2 lg:col-span-2 space-y-1">
                        <label htmlFor="im-product" className="block font-mono text-[10px] uppercase text-black/60 font-bold">
                            Product / Item Name
                        </label>
                        <input
                            id="im-product"
                            type="text"
                            value={product}
                            onChange={(e) => setProduct(e.target.value)}
                            className="w-full rounded-md border border-black/20 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-black focus:border-[#ff6b00] focus:outline-none"
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="im-qty" className="block font-mono text-[10px] uppercase text-black/60 font-bold">
                            Quantity ({preset.unit})
                        </label>
                        <input
                            id="im-qty"
                            type="number"
                            min={1}
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                            className="w-full rounded-md border border-black/20 bg-white px-3 py-2 font-mono text-xs sm:text-sm font-bold text-black focus:border-[#ff6b00] focus:outline-none"
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="im-price" className="block font-mono text-[10px] uppercase text-black/60 font-bold">
                            Unit Rate (₹)
                        </label>
                        <input
                            id="im-price"
                            type="number"
                            min={1}
                            value={unitPrice}
                            onChange={(e) => setUnitPrice(Number(e.target.value))}
                            className="w-full rounded-md border border-black/20 bg-white px-3 py-2 font-mono text-xs sm:text-sm font-bold text-black focus:border-[#ff6b00] focus:outline-none"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                            <label htmlFor="im-gst" className="block font-mono text-[10px] uppercase text-black/60 font-bold">
                                GST %
                            </label>
                            <select
                                id="im-gst"
                                value={gstRate}
                                onChange={(e) => setGstRate(Number(e.target.value))}
                                className="w-full rounded-md border border-black/20 bg-white px-2 py-2 font-mono text-xs font-bold text-black focus:border-[#ff6b00] focus:outline-none"
                            >
                                {[5, 12, 18, 28].map((rate) => (
                                    <option key={rate} value={rate}>
                                        {rate}%
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="im-days" className="block font-mono text-[10px] uppercase text-black/60 font-bold">
                                Days
                            </label>
                            <input
                                id="im-days"
                                type="number"
                                min={1}
                                max={90}
                                value={leadTimeDays}
                                onChange={(e) => setLeadTimeDays(Number(e.target.value))}
                                className="w-full rounded-md border border-black/20 bg-white px-2 py-2 font-mono text-xs font-bold text-black focus:border-[#ff6b00] focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Live 5-Step Progress Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                    {PIPELINE_STEPS.map((step) => {
                        const completed = activeStep >= step.id;
                        return (
                            <div
                                key={step.id}
                                className={`rounded-xl border p-3 transition-all ${
                                    completed
                                        ? "border-emerald-500/50 bg-emerald-50/70"
                                        : "border-black/10 bg-neutral-50/40 opacity-55"
                                }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-mono text-[10px] font-bold text-black/60">
                                        0{step.id}
                                    </span>
                                    <span
                                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                                            completed ? "bg-emerald-600 text-white" : "bg-black/10 text-transparent"
                                        }`}
                                    >
                                        <Check size={10} strokeWidth={3} />
                                    </span>
                                </div>
                                <div className="text-xs font-bold text-black leading-snug">{step.title}</div>
                                <div className="text-[11px] text-black/60 leading-snug mt-0.5">{step.detail}</div>
                            </div>
                        );
                    })}
                </div>

                {/* 3 Outputs: Sheets Row + Sample Quotation + WhatsApp Draft */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* Sample Quotation Preview */}
                    <div className="rounded-xl border border-black/20 bg-white overflow-hidden">
                        <div className="px-4 py-3 bg-neutral-900 text-white flex items-center justify-between text-xs font-mono">
                            <span className="inline-flex items-center gap-1.5 font-bold">
                                <FileText size={13} className="text-[#ff6b00]" />
                                <span>{quoteNumber}</span>
                            </span>
                            <span className="text-white/60">SAMPLE PDF PREVIEW</span>
                        </div>
                        <div className="p-4 sm:p-5 space-y-4 text-xs sm:text-sm">
                            <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-black/10">
                                <div>
                                    <div className="font-mono text-[10px] uppercase text-black/50">Buyer (Demo)</div>
                                    <div className="font-bold text-black">{preset.buyerName}</div>
                                    <div className="text-xs text-black/65">{preset.company} · {preset.city}</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-mono text-[10px] uppercase text-black/50">Source</div>
                                    <div className="font-semibold text-[#ff6b00]">IndiaMART Push API</div>
                                    <div className="text-xs text-black/60">Valid: 7 days</div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex justify-between gap-3">
                                    <span className="font-semibold text-black">{product}</span>
                                    <span className="font-mono font-bold whitespace-nowrap">
                                        ₹{subtotal.toLocaleString("en-IN")}
                                    </span>
                                </div>
                                <div className="text-xs text-black/60">
                                    {safeQty.toLocaleString("en-IN")} {preset.unit} × ₹{safePrice.toLocaleString("en-IN")} / {preset.unit}
                                </div>
                            </div>

                            <div className="border-t border-black/10 pt-3 space-y-1 text-xs sm:text-sm">
                                <div className="flex justify-between text-black/70">
                                    <span>Subtotal (Ex-works)</span>
                                    <span className="font-mono">₹{subtotal.toLocaleString("en-IN")}</span>
                                </div>
                                <div className="flex justify-between text-black/70">
                                    <span>GST ({gstRate}%)</span>
                                    <span className="font-mono">₹{gstAmount.toLocaleString("en-IN")}</span>
                                </div>
                                <div className="flex justify-between text-base font-extrabold text-black pt-1.5 border-t border-black/10">
                                    <span>Total Quote Value</span>
                                    <span className="font-mono text-[#ff6b00]">
                                        ₹{grandTotal.toLocaleString("en-IN")}
                                    </span>
                                </div>
                            </div>

                            <div className="text-[11px] text-black/55 bg-neutral-50 border border-black/10 rounded-lg px-3 py-2">
                                Estimated Dispatch: ~{leadTimeDays} working days after PO &amp; payment terms confirmation.
                            </div>
                        </div>
                    </div>

                    {/* Right Stack: Google Sheets Row + WhatsApp Draft */}
                    <div className="space-y-4">
                        <div className="rounded-xl border border-black/15 bg-neutral-50/70 p-4 space-y-2.5">
                            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase text-black/70">
                                <FileSpreadsheet size={14} className="text-emerald-700" />
                                <span>Google Sheets / CRM Log Row</span>
                            </div>
                            <div className="overflow-x-auto rounded-lg border border-black/10 bg-white">
                                <table className="w-full text-left text-[11px] font-mono">
                                    <thead>
                                        <tr className="bg-neutral-100 text-black/60">
                                            <th className="p-2">Buyer</th>
                                            <th className="p-2">City</th>
                                            <th className="p-2">Quote ₹</th>
                                            <th className="p-2">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="p-2 font-semibold text-black whitespace-nowrap">{preset.buyerName}</td>
                                            <td className="p-2 text-black/70 whitespace-nowrap">{preset.city.split(",")[0]}</td>
                                            <td className="p-2 text-[#ff6b00] font-bold whitespace-nowrap">₹{grandTotal.toLocaleString("en-IN")}</td>
                                            <td className="p-2 text-emerald-700 font-bold whitespace-nowrap">DRAFT READY</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="rounded-xl border border-black/15 bg-neutral-50/70 p-4 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase text-black/70">
                                    <MessageCircle size={14} className="text-emerald-600" />
                                    <span>Follow-Up Message Draft</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => applyPreset(preset)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-black/15 bg-white text-[11px] font-semibold text-black/70 hover:text-black cursor-pointer"
                                        aria-label="Reset sample values"
                                    >
                                        <RotateCcw size={11} />
                                        <span>Reset</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={copyDraft}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-black text-white text-[11px] font-semibold hover:bg-[#ff6b00] transition-colors cursor-pointer"
                                    >
                                        {copied ? <Check size={11} /> : <Copy size={11} />}
                                        <span>{copied ? "Copied" : "Copy Draft"}</span>
                                    </button>
                                </div>
                            </div>
                            <pre className="whitespace-pre-wrap font-sans text-xs text-black/80 bg-white border border-black/10 rounded-lg p-3 leading-relaxed">
                                {whatsappDraft}
                            </pre>
                        </div>
                    </div>
                </div>

                <p className="text-[11px] text-black/55 border-t border-black/10 pt-3">
                    Note: Interactive simulation uses sample data inside your browser only — no enquiries are sent and no personal data is stored. In production, quotes are pulled from your own price sheet with optional human approval before sending.
                </p>
            </div>
        </section>
    );
}
