"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ExternalLink } from "lucide-react";

type Tier = "basic" | "business" | "ecommerce" | "custom";

const TIERS: Record<
    Tier,
    { label: string; rangeInr: string; weeks: string; stack: string; renewalNote: string }
> = {
    basic: {
        label: "Basic / Portfolio (1–5 pages)",
        rangeInr: "₹8,000 – ₹25,000",
        weeks: "1 – 2 weeks",
        stack: "Clean Next.js / Landing Setup",
        renewalNote: "Domain + lightweight hosting/edge plan + SSL",
    },
    business: {
        label: "Multi-Page Business Site (6–15 pages)",
        rangeInr: "₹20,000 – ₹60,000",
        weeks: "2 – 4 weeks",
        stack: "Next.js / WordPress CMS",
        renewalNote: "Domain + managed hosting + CMS updates / optional AMC",
    },
    ecommerce: {
        label: "E-Commerce Store",
        rangeInr: "₹40,000 – ₹1,50,000+",
        weeks: "3 – 6 weeks",
        stack: "Shopify / WooCommerce / Custom Next.js",
        renewalNote: "Domain + store hosting + payment gateway fees + plugin licences",
    },
    custom: {
        label: "SaaS MVP / Custom Web Portal",
        rangeInr: "₹1,20,000+",
        weeks: "4 – 8+ weeks",
        stack: "Next.js + Database + Auth + Billing",
        renewalNote: "Domain + cloud database + transactional email / API usage",
    },
};

const EXTERNAL_LINKS = [
    { name: "Google PageSpeed Insights", href: "https://pagespeed.web.dev/" },
    { name: "ICANN Domain Lookup", href: "https://lookup.icann.org/" },
    { name: "Google Search Central", href: "https://developers.google.com/search" },
];

/**
 * Interactive scope estimator helping readers map pages and integrations to realistic Indian budget tiers.
 */
export function WebsiteScopeEstimator() {
    const [tier, setTier] = useState<Tier>("business");
    const [needsBookingOrPayments, setNeedsBookingOrPayments] = useState(false);
    const [needsSeoCopy, setNeedsSeoCopy] = useState(true);

    const active = TIERS[tier];

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border border-black/15 bg-neutral-50/70 p-6 sm:p-8 space-y-6"
        >
            <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Calculator size={14} />
                    <span>Interactive Tool // Website Scope &amp; Budget Estimator</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                    Estimate Your Website Build Tier &amp; Timeline
                </h2>
                <p className="text-xs sm:text-sm text-black/65">
                    Select your project size and required add-ons to see planning ranges before asking for written quotes.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(TIERS) as Tier[]).map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => setTier(key)}
                        className={`text-left px-4 py-3 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            tier === key
                                ? "border-[#ff6b00] bg-white text-black shadow-sm"
                                : "border-black/10 bg-white/70 text-black/70 hover:border-black/25"
                        }`}
                    >
                        {TIERS[key].label}
                    </button>
                ))}
            </div>

            <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-black/80">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={needsBookingOrPayments}
                        onChange={(e) => setNeedsBookingOrPayments(e.target.checked)}
                        className="h-4 w-4 accent-[#ff6b00]"
                    />
                    <span>Include booking / Razorpay / CRM sync (+1 week)</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={needsSeoCopy}
                        onChange={(e) => setNeedsSeoCopy(e.target.checked)}
                        className="h-4 w-4 accent-[#ff6b00]"
                    />
                    <span>Include on-page SEO &amp; structured schema</span>
                </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-black/10 bg-white p-4">
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Indicative Budget</div>
                    <div className="text-base sm:text-lg font-extrabold text-[#ff6b00] mt-0.5">
                        {active.rangeInr}
                    </div>
                </div>
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Estimated Timeline</div>
                    <div className="text-base sm:text-lg font-extrabold text-black mt-0.5">
                        {active.weeks}{needsBookingOrPayments ? " (+1 wk add-on)" : ""}
                    </div>
                </div>
                <div>
                    <div className="font-mono text-[10px] uppercase text-black/50">Recommended Stack</div>
                    <div className="text-xs sm:text-sm font-bold text-black mt-1">
                        {active.stack}{needsSeoCopy ? " + Technical SEO" : ""}
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/10 text-xs">
                <div className="flex flex-wrap gap-3 text-black/65">
                    {EXTERNAL_LINKS.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#ff6b00] underline underline-offset-2"
                        >
                            <span>{item.name}</span>
                            <ExternalLink size={11} />
                        </a>
                    ))}
                </div>
                <Link href="/website-development-brief-template" className="font-semibold text-[#ff6b00] hover:underline">
                    Use Brief Template →
                </Link>
            </div>
        </section>
    );
}
