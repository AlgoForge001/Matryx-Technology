"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MessageCircle, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface BlogLeadCaptureProps {
    bonusTitle: string;
    bonusDescription: string;
    bonusSummaryText: string;
    guideUrl: string;
    whatsappHref: string;
    defaultFocus?: string;
}

/**
 * DPDP-compliant topic-specific bonus email capture and project CTA block.
 */
export function BlogLeadCapture({
    bonusTitle,
    bonusDescription,
    bonusSummaryText,
    guideUrl,
    whatsappHref,
    defaultFocus = "Website Building",
}: BlogLeadCaptureProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [consentAgreed, setConsentAgreed] = useState(false);
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
    const hasTrackedStart = useRef(false);

    const markFormStarted = () => {
        if (hasTrackedStart.current) return;
        hasTrackedStart.current = true;
        trackEvent("form_start", {
            form_id: "blog_lead_capture",
            service_focus: defaultFocus,
            bonus_title: bonusTitle,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!consentAgreed || !email.trim()) return;
        setStatus("sending");

        const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
        const consentGivenAt = new Date().toISOString();

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    time: timestamp,
                    projectType: `Blog Bonus: ${bonusTitle}`,
                    name: name.trim() || "Reader",
                    email: email.trim(),
                    phone: "N/A",
                    message: `Requested guide resource: ${bonusTitle}\nGuide URL: ${guideUrl}\n\nSummary requested:\n${bonusSummaryText}`,
                    consentGivenAt,
                    noticeVersion: "2026-12-v1",
                    purpose: "blog_resource_delivery",
                    bonusTitle,
                    bonusSummaryText,
                    guideUrl,
                }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.status === "error") {
                throw new Error(data.message || "Request failed");
            }

            trackEvent("generate_lead", {
                lead_source: "blog_lead_capture",
                service_focus: defaultFocus,
                bonus_title: bonusTitle,
            });

            setStatus("sent");
            setName("");
            setEmail("");
            setConsentAgreed(false);
            hasTrackedStart.current = false;
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4500);
        }
    };

    return (
        <section className="rounded-2xl border-2 border-black bg-white p-7 sm:p-10 space-y-6">
            <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Mail size={14} />
                    <span>Free Resource + Direct Consultation</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                    {bonusTitle}
                </h2>
                <p className="text-sm sm:text-base text-black/75 max-w-[720px]">
                    {bonusDescription}
                </p>
            </div>

            {status === "sent" ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3 text-sm text-emerald-900">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                        <strong className="block">Sent to your inbox!</strong>
                        <span>
                            Check your email (including Promotions/Spam just in case) for your copy and direct reply contact from Nashit Ansari.
                        </span>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={(e) => {
                                markFormStarted();
                                setName(e.target.value);
                            }}
                            placeholder="Your name"
                            required
                            className="px-4 py-3 bg-neutral-50 border border-black/15 rounded-lg text-sm text-black outline-none focus:border-[#ff6b00] focus:bg-white placeholder:text-black/45"
                        />
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => {
                                markFormStarted();
                                setEmail(e.target.value);
                            }}
                            placeholder="Work or business email"
                            required
                            className="px-4 py-3 bg-neutral-50 border border-black/15 rounded-lg text-sm text-black outline-none focus:border-[#ff6b00] focus:bg-white placeholder:text-black/45"
                        />
                        <button
                            type="submit"
                            disabled={!consentAgreed || status === "sending"}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ff6b00] hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors cursor-pointer"
                        >
                            {status === "sending" ? (
                                <>
                                    <Loader2 size={15} className="animate-spin" />
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <>
                                    <span>Email Me This Bonus</span>
                                    <ArrowUpRight size={15} />
                                </>
                            )}
                        </button>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-black/70 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={consentAgreed}
                            onChange={(e) => setConsentAgreed(e.target.checked)}
                            required
                            className="mt-0.5 h-4 w-4 rounded border-black/25 accent-[#ff6b00] shrink-0"
                        />
                        <span>
                            I agree to receive this requested guide summary and optional follow-up from Matryx Technology in line with our{" "}
                            <Link href="/privacy-policy" className="underline hover:text-[#ff6b00]">
                                Privacy Policy
                            </Link>{" "}
                            and{" "}
                            <Link href="/your-data" className="underline hover:text-[#ff6b00]">
                                Data Rights Notice
                            </Link>
                            .
                        </span>
                    </label>

                    {status === "error" && (
                        <div className="flex items-center gap-2 text-xs text-red-600 font-medium">
                            <AlertCircle size={14} />
                            <span>Could not send right now — please try WhatsApp or the Contact page below.</span>
                        </div>
                    )}
                </form>
            )}

            <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                    href={`/contact?focus=${encodeURIComponent(defaultFocus)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-[#ff6b00] transition-colors"
                >
                    <span>Discuss Your Project</span>
                    <ArrowUpRight size={16} />
                </Link>
                <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-black text-black px-6 py-3 text-sm font-semibold hover:bg-black hover:text-white transition-colors"
                >
                    <MessageCircle size={16} />
                    <span>Chat on WhatsApp</span>
                </a>
            </div>
        </section>
    );
}
