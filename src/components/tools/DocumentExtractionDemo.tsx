"use client";

import { useState } from "react";
import { Check, Copy, FileCode2, FileSpreadsheet, FileText, ShieldAlert } from "lucide-react";

type DocSample = {
    id: string;
    label: string;
    sourceFile: string;
    docType: string;
    confidence: string;
    reviewFlag: string | null;
    fields: Record<string, string>;
    csvRow: { headers: string[]; values: string[] };
};

const DOC_SAMPLES: DocSample[] = [
    {
        id: "gst-invoice",
        label: "GST Supplier Invoice",
        sourceFile: "sample-vendor-inv-2041.pdf",
        docType: "Tax Invoice (Illustrative)",
        confidence: "98.4%",
        reviewFlag: null,
        fields: {
            vendor_name: "Demo Industrial Supplies LLP",
            vendor_gstin: "27AABCU9603R1ZM",
            invoice_no: "INV/26-27/2041",
            invoice_date: "2026-12-28",
            taxable_value_inr: "42,500.00",
            cgst_9_inr: "3,825.00",
            sgst_9_inr: "3,825.00",
            grand_total_inr: "50,150.00",
            tally_ledger: "Purchase - Raw Material (18%)",
        },
        csvRow: {
            headers: ["Invoice No", "Date", "Vendor", "Taxable", "GST", "Total", "Status"],
            values: ["INV/26-27/2041", "2026-12-28", "Demo Industrial", "42500", "7650", "50150", "READY"],
        },
    },
    {
        id: "purchase-order",
        label: "Purchase Order (PO)",
        sourceFile: "sample-po-8812.pdf",
        docType: "Customer PO (Illustrative)",
        confidence: "95.2%",
        reviewFlag: "Delivery date written as 'ASAP' — flagged for sales review.",
        fields: {
            buyer_company: "Illustrative Metro Distributors",
            po_number: "PO-MUM-8812",
            po_date: "2026-12-29",
            sku_summary: "SS304 Ball Valve 2in × 80 pcs",
            unit_rate_inr: "1,420.00",
            subtotal_inr: "1,13,600.00",
            delivery_term: "ASAP (needs confirmation)",
            payment_term: "30 days from dispatch",
        },
        csvRow: {
            headers: ["PO No", "Buyer", "Qty", "Rate", "Subtotal", "Payment", "Status"],
            values: ["PO-MUM-8812", "Metro Dist.", "80", "1420", "113600", "Net 30", "REVIEW"],
        },
    },
    {
        id: "freight-bill",
        label: "Freight / Shipping Bill",
        sourceFile: "sample-freight-bl-449.pdf",
        docType: "Logistics Invoice (Illustrative)",
        confidence: "97.1%",
        reviewFlag: null,
        fields: {
            carrier_name: "Sample Ocean Freight Pvt. Ltd.",
            bl_number: "DEMO-BL-44902",
            origin_port: "Nhava Sheva (INNSA)",
            destination_port: "Jebel Ali (AEJEA)",
            container_size: "1 × 40ft HC",
            ocean_freight_inr: "1,18,000.00",
            thc_charges_inr: "14,500.00",
            total_payable_inr: "1,32,500.00",
        },
        csvRow: {
            headers: ["B/L No", "Origin", "Dest", "Container", "Total INR", "Status"],
            values: ["DEMO-BL-44902", "INNSA", "AEJEA", "40ft HC", "132500", "READY"],
        },
    },
];

/**
 * Interactive illustrative preview demonstrating unstructured PDF documents
 * converted into validated table rows and JSON/CSV exports.
 */
export function DocumentExtractionDemo() {
    const [selectedId, setSelectedId] = useState<string>(DOC_SAMPLES[0].id);
    const [viewMode, setViewMode] = useState<"table" | "json">("table");
    const [copied, setCopied] = useState<boolean>(false);

    const sample = DOC_SAMPLES.find((s) => s.id === selectedId) ?? DOC_SAMPLES[0];

    const payloadToCopy =
        viewMode === "json"
            ? JSON.stringify(
                  {
                      sourceFile: sample.sourceFile,
                      confidence: sample.confidence,
                      reviewFlag: sample.reviewFlag,
                      data: sample.fields,
                  },
                  null,
                  2
              )
            : [sample.csvRow.headers.join(","), sample.csvRow.values.join(",")].join("\n");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(payloadToCopy);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable
        }
    };

    return (
        <section
            id="extraction-demo"
            className="scroll-mt-24 rounded-2xl border-2 border-black bg-white overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
        >
            <div className="bg-black text-white px-6 sm:px-8 py-5 border-b-2 border-[#ff6b00] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
                        INTERACTIVE PREVIEW // ILLUSTRATIVE SAMPLE DATA
                    </div>
                    <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight mt-0.5">
                        See How Messy PDFs Become Clean Data
                    </h2>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-lg border border-white/15 shrink-0">
                    <button
                        type="button"
                        onClick={() => setViewMode("table")}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer transition-colors ${
                            viewMode === "table" ? "bg-[#ff6b00] text-white" : "text-white/75 hover:text-white"
                        }`}
                    >
                        <FileSpreadsheet size={13} />
                        <span>Sheet / CSV</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setViewMode("json")}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer transition-colors ${
                            viewMode === "json" ? "bg-[#ff6b00] text-white" : "text-white/75 hover:text-white"
                        }`}
                    >
                        <FileCode2 size={13} />
                        <span>JSON / API</span>
                    </button>
                </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                    {DOC_SAMPLES.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                                setSelectedId(item.id);
                                setCopied(false);
                            }}
                            className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                                selectedId === item.id
                                    ? "border-[#ff6b00] bg-[#ff6b00]/10 text-black"
                                    : "border-black/15 bg-neutral-50 text-black/70 hover:border-black/35"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-5">
                    {/* Left: Simulated Source PDF */}
                    <div className="rounded-xl border border-black/15 bg-neutral-50 p-5 space-y-4">
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/10">
                            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-black">
                                <FileText size={15} className="text-[#ff6b00]" />
                                <span className="truncate">{sample.sourceFile}</span>
                            </span>
                            <span className="font-mono text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                                {sample.confidence} match
                            </span>
                        </div>
                        <dl className="space-y-2 text-xs">
                            {Object.entries(sample.fields).map(([key, value]) => (
                                <div key={key} className="flex justify-between gap-3 border-b border-black/5 pb-1.5">
                                    <dt className="font-mono text-black/55 uppercase">{key.replace(/_/g, " ")}</dt>
                                    <dd className="font-semibold text-black text-right">{value}</dd>
                                </div>
                            ))}
                        </dl>
                        {sample.reviewFlag && (
                            <div className="rounded-lg border border-amber-400/70 bg-amber-50 p-3 flex items-start gap-2 text-xs text-amber-950">
                                <ShieldAlert size={15} className="text-amber-600 shrink-0 mt-0.5" />
                                <span>
                                    <strong>Human Review Queue:</strong> {sample.reviewFlag}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Right: Structured Output */}
                    <div className="rounded-xl border border-black/15 bg-neutral-950 text-neutral-100 p-5 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] uppercase tracking-wider text-[#ff6b00] font-bold">
                                    {viewMode === "json" ? "Validated JSON Output" : "Exported Sheet / CSV Row"}
                                </span>
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-[#ff6b00] text-white text-[11px] font-bold transition-colors cursor-pointer"
                                >
                                    {copied ? <Check size={12} /> : <Copy size={12} />}
                                    <span>{copied ? "Copied" : viewMode === "json" ? "Copy JSON" : "Copy CSV"}</span>
                                </button>
                            </div>

                            {viewMode === "json" ? (
                                <pre className="overflow-x-auto text-[11px] sm:text-xs leading-relaxed text-emerald-300 font-mono">
                                    <code>{payloadToCopy}</code>
                                </pre>
                            ) : (
                                <div className="space-y-3">
                                    <div className="overflow-x-auto rounded-lg border border-white/15 bg-neutral-900">
                                        <table className="w-full text-left text-xs font-mono">
                                            <thead>
                                                <tr className="bg-white/10 text-white/75">
                                                    {sample.csvRow.headers.map((h) => (
                                                        <th key={h} className="p-2.5 whitespace-nowrap">
                                                            {h}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    {sample.csvRow.values.map((v, idx) => (
                                                        <td
                                                            key={`${hKey(sample.id, idx)}`}
                                                            className={`p-2.5 whitespace-nowrap font-bold ${
                                                                v === "REVIEW"
                                                                    ? "text-amber-400"
                                                                    : v === "READY"
                                                                      ? "text-emerald-400"
                                                                      : "text-white"
                                                            }`}
                                                        >
                                                            {v}
                                                        </td>
                                                    ))}
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="text-[11px] text-white/60 leading-relaxed">
                                        CSV preview ready for Google Sheets, Excel, or TallyPrime import mapping. Low-confidence or ambiguous entries automatically stop in a human review tab rather than posting silent accounting errors.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="text-[11px] text-white/45 border-t border-white/10 pt-3">
                            Sample demo data only — no documents are uploaded to any server in this browser preview.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function hKey(id: string, idx: number) {
    return `${id}-${idx}`;
}
