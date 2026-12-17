"use client";

import { useState } from "react";
import { CheckSquare, ExternalLink, RotateCcw } from "lucide-react";

export interface ChecklistToolItem {
    label: string;
}

export interface ExternalToolLink {
    name: string;
    href: string;
}

interface LaunchQaChecklistToolProps {
    title: string;
    subtitle: string;
    items: ChecklistToolItem[];
    externalTools?: ExternalToolLink[];
}

const DEFAULT_TOOLS: ExternalToolLink[] = [
    { name: "Google Search Console", href: "https://search.google.com/search-console/about" },
    { name: "PageSpeed Insights", href: "https://pagespeed.web.dev/" },
    { name: "W3C WCAG Overview", href: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
];

/**
 * Interactive readiness scorer allowing readers to check off action items live on the guide page.
 */
export function LaunchQaChecklistTool({
    title,
    subtitle,
    items,
    externalTools = DEFAULT_TOOLS,
}: LaunchQaChecklistToolProps) {
    const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));

    const completedCount = checked.filter(Boolean).length;
    const pct = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

    const toggle = (index: number) => {
        setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
    };

    return (
        <section
            id="tools"
            className="scroll-mt-24 rounded-2xl border border-black/15 bg-neutral-50/70 p-6 sm:p-8 space-y-5"
        >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                        <CheckSquare size={14} />
                        <span>Interactive Readiness Scorer</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                        {title}
                    </h2>
                    <p className="text-xs sm:text-sm text-black/65">{subtitle}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <div className="rounded-lg border border-black/10 bg-white px-4 py-2 text-center">
                        <div className="font-mono text-[10px] uppercase text-black/50">Score</div>
                        <div className="text-base font-extrabold text-[#ff6b00]">
                            {completedCount}/{items.length} ({pct}%)
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setChecked(items.map(() => false))}
                        aria-label="Reset checklist"
                        className="p-2.5 rounded-lg border border-black/10 bg-white text-black/65 hover:text-black cursor-pointer"
                    >
                        <RotateCcw size={15} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {items.map((item, idx) => (
                    <label
                        key={item.label}
                        className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs sm:text-sm cursor-pointer transition-colors ${
                            checked[idx]
                                ? "border-emerald-300 bg-emerald-50/60 text-black"
                                : "border-black/10 bg-white text-black/80 hover:border-black/25"
                        }`}
                    >
                        <input
                            type="checkbox"
                            checked={Boolean(checked[idx])}
                            onChange={() => toggle(idx)}
                            className="mt-0.5 h-4 w-4 accent-[#ff6b00] shrink-0"
                        />
                        <span className={checked[idx] ? "line-through text-black/55" : ""}>
                            {item.label}
                        </span>
                    </label>
                ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-black/10 text-xs text-black/65">
                <span className="font-mono text-[11px] uppercase text-black/50">Official Tools:</span>
                {externalTools.map((tool) => (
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
