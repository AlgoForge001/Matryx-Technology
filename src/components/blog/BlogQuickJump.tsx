import { Hash } from "lucide-react";

export interface QuickJumpItem {
    href: string;
    label: string;
}

const DEFAULT_ITEMS: QuickJumpItem[] = [
    { href: "#at-a-glance", label: "At a Glance" },
    { href: "#the-problem", label: "The Problem" },
    { href: "#data-breakdown", label: "Data & Numbers" },
    { href: "#step-by-step", label: "Step-by-Step" },
    { href: "#common-mistakes", label: "Common Mistakes" },
    { href: "#tools", label: "Tools & Calculator" },
    { href: "#faq", label: "FAQs" },
];

/**
 * Sticky-friendly horizontal jump navigation linking directly to article section anchors.
 */
export function BlogQuickJump({ items = DEFAULT_ITEMS }: { items?: QuickJumpItem[] }) {
    return (
        <nav
            aria-label="Article quick jump navigation"
            className="rounded-xl border border-black/10 bg-white px-4 py-3.5 sm:px-5"
        >
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-black/55 mb-2.5">
                <Hash size={13} className="text-[#ff6b00]" />
                <span>Quick Jump</span>
            </div>
            <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className="rounded-md border border-black/10 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-black/80 hover:border-[#ff6b00] hover:text-[#ff6b00] transition-colors"
                    >
                        {item.label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
