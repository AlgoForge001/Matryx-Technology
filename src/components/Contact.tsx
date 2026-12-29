"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Loader2, Phone, User, CheckCircle2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const projectFocusOptions = [
    "Website Building",
    "SaaS Product / MVP",
    "AI Automation",
    "Mobile App (Android / Flutter / RN)",
    "SEO & GEO Optimization",
    "Social Media Management",
    "Custom Project Idea",
];

const countryOptions = [
    "India",
    "United States",
    "United Kingdom",
    "UAE / Middle East",
    "Europe",
    "Other Worldwide",
];

const budgetOptions = [
    "Under ₹25,000 / Under $300",
    "₹25,000 – ₹75,000 / $300 – $900",
    "₹75,000 – ₹2,00,000 / $900 – $2,500",
    "₹2,00,000+ / $2,500+",
    "Need scope estimate first",
];

export default function Contact({
    headingAs = "h2",
    hideHeader = false,
}: {
    headingAs?: "h1" | "h2";
    hideHeader?: boolean;
}) {
    const searchParams = useSearchParams();
    const focusFromUrl = searchParams.get("focus");
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        country: "",
        budget: "",
        message: "",
    });
    const [manualFocus, setManualFocus] = useState<string | null>(null);
    const [consentAgreed, setConsentAgreed] = useState(false);
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
    const hasTrackedStart = useRef(false);

    const selectedFocus =
        manualFocus !== null
            ? manualFocus
            : focusFromUrl && projectFocusOptions.includes(focusFromUrl)
            ? focusFromUrl
            : "";

    useEffect(() => {
        const handleSelectFocus = (e: Event) => {
            const customEvent = e as CustomEvent<string>;
            if (customEvent.detail) {
                setManualFocus(customEvent.detail);
            }
        };

        window.addEventListener("matryx:select-contact-focus", handleSelectFocus);
        return () => window.removeEventListener("matryx:select-contact-focus", handleSelectFocus);
    }, []);

    const markFormStarted = () => {
        if (hasTrackedStart.current) return;
        hasTrackedStart.current = true;
        trackEvent("form_start", {
            form_id: "project_intake_form",
            service_focus: selectedFocus || "General",
        });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        markFormStarted();
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!consentAgreed) return;
        setStatus("sending");

        const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
        const consentGivenAt = new Date().toISOString();
        const projectType = selectedFocus || "General";

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    time: timestamp,
                    projectType,
                    name: form.name,
                    email: form.email,
                    phone: form.phone || "N/A",
                    country: form.country || undefined,
                    budget: form.budget || undefined,
                    message: form.message,
                    consentGivenAt,
                    noticeVersion: "2026-12-v1",
                    purpose: "project_inquiry_response",
                }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.status === "error") {
                throw new Error(data.message || "Submission failed");
            }

            trackEvent("generate_lead", {
                lead_source: "contact_form",
                service_focus: projectType,
                country: form.country || "unspecified",
                budget_range: form.budget || "unspecified",
            });

            setStatus("sent");
            setForm({ name: "", email: "", phone: "", country: "", budget: "", message: "" });
            setManualFocus("");
            setConsentAgreed(false);
            hasTrackedStart.current = false;
            setTimeout(() => setStatus("idle"), 4000);
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4000);
        }
    };

    const inputClasses =
        "w-full px-4 py-3.5 bg-neutral-50 border border-black/15 rounded-lg text-black text-sm outline-none transition-colors duration-200 focus:border-[#ff6b00] focus:bg-white placeholder:text-black/40";

    return (
        <section id="contact" className="bg-white border-b border-black/10">
            {/* Header */}
            {!hideHeader && (
                <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div>
                            <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                                04 // START A PROJECT
                            </div>
                            {headingAs === "h1" ? (
                                <h1 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                                    Let&apos;s Build Your Project
                                </h1>
                            ) : (
                                <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                                    Let&apos;s Build Your Project
                                </h2>
                            )}
                        </div>
                        <div className="text-black/60 font-mono text-xs max-w-[280px]">
                            {"// direct builder consultation · remote worldwide"}
                        </div>
                    </div>
                </div>
            )}

            {/* Modular Form & Contact Grid */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-black/10">
                {/* Left Column: Terminal Intake Form */}
                <div className="p-6 sm:p-10 lg:p-12 bg-white">
                    <div className="font-mono text-xs text-black/50 tracking-wider mb-8">
                        init.project_intake()
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div>
                            <label className="block font-mono text-xs text-black/60 uppercase tracking-wider mb-2.5">
                                00 // WHAT ARE WE BUILDING?
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {projectFocusOptions.map((option) => {
                                    const active = selectedFocus === option;
                                    return (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                markFormStarted();
                                                setManualFocus(active ? "" : option);
                                            }}
                                            className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-colors border ${
                                                active
                                                    ? "bg-[#ff6b00] text-white border-[#ff6b00] font-semibold"
                                                    : "bg-neutral-50 text-black/75 border-black/15 hover:border-black/40"
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact-name" className="block font-mono text-xs text-black/70 uppercase tracking-wider mb-2">
                                01 // YOUR FULL NAME *
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                placeholder="e.g. Alex Sharma"
                                required
                                value={form.name}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                        </div>

                        <div>
                            <label htmlFor="contact-email" className="block font-mono text-xs text-black/70 uppercase tracking-wider mb-2">
                                02 // WORK EMAIL ADDRESS *
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                placeholder="name@company.com"
                                required
                                value={form.email}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                        </div>

                        <div>
                            <label htmlFor="contact-phone" className="block font-mono text-xs text-black/70 uppercase tracking-wider mb-2">
                                03 // CONTACT PHONE NUMBER
                            </label>
                            <input
                                id="contact-phone"
                                type="tel"
                                name="phone"
                                placeholder="+91 98765 43210"
                                value={form.phone}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="contact-country" className="block font-mono text-xs text-black/70 uppercase tracking-wider mb-2">
                                    04 // COUNTRY / REGION
                                </label>
                                <select
                                    id="contact-country"
                                    name="country"
                                    value={form.country}
                                    onChange={handleChange}
                                    className={inputClasses}
                                >
                                    <option value="">Select country / region (optional)</option>
                                    {countryOptions.map((c) => (
                                        <option key={c} value={c}>
                                            {c}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="contact-budget" className="block font-mono text-xs text-black/70 uppercase tracking-wider mb-2">
                                    05 // ESTIMATED BUDGET
                                </label>
                                <select
                                    id="contact-budget"
                                    name="budget"
                                    value={form.budget}
                                    onChange={handleChange}
                                    className={inputClasses}
                                >
                                    <option value="">Select budget range (optional)</option>
                                    {budgetOptions.map((b) => (
                                        <option key={b} value={b}>
                                            {b}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block font-mono text-xs text-black/70 uppercase tracking-wider mb-2">
                                06 // PROJECT DETAILS &amp; GOALS *
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                placeholder="Share what you want to build or grow (e.g. website, SaaS, AI automation, mobile app, SEO & GEO, or a custom idea)..."
                                required
                                value={form.message}
                                onChange={handleChange}
                                className={`${inputClasses} resize-y`}
                            />
                        </div>

                        <div className="rounded-lg border border-black/10 bg-white px-4 py-3 text-xs text-black/65 leading-relaxed">
                            <strong className="text-black">What happens next:</strong> You receive an instant email confirmation, and Nashit replies directly within 24 hours with a rough scope, timeline, and fixed-milestone quote.
                        </div>

                        <div className="rounded-lg border border-black/10 bg-neutral-50/70 p-4 space-y-2.5">
                            <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-black/80 leading-relaxed">
                                <input
                                    type="checkbox"
                                    required
                                    checked={consentAgreed}
                                    onChange={(e) => setConsentAgreed(e.target.checked)}
                                    className="mt-1 h-4 w-4 shrink-0 accent-[#ff6b00] cursor-pointer"
                                />
                                <span>
                                    I agree that <strong>Matryx Technology</strong> may use my name, email address, and optional phone number solely to reply to my project inquiry. I can withdraw consent or request deletion anytime on the{" "}
                                    <Link
                                        href="/your-data"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        Your Data
                                    </Link>{" "}
                                    page or read the{" "}
                                    <Link
                                        href="/privacy-policy"
                                        className="text-[#ff6b00] underline font-semibold"
                                    >
                                        Privacy Policy
                                    </Link>
                                    .
                                </span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={status === "sending" || !consentAgreed}
                            className={`w-full py-4 px-6 rounded-lg font-bold text-base tracking-tight transition-all duration-200 flex items-center justify-center gap-2 ${
                                status === "sent"
                                    ? "bg-green-600 text-white"
                                    : status === "error"
                                    ? "bg-red-600 text-white"
                                    : status === "sending"
                                    ? "bg-[#ff6b00]/80 text-white cursor-wait"
                                    : !consentAgreed
                                    ? "bg-black/20 text-black/50 cursor-not-allowed"
                                    : "bg-[#ff6b00] hover:bg-[#e85e00] active:bg-[#d65500] text-white shadow-[0_4px_20px_rgba(255,107,0,0.25)]"
                            }`}
                        >
                            {status === "sending" ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    <span>Transmitting Intake Data...</span>
                                </>
                            ) : status === "sent" ? (
                                <>
                                    <CheckCircle2 size={18} />
                                    <span>✓ Intake Received! We will reach out shortly.</span>
                                </>
                            ) : status === "error" ? (
                                <>
                                    <AlertCircle size={18} />
                                    <span>✕ Error transmitting. Please email us directly.</span>
                                </>
                            ) : (
                                <>
                                    <span>Submit Project Inquiry</span>
                                    <ArrowUpRight size={18} strokeWidth={2.6} />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Right Column: Direct Comms & Office Info */}
                <div className="flex flex-col justify-between bg-neutral-50/50 p-6 sm:p-10 lg:p-12 divide-y divide-black/10">
                    <div>
                        <div className="font-mono text-xs text-black/50 tracking-wider mb-6">
                            sys.contact_channels()
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 tracking-tight">
                            Direct Communication
                        </h3>
                        <p className="text-sm text-black/70 leading-relaxed mb-8 font-normal">
                            Have a SaaS product idea, website rebuild, or manual workflow you want automated? Reach out directly to discuss scope and timelines.
                        </p>

                        <div className="space-y-4">
                            <div className="p-4 rounded-lg bg-white border border-black/10 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center shrink-0">
                                    <User size={18} />
                                </div>
                                <div>
                                    <span className="font-mono text-[11px] text-black/50 block">FOUNDER &amp; LEAD ENGINEER</span>
                                    <span className="text-sm font-bold text-black">Nashit Ansari</span>
                                </div>
                            </div>

                            <div className="p-4 rounded-lg bg-white border border-black/10 flex items-start gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center shrink-0 mt-0.5">
                                    <Mail size={18} />
                                </div>
                                <div className="min-w-0 flex-1 space-y-2">
                                    <span className="font-mono text-[11px] text-black/50 block">EMAIL DISPATCH</span>
                                    <div className="space-y-1.5 text-sm">
                                        <a
                                            href="mailto:sales@matryxtechnology.com"
                                            className="block group"
                                        >
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-black/50 block leading-tight">
                                                Sales &amp; Quotes
                                            </span>
                                            <span className="font-bold text-black group-hover:text-[#ff6b00] transition-colors break-all">
                                                sales@matryxtechnology.com
                                            </span>
                                        </a>
                                        <a
                                            href="mailto:contact@matryxtechnology.com"
                                            className="block group"
                                        >
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-black/50 block leading-tight">
                                                General Inquiries
                                            </span>
                                            <span className="font-bold text-black group-hover:text-[#ff6b00] transition-colors break-all">
                                                contact@matryxtechnology.com
                                            </span>
                                        </a>
                                        <a
                                            href="mailto:nashit@matryxtechnology.com"
                                            className="block group"
                                        >
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-black/50 block leading-tight">
                                                Direct — Nashit
                                            </span>
                                            <span className="font-bold text-black group-hover:text-[#ff6b00] transition-colors break-all">
                                                nashit@matryxtechnology.com
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <a
                                href="tel:+919137857420"
                                className="p-4 rounded-lg bg-white border border-black/10 flex items-center gap-3 hover:border-[#ff6b00] transition-colors group block"
                            >
                                <div className="w-9 h-9 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center shrink-0">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <span className="font-mono text-[11px] text-black/50 block">PHONE / WHATSAPP</span>
                                    <span className="text-sm font-bold text-black group-hover:text-[#ff6b00] transition-colors">
                                        +91 9137857420
                                    </span>
                                </div>
                            </a>

                            <div className="p-4 rounded-lg bg-white border border-black/10 flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <span className="font-mono text-[11px] text-black/50 block">BASE / AVAILABILITY</span>
                                    <span className="text-sm font-bold text-black">
                                        Mumbai, India — Working Worldwide (Remote)
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 mt-8">
                        <div className="flex items-center gap-2 text-xs font-mono text-black/70">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>AVAILABILITY: GLOBAL REMOTE · REPLY WITHIN 24 HOURS</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
