import { AlertCircle } from "lucide-react";

type DisclaimerType = "pricing" | "compliance" | "security" | "general";

const copyByType: Record<DisclaimerType, { heading: string; body: string }> = {
    pricing: {
        heading: "Pricing & Scope Disclaimer",
        body: "All INR/USD cost ranges, timelines, and vendor estimates in this guide reflect typical Indian and global project scopes at the time of writing. Registrar renewals, cloud plans, payment gateway rates, and third-party API pricing change periodically — always verify current provider tariffs and confirm written deliverables before committing.",
    },
    compliance: {
        heading: "Informational Compliance Note",
        body: "This guide shares practical web engineering and digital workflow practices informed by public standards (such as India's DPDP Act & Rules or W3C WCAG guidelines). It is not formal legal counsel, regulatory opinion, or certified accessibility/audit sign-off. Consult a qualified legal or compliance advisor for formal obligations.",
    },
    security: {
        heading: "Security Scope Disclaimer",
        body: "Implementing baseline hygiene checklist items substantially lowers everyday website operational risks, though no single checklist guarantees total immunity against software vulnerabilities. Combine these steps with ongoing updates, off-site backups, and active monitoring.",
    },
    general: {
        heading: "Editorial Note",
        body: "Recommendations in this guide are based on real engineering workflows and public documentation. Final architecture, timelines, and third-party integrations depend on your business goals, existing systems, and content readiness.",
    },
};

/**
 * Contextual scope/pricing/compliance disclaimer rendered near the bottom of each guide.
 */
export function BlogDisclaimer({ type = "general", customNote }: { type?: DisclaimerType; customNote?: string }) {
    const content = copyByType[type];
    return (
        <aside className="rounded-xl border border-black/10 bg-neutral-50/80 p-5 flex items-start gap-3 text-xs sm:text-sm text-black/65 leading-relaxed">
            <AlertCircle size={17} className="text-[#ff6b00] shrink-0 mt-0.5" />
            <div>
                <strong className="text-black font-semibold">{content.heading}: </strong>
                <span>{customNote ?? content.body}</span>
            </div>
        </aside>
    );
}
