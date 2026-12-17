import { Sparkles } from "lucide-react";

export interface AtAGlanceMetric {
    label: string;
    value: string;
}

interface BlogAtAGlanceProps {
    summary: string;
    metrics: [AtAGlanceMetric, AtAGlanceMetric, AtAGlanceMetric];
}

/**
 * High-extractability ~100-word summary box tailored for readers and AI search engines.
 */
export function BlogAtAGlance({ summary, metrics }: BlogAtAGlanceProps) {
    return (
        <section
            id="at-a-glance"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-neutral-50 p-6 sm:p-8 space-y-5"
        >
            <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Sparkles size={14} />
                    <span>At a Glance // Quick Answer</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-black/50">
                    ~60 sec summary
                </span>
            </div>

            <p className="text-sm sm:text-base text-black/85 leading-relaxed font-medium">
                {summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-black/10">
                {metrics.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-lg border border-black/10 bg-white px-4 py-3"
                    >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-black/55">
                            {item.label}
                        </div>
                        <div className="text-sm font-bold text-black mt-0.5">{item.value}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
