"use client";

import { useState } from "react";
import { Check, CheckSquare, Copy, ExternalLink, RotateCcw } from "lucide-react";

type CategoryId = "all" | "layout" | "navigation" | "media" | "forms" | "performance";

type QaItem = {
    id: string;
    category: Exclude<CategoryId, "all">;
    label: string;
    criteria: string;
};

const CATEGORIES: { id: CategoryId; label: string }[] = [
    { id: "all", label: "All (24)" },
    { id: "layout", label: "Layout (5)" },
    { id: "navigation", label: "Nav & Touch (5)" },
    { id: "media", label: "Text & Media (5)" },
    { id: "forms", label: "Forms & CTAs (5)" },
    { id: "performance", label: "Speed & A11y (4)" },
];

const QA_ITEMS: QaItem[] = [
    // Layout & Viewports (5)
    { id: "l1", category: "layout", label: "Zero horizontal sideways scroll at 360px & 390px", criteria: "scrollWidth <= innerWidth with no clipped elements" },
    { id: "l2", category: "layout", label: "Pricing & data tables scroll inside overflow-x wrappers", criteria: "Tables swipe horizontally without widening the body" },
    { id: "l3", category: "layout", label: "Cards & grids stack cleanly across mobile, tablet & desktop", criteria: "No squished 3-column text at 768px portrait" },
    { id: "l4", category: "layout", label: "Portrait ↔ landscape rotation keeps layout intact", criteria: "No overlapped headers or broken modals on rotate" },
    { id: "l5", category: "layout", label: "Proper viewport meta tag present on every page", criteria: "width=device-width, initial-scale=1 (no user-scalable=no)" },

    // Navigation & Touch (5)
    { id: "n1", category: "navigation", label: "Mobile menu drawer opens, scrolls & closes smoothly", criteria: "Body scroll locks cleanly; backdrop/Esc/tap closes it" },
    { id: "n2", category: "navigation", label: "Nested dropdowns work via tap (no hover-only menus)", criteria: "Submenus remain inside viewport edges on iOS & Android" },
    { id: "n3", category: "navigation", label: "Primary buttons & links meet thumb-friendly tap spacing", criteria: "Target ~44×44px tap area with clear gap between links" },
    { id: "n4", category: "navigation", label: "Sticky headers/footers leave comfortable reading space", criteria: "No stacked fixed bars eating >25% of mobile height" },
    { id: "n5", category: "navigation", label: "Floating WhatsApp/chat bubble never blocks CTAs or legal links", criteria: "Bottom padding keeps Submit buttons 100% tappable" },

    // Typography & Media (5)
    { id: "m1", category: "media", label: "Body copy legible without pinch-zooming", criteria: "16px baseline recommended; comfortable 1.5–1.7 line height" },
    { id: "m2", category: "media", label: "Headings wrap cleanly without breaking words awkwardly", criteria: "Long compound words/URLs use break-words where needed" },
    { id: "m3", category: "media", label: "Hero & card images keep aspect ratio with zero stretching", criteria: "Uses object-cover/contain and explicit width/height" },
    { id: "m4", category: "media", label: "Sharp visuals on Retina/2x–3x screens without huge payloads", criteria: "Correct responsive srcset/sizes; hero under ~150 KB" },
    { id: "m5", category: "media", label: "SVGs, embeds & YouTube iframes scale inside containers", criteria: "Zero fixed 800px iframe widths leaking past 390px" },

    // Forms & CTAs (5)
    { id: "f1", category: "forms", label: "Email & phone inputs open the right mobile keyboard", criteria: "type='email', type='tel', inputMode='numeric' where relevant" },
    { id: "f2", category: "forms", label: "Focused inputs stay visible above the virtual keyboard", criteria: "No sticky footer masking active input or Submit button" },
    { id: "f3", category: "forms", label: "Validation errors sit beside fields with clear contrast", criteria: "Never relies on color alone; readable error text" },
    { id: "f4", category: "forms", label: "tel: click-to-call & WhatsApp wa.me links open properly", criteria: "Verified on both Android Chrome and iOS Safari" },
    { id: "f5", category: "forms", label: "End-to-end form submission tested on a real phone", criteria: "Confirmation message + email/CRM delivery confirmed" },

    // Performance & Accessibility (4)
    { id: "p1", category: "performance", label: "Page loads fast on simulated 4G / throttled mobile data", criteria: "Target LCP ≤ 2.5s and smooth initial paint" },
    { id: "p2", category: "performance", label: "No sudden layout jumps while images or fonts load (CLS)", criteria: "Target CLS ≤ 0.1 with font-display: swap" },
    { id: "p3", category: "performance", label: "Color contrast readable outdoors in daylight", criteria: "WCAG AA: 4.5:1 normal text, 3:1 large text" },
    { id: "p4", category: "performance", label: "In-app browsers tested (WhatsApp & Instagram WebView)", criteria: "Check downloads, target=_blank links & form autofill" },
];

const OFFICIAL_TOOLS = [
    { name: "PageSpeed Insights", href: "https://pagespeed.web.dev/" },
    { name: "Chrome DevTools Device Mode", href: "https://developer.chrome.com/docs/devtools/device-mode" },
    { name: "Google Mobile-First Indexing", href: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" },
    { name: "W3C WCAG 2.2 Guidelines", href: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
];

/**
 * Interactive 24-point categorized responsive web design testing checklist
 * with live readiness score, category filters, and Markdown report copy.
 */
export function ResponsiveTestingChecklistTool() {
    const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
    const [checkedIds, setCheckedIds] = useState<string[]>([]);
    const [copied, setCopied] = useState(false);

    const toggleItem = (id: string) => {
        setCheckedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const completedCount = checkedIds.length;
    const totalCount = QA_ITEMS.length;
    const pct = Math.round((completedCount / totalCount) * 100);
    const statusLabel =
        pct === 100 ? "Launch Ready" : pct >= 75 ? "Almost Ready" : pct >= 40 ? "In Progress" : "Needs QA";

    const visibleItems =
        activeCategory === "all"
            ? QA_ITEMS
            : QA_ITEMS.filter((item) => item.category === activeCategory);

    const copyReport = async () => {
        const lines = [
            `Responsive Design Testing Report (${completedCount}/${totalCount} · ${pct}% — ${statusLabel})`,
            "",
            ...QA_ITEMS.map(
                (item) => `${checkedIds.includes(item.id) ? "[x]" : "[ ]"} ${item.label} — ${item.criteria}`
            ),
            "",
            "Checklist: https://www.matryxtechnology.com/responsive-website-mobile-checklist",
        ];
        try {
            await navigator.clipboard.writeText(lines.join("\n"));
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable in restricted browser context
        }
    };

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-white overflow-hidden shadow-[0_6px_28px_rgba(0,0,0,0.06)]"
        >
            {/* Header Bar */}
            <div className="bg-black text-white px-6 sm:px-8 py-5 border-b-2 border-[#ff6b00] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
                        <CheckSquare size={14} />
                        <span>Interactive 24-Point QA Tool</span>
                    </div>
                    <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
                        Responsive Web Design Testing Checklist
                    </h2>
                    <p className="text-xs text-white/65">
                        Test on a real phone + DevTools, tick passed items, and copy a ready-to-share QA report.
                    </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                    <div className="rounded-lg bg-white/10 border border-white/15 px-3.5 py-2 text-center">
                        <div className="font-mono text-[10px] uppercase text-white/60">{statusLabel}</div>
                        <div className="text-base font-extrabold text-[#ff6b00]">
                            {completedCount}/{totalCount} ({pct}%)
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
                {/* Progress Bar */}
                <div className="w-full h-2.5 rounded-full bg-neutral-100 border border-black/10 overflow-hidden">
                    <div
                        className="h-full bg-[#ff6b00] transition-all duration-200"
                        style={{ width: `${pct}%` }}
                    />
                </div>

                {/* Filter Tabs + Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                                    activeCategory === cat.id
                                        ? "border-black bg-black text-white"
                                        : "border-black/15 bg-neutral-50 text-black/75 hover:border-black/35"
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={copyReport}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                            {copied ? <Check size={13} /> : <Copy size={13} />}
                            <span>{copied ? "Copied Report" : "Copy QA Report"}</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setCheckedIds([])}
                            aria-label="Reset responsive checklist"
                            className="p-2 rounded-lg border border-black/15 bg-white text-black/65 hover:text-black cursor-pointer"
                        >
                            <RotateCcw size={14} />
                        </button>
                    </div>
                </div>

                {/* Checklist Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {visibleItems.map((item) => {
                        const isChecked = checkedIds.includes(item.id);
                        return (
                            <label
                                key={item.id}
                                className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                                    isChecked
                                        ? "border-emerald-400/70 bg-emerald-50/70"
                                        : "border-black/10 bg-neutral-50/50 hover:border-black/30"
                                }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => toggleItem(item.id)}
                                    className="mt-0.5 h-4 w-4 accent-[#ff6b00] shrink-0"
                                />
                                <span className="min-w-0">
                                    <span
                                        className={`block text-xs sm:text-sm font-bold leading-snug ${
                                            isChecked ? "line-through text-black/50" : "text-black"
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                    <span className="block text-[11px] text-black/55 mt-0.5 leading-snug">
                                        Pass: {item.criteria}
                                    </span>
                                </span>
                            </label>
                        );
                    })}
                </div>

                {/* Official Links */}
                <div className="flex flex-wrap gap-3 pt-3 border-t border-black/10 text-xs text-black/65">
                    <span className="font-mono text-[11px] uppercase text-black/50">Official Docs:</span>
                    {OFFICIAL_TOOLS.map((tool) => (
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
            </div>
        </section>
    );
}
