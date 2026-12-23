"use client";

import { useState } from "react";
import { Calculator, ChevronDown, ExternalLink } from "lucide-react";

const PRESETS = {
    store: {
        label: "Small online store",
        marketing: 2000,
        utility: 1500,
        authentication: 500,
        service: 4000,
        numbers: 1,
    },
    clinic: {
        label: "Clinic",
        marketing: 300,
        utility: 2500,
        authentication: 0,
        service: 1500,
        numbers: 1,
    },
    large: {
        label: "High volume",
        marketing: 20000,
        utility: 10000,
        authentication: 5000,
        service: 10000,
        numbers: 1,
    },
    clear: {
        label: "Clear",
        marketing: 0,
        utility: 0,
        authentication: 0,
        service: 0,
        numbers: 1,
    },
} as const;

const GST_RATE = 0.18;

const inrMoney = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});
const inrWhole = new Intl.NumberFormat("en-IN");

function formatRupee(n: number): string {
    return `₹${inrMoney.format(n)}`;
}

/**
 * Interactive WhatsApp Business API monthly & annual cost calculator for India (+91)
 * including Meta INR rate card, free service allowance, provider markup/fee, and 18% GST.
 */
export function WhatsappApiPricingCalculator() {
    const [activePreset, setActivePreset] = useState<keyof typeof PRESETS | null>("store");
    const [marketing, setMarketing] = useState(2000);
    const [utility, setUtility] = useState(1500);
    const [authentication, setAuthentication] = useState(500);
    const [service, setService] = useState(4000);
    const [numbers, setNumbers] = useState(1);

    const [markup, setMarkup] = useState(0);
    const [platformFee, setPlatformFee] = useState(0);
    const [includeGst, setIncludeGst] = useState(true);

    const [rateMarketing, setRateMarketing] = useState(0.8631);
    const [rateUtility, setRateUtility] = useState(0.115);
    const [rateAuthentication, setRateAuthentication] = useState(0.115);
    const [rateService, setRateService] = useState(0.115);
    const [freeServicePerNumber, setFreeServicePerNumber] = useState(1000);
    const [showRates, setShowRates] = useState(false);

    const applyPreset = (key: keyof typeof PRESETS) => {
        const p = PRESETS[key];
        setActivePreset(key);
        setMarketing(p.marketing);
        setUtility(p.utility);
        setAuthentication(p.authentication);
        setService(p.service);
        setNumbers(p.numbers);
    };

    const safeNum = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);
    const mktQty = Math.floor(safeNum(marketing));
    const utlQty = Math.floor(safeNum(utility));
    const authQty = Math.floor(safeNum(authentication));
    const svcRawQty = Math.floor(safeNum(service));
    const phoneCount = Math.max(1, Math.floor(safeNum(numbers)));

    const freeAllowance = Math.floor(safeNum(freeServicePerNumber)) * phoneCount;
    const svcBilledQty = Math.max(0, svcRawQty - freeAllowance);

    const cMarketing = mktQty * safeNum(rateMarketing);
    const cUtility = utlQty * safeNum(rateUtility);
    const cAuth = authQty * safeNum(rateAuthentication);
    const cService = svcBilledQty * safeNum(rateService);
    const metaSubtotal = cMarketing + cUtility + cAuth + cService;

    const totalBilledMsgs = mktQty + utlQty + authQty + svcBilledQty;
    const providerMarkupCost = totalBilledMsgs * safeNum(markup);
    const providerPlatformCost = safeNum(platformFee);

    const preTaxTotal = metaSubtotal + providerMarkupCost + providerPlatformCost;
    const gstAmount = includeGst ? preTaxTotal * GST_RATE : 0;
    const monthlyTotal = preTaxTotal + gstAmount;

    const inputClass =
        "w-full sm:w-[130px] px-3 py-2 rounded-lg border border-black/15 bg-white text-right font-mono text-sm text-black outline-none focus:border-[#ff6b00]";

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-neutral-50/70 p-6 sm:p-8 space-y-6"
        >
            <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Calculator size={14} />
                    <span>Interactive Calculator // WhatsApp API India Cost Estimator</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                    Estimate Your Monthly WhatsApp API Bill (Meta + Provider + 18% GST)
                </h2>
                <p className="text-xs sm:text-sm text-black/65">
                    Uses Meta&apos;s INR list rates effective 1 October 2026 (maintained into 1 January 2027) and lets you
                    add your provider&apos;s per-message markup and monthly subscription.
                </p>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-black/55 mr-1">
                    Try an example:
                </span>
                {(Object.keys(PRESETS) as Array<keyof typeof PRESETS>).map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => applyPreset(key)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                            activePreset === key
                                ? "border-[#ff6b00] bg-white text-black"
                                : "border-black/15 bg-white/70 text-black/70 hover:border-black/40"
                        }`}
                    >
                        {PRESETS[key].label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* Left Inputs */}
                <div className="space-y-4">
                    <div className="rounded-xl border border-black/15 bg-white p-5 space-y-3.5">
                        <div className="font-mono text-xs font-bold uppercase tracking-wider text-black/60">
                            01 // Messages Per Month
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-marketing" className="text-sm font-semibold text-black">
                                Marketing
                                <span className="block text-xs font-normal text-black/55">
                                    Offers, launches, cart reminders
                                </span>
                            </label>
                            <input
                                id="wa-marketing"
                                type="number"
                                min={0}
                                step={1}
                                value={marketing}
                                onChange={(e) => {
                                    setActivePreset(null);
                                    setMarketing(Number(e.target.value));
                                }}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-utility" className="text-sm font-semibold text-black">
                                Utility
                                <span className="block text-xs font-normal text-black/55">
                                    Order, payment, appointment updates
                                </span>
                            </label>
                            <input
                                id="wa-utility"
                                type="number"
                                min={0}
                                step={1}
                                value={utility}
                                onChange={(e) => {
                                    setActivePreset(null);
                                    setUtility(Number(e.target.value));
                                }}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-auth" className="text-sm font-semibold text-black">
                                Authentication
                                <span className="block text-xs font-normal text-black/55">
                                    OTPs and login codes
                                </span>
                            </label>
                            <input
                                id="wa-auth"
                                type="number"
                                min={0}
                                step={1}
                                value={authentication}
                                onChange={(e) => {
                                    setActivePreset(null);
                                    setAuthentication(Number(e.target.value));
                                }}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-service" className="text-sm font-semibold text-black">
                                Service replies
                                <span className="block text-xs font-normal text-black/55">
                                    Replies inside 24-hour window
                                </span>
                            </label>
                            <input
                                id="wa-service"
                                type="number"
                                min={0}
                                step={1}
                                value={service}
                                onChange={(e) => {
                                    setActivePreset(null);
                                    setService(Number(e.target.value));
                                }}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-numbers" className="text-sm font-semibold text-black">
                                Business phone numbers
                                <span className="block text-xs font-normal text-black/55">
                                    1,000 free service replies each
                                </span>
                            </label>
                            <input
                                id="wa-numbers"
                                type="number"
                                min={1}
                                step={1}
                                value={numbers}
                                onChange={(e) => {
                                    setActivePreset(null);
                                    setNumbers(Math.max(1, Number(e.target.value)));
                                }}
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div className="rounded-xl border border-black/15 bg-white p-5 space-y-3.5">
                        <div className="font-mono text-xs font-bold uppercase tracking-wider text-black/60">
                            02 // Your Provider&apos;s Fees &amp; Tax
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-markup" className="text-sm font-semibold text-black">
                                Markup per message (₹)
                                <span className="block text-xs font-normal text-black/55">
                                    Ask your BSP. Enter 0 for pass-through.
                                </span>
                            </label>
                            <input
                                id="wa-markup"
                                type="number"
                                min={0}
                                step={0.01}
                                value={markup}
                                onChange={(e) => setMarkup(Number(e.target.value))}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <label htmlFor="wa-platform" className="text-sm font-semibold text-black">
                                Monthly platform fee (₹)
                                <span className="block text-xs font-normal text-black/55">
                                    Subscription before GST
                                </span>
                            </label>
                            <input
                                id="wa-platform"
                                type="number"
                                min={0}
                                step={1}
                                value={platformFee}
                                onChange={(e) => setPlatformFee(Number(e.target.value))}
                                className={inputClass}
                            />
                        </div>

                        <label className="flex items-center gap-2.5 text-sm font-medium text-black/85 cursor-pointer pt-1">
                            <input
                                type="checkbox"
                                checked={includeGst}
                                onChange={(e) => setIncludeGst(e.target.checked)}
                                className="h-4 w-4 accent-[#ff6b00]"
                            />
                            <span>Add 18% GST</span>
                        </label>
                    </div>

                    {/* Editable Meta Rates Drawer */}
                    <div className="rounded-xl border border-black/15 bg-white">
                        <button
                            type="button"
                            onClick={() => setShowRates((prev) => !prev)}
                            className="w-full px-5 py-3.5 flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-black/75 hover:text-[#ff6b00] cursor-pointer"
                        >
                            <span>Edit Meta&apos;s INR Rate Card</span>
                            <ChevronDown
                                size={15}
                                className={`transition-transform ${showRates ? "rotate-180" : ""}`}
                            />
                        </button>

                        {showRates && (
                            <div className="px-5 pb-5 pt-2 border-t border-black/10 space-y-3 text-xs sm:text-sm">
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="rate-mkt" className="text-black/80">
                                        Marketing (₹ / msg)
                                    </label>
                                    <input
                                        id="rate-mkt"
                                        type="number"
                                        min={0}
                                        step={0.0001}
                                        value={rateMarketing}
                                        onChange={(e) => setRateMarketing(Number(e.target.value))}
                                        className={inputClass}
                                    />
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="rate-utl" className="text-black/80">
                                        Utility (₹ / msg)
                                    </label>
                                    <input
                                        id="rate-utl"
                                        type="number"
                                        min={0}
                                        step={0.0001}
                                        value={rateUtility}
                                        onChange={(e) => setRateUtility(Number(e.target.value))}
                                        className={inputClass}
                                    />
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="rate-auth" className="text-black/80">
                                        Authentication (₹ / msg)
                                    </label>
                                    <input
                                        id="rate-auth"
                                        type="number"
                                        min={0}
                                        step={0.0001}
                                        value={rateAuthentication}
                                        onChange={(e) => setRateAuthentication(Number(e.target.value))}
                                        className={inputClass}
                                    />
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="rate-svc" className="text-black/80">
                                        Service after allowance (₹)
                                    </label>
                                    <input
                                        id="rate-svc"
                                        type="number"
                                        min={0}
                                        step={0.0001}
                                        value={rateService}
                                        onChange={(e) => setRateService(Number(e.target.value))}
                                        className={inputClass}
                                    />
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="rate-free" className="text-black/80">
                                        Free service / number
                                    </label>
                                    <input
                                        id="rate-free"
                                        type="number"
                                        min={0}
                                        step={1}
                                        value={freeServicePerNumber}
                                        onChange={(e) => setFreeServicePerNumber(Number(e.target.value))}
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Live Breakdown */}
                <div className="space-y-4">
                    <div className="rounded-xl border border-black/15 bg-white overflow-hidden" aria-live="polite">
                        <table className="w-full text-xs sm:text-sm border-collapse">
                            <thead>
                                <tr className="bg-neutral-100 border-b border-black/10 font-mono text-[11px] uppercase text-black/60">
                                    <th className="p-3.5 text-left">Item</th>
                                    <th className="p-3.5 text-right">Billed</th>
                                    <th className="p-3.5 text-right">Cost (₹)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/10">
                                <tr>
                                    <td className="p-3.5 font-medium text-black">Marketing</td>
                                    <td className="p-3.5 text-right font-mono">{inrWhole.format(mktQty)}</td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(cMarketing)}</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 font-medium text-black">Utility</td>
                                    <td className="p-3.5 text-right font-mono">{inrWhole.format(utlQty)}</td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(cUtility)}</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 font-medium text-black">Authentication</td>
                                    <td className="p-3.5 text-right font-mono">{inrWhole.format(authQty)}</td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(cAuth)}</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 font-medium text-black">Service (above free allowance)</td>
                                    <td className="p-3.5 text-right font-mono">{inrWhole.format(svcBilledQty)}</td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(cService)}</td>
                                </tr>
                                <tr className="bg-neutral-50 font-semibold">
                                    <td className="p-3.5 text-black" colSpan={2}>
                                        Meta charges subtotal
                                    </td>
                                    <td className="p-3.5 text-right font-mono text-black">
                                        {inrMoney.format(metaSubtotal)}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 text-black/80">Provider markup</td>
                                    <td className="p-3.5 text-right font-mono text-black/60">
                                        {inrWhole.format(totalBilledMsgs)}
                                    </td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(providerMarkupCost)}</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 text-black/80" colSpan={2}>
                                        Provider monthly fee
                                    </td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(providerPlatformCost)}</td>
                                </tr>
                                <tr>
                                    <td className="p-3.5 text-black/80" colSpan={2}>
                                        GST (18%)
                                    </td>
                                    <td className="p-3.5 text-right font-mono">{inrMoney.format(gstAmount)}</td>
                                </tr>
                            </tbody>
                        </table>

                        <div className="bg-[#0A0A0A] text-white p-5 space-y-2 border-t-2 border-[#ff6b00]">
                            <div className="font-mono text-[11px] uppercase tracking-wider text-white/65">
                                Estimated Monthly Cost
                            </div>
                            <div className="text-3xl font-extrabold tracking-tight text-[#ff6b00]">
                                {formatRupee(monthlyTotal)}
                            </div>
                            <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono text-white/80">
                                <span>Per year: {formatRupee(monthlyTotal * 12)}</span>
                                <span>
                                    Per billed message:{" "}
                                    {totalBilledMsgs > 0 ? formatRupee(monthlyTotal / totalBilledMsgs) : "₹0.00"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <p className="text-xs text-black/60 leading-relaxed">
                        Free entry point windows (such as Click-to-WhatsApp ads) are excluded here, so lower your
                        billable counts if you use them. Always confirm live rates on{" "}
                        <a
                            href="https://developers.facebook.com/docs/whatsapp/pricing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline hover:text-[#ff6b00]"
                        >
                            <span>Meta&apos;s pricing documentation</span>
                            <ExternalLink size={11} />
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
}
