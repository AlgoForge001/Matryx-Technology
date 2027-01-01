import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    ArrowUpRight,
    Check,
    FileSpreadsheet,
    FileText,
    MessageCircle,
    ShieldCheck,
    Zap,
} from "lucide-react";
import { DocumentExtractionDemo } from "@/components/tools/DocumentExtractionDemo";

const PAGE_URL = "https://www.matryxtechnology.com/ai-document-processing-services";

export const metadata: Metadata = {
    title: "AI Document Processing Services in India | Matryx Tech",
    description:
        "Automate GST invoices, purchase orders, freight bills & email attachments into Excel, Sheets or Tally XML with human-review guardrails & INR pricing.",
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "AI Document Processing Services: Invoices, POs & Freight Docs",
        description:
            "Convert messy PDFs, scanned invoices, purchase orders, and Bills of Lading into validated Excel, Google Sheets, Tally XML, or ERP payloads.",
        url: PAGE_URL,
        type: "website",
        images: [
            {
                url: "/og-ai-document-processing.jpg",
                width: 1200,
                height: 630,
                alt: "AI document processing services extracting PDFs into Excel, Sheets, and Tally XML",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AI Document Processing Services in India | Matryx Tech",
        description:
            "Automate GST invoices, POs, freight bills & email attachments into clean Excel, Sheets or Tally XML. Try our interactive extraction preview.",
        images: ["/og-ai-document-processing.jpg"],
    },
};

const documentTypes = [
    {
        type: "GST Vendor Invoices",
        fields: "Vendor name, GSTIN, invoice no., date, HSN/SAC, taxable value, CGST/SGST/IGST, grand total",
        destination: "Excel, Google Sheets, TallyPrime XML/CSV",
    },
    {
        type: "Purchase Orders (POs)",
        fields: "Buyer company, PO number, SKU codes, quantities, unit prices, delivery & payment terms",
        destination: "Zoho CRM, Google Sheets, internal ERP webhook",
    },
    {
        type: "Freight & Shipping Docs",
        fields: "B/L number, container size, origin/destination ports, carrier charges, THC & detention fees",
        destination: "Excel trackers, freight accounting software",
    },
    {
        type: "Supplier Quotations",
        fields: "Line-item prices, MOQ, lead times, freight inclusions, validity dates",
        destination: "Side-by-side comparison Sheets for purchase teams",
    },
    {
        type: "Email Attachment Intake",
        fields: "Monitors dedicated Gmail/IMAP inbox, separates invoices vs POs, renames & archives PDFs",
        destination: "Google Drive folders + structured status tracker",
    },
];

const pricingPackages = [
    {
        tier: "Single-Document Pipeline",
        inr: "₹18,000 – ₹35,000",
        usd: "$250 – $450",
        monthly: "₹1,000 – ₹2,800 / mo",
        timeline: "1 – 2 weeks",
        items: [
            "1 document type (e.g., GST invoices OR POs)",
            "Email / Drive folder watch + OCR/AI extraction",
            "Totals & required-field validation rules",
            "Clean Excel / Google Sheets output + error alerts",
        ],
    },
    {
        tier: "Multi-Doc + Tally / CRM Sync",
        inr: "₹35,000 – ₹75,000",
        usd: "$450 – $950",
        monthly: "₹2,000 – ₹5,500 / mo",
        timeline: "2 – 3 weeks",
        highlight: true,
        items: [
            "Up to 3 doc formats (invoices, POs, quotations)",
            "Vendor ledger mapping & GSTIN syntax checks",
            "TallyPrime Excel/XML batch export or CRM sync",
            "Human-review queue for low-confidence scans",
        ],
    },
    {
        tier: "Freight / Custom ERP Suite",
        inr: "₹75,000 – ₹1,50,000+",
        usd: "$950 – $2,000+",
        monthly: "₹4,500 – ₹12,000+ / mo",
        timeline: "3 – 5 weeks",
        items: [
            "Bills of Lading, packing lists & multi-page tables",
            "Supplier quote comparison dashboard or ERP API",
            "Self-hosted n8n on Indian VPS (DPDP control)",
            "Role-based review portal & team handover",
        ],
    },
];

const faqs = [
    {
        q: "Can AI extract data from scanned or WhatsApp-forwarded PDF invoices?",
        a: "Yes — modern OCR paired with vision-capable LLM parsing handles digital PDFs, clean scans, and many mobile photos. Because skewed or blurry scans still carry typo risks, we always add arithmetic checks (subtotal + GST = total) and route low-confidence documents to a quick human-review queue.",
    },
    {
        q: "Does this directly post entries into TallyPrime without human checking?",
        a: "We strongly recommend generating a validated Excel or TallyPrime XML import batch (or staging sheet) first so your accountant approves flagged rows before import. Fully blind auto-posting into live ledgers is risky whenever a vendor changes invoice layout or GST rates.",
    },
    {
        q: "Where are our sensitive vendor invoices and client PDFs stored?",
        a: "All workflows can run on a self-hosted n8n server inside your own cloud/VPS account (Mumbai or Bengaluru region if preferred for India data residency). Documents stay inside your Drive/storage and we avoid retaining copies on Matryx servers.",
    },
    {
        q: "How much does AI document processing cost per month after setup?",
        a: "Running costs depend on page volume: typical SMBs processing 300–1,000 pages/month spend roughly ₹1,000–₹4,000/month across VPS hosting and LLM/OCR API tokens billed directly to your own OpenAI/Anthropic/OCR account.",
    },
    {
        q: "Can you process freight invoices and Bills of Lading with multi-page tables?",
        a: "Yes. Multi-page tables and line-item comparisons (ocean freight, THC, documentation, detention) are extracted into normalized rows so operations teams stop re-typing line items into Excel.",
    },
    {
        q: "How do we test accuracy before automating all documents?",
        a: "Send 10–15 redacted real sample PDFs covering your messiest vendor formats. We run a proof-of-accuracy test against your target Excel/Tally columns before scaling into production.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "AI Document Processing Services",
            serviceType: "Automated Invoice, PO & Shipping Document Extraction",
            url: PAGE_URL,
            description:
                "Custom AI OCR and document extraction pipelines turning GST invoices, purchase orders, supplier quotes, and freight Bills of Lading into validated Excel, Google Sheets, TallyPrime XML, or ERP records.",
            provider: {
                "@id": "https://www.matryxtechnology.com/#organization",
            },
            areaServed: [
                { "@type": "City", name: "Mumbai" },
                { "@type": "Country", name: "India" },
                "Worldwide",
            ],
            offers: {
                "@type": "AggregateOffer",
                priceCurrency: "INR",
                lowPrice: "18000",
                highPrice: "150000",
                offerCount: "3",
            },
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "AI Automation",
                    item: "https://www.matryxtechnology.com/services/ai-automation",
                },
                { "@type": "ListItem", position: 3, name: "AI Document Processing Services", item: PAGE_URL },
            ],
        },
        {
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
        },
    ],
};

export default function AiDocumentProcessingServicesPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20want%20to%20automate%20PDF%20invoices%2C%20POs%2C%20or%20shipping%20documents%20into%20Excel%2FTally%20and%20share%20sample%20files.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/services/ai-automation"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>AI Automation Services</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    solutions / ai-document-processing-services
                </span>
            </div>

            {/* Hero */}
            <section className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="max-w-[1040px] mx-auto space-y-8">
                    <div className="space-y-5">
                        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                            <FileText size={14} />
                            <span>AI DOCUMENT PROCESSING // MUMBAI, INDIA &amp; WORLDWIDE</span>
                        </div>
                        <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            AI Document Processing Services for Invoices, POs &amp; Freight Docs
                        </h1>
                        <p className="text-base sm:text-xl text-black/75 leading-relaxed max-w-[780px]">
                            Stop re-typing email attachments, GST vendor bills, purchase orders, and shipping invoices
                            into Excel or Tally. We build validated extraction pipelines with math checks and
                            human-review guardrails — hosted inside accounts your company owns.
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                            <Link
                                href="/contact?focus=AI%20Automation"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_16px_rgba(255,107,0,0.22)]"
                            >
                                <span>Test With Your Sample PDFs</span>
                                <ArrowUpRight size={16} />
                            </Link>
                            <a
                                href="#extraction-demo"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-black/20 bg-white hover:border-black text-black text-sm font-bold transition-colors"
                            >
                                <span>Try Extraction Preview</span>
                            </a>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-emerald-600/30 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-bold transition-colors"
                            >
                                <MessageCircle size={16} />
                                <span>WhatsApp Us</span>
                            </a>
                        </div>
                    </div>

                    <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-black/15 bg-[#0A0A0A]">
                        <Image
                            src="/hero-ai-document-processing.svg"
                            alt="AI document processing pipeline from unstructured PDFs to Excel, Sheets, and TallyPrime XML"
                            fill
                            priority
                            unoptimized
                            className="object-contain"
                        />
                    </div>
                </div>
            </section>

            <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12 py-12 sm:py-16 space-y-16">
                {/* 3 Value Pillars */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                        {
                            icon: Zap,
                            title: "Hours Saved Every Week",
                            detail:
                                "Email attachments get read, renamed, categorized, and appended into structured rows automatically instead of copy-pasted manually.",
                        },
                        {
                            icon: ShieldCheck,
                            title: "Validation, Not Blind Guessing",
                            detail:
                                "Every bill checks taxable subtotal + GST against grand total and flags missing GSTINs or blurry line items for quick human sign-off.",
                        },
                        {
                            icon: FileSpreadsheet,
                            title: "Works With Your Current Tools",
                            detail:
                                "Keep using Excel, Google Sheets, TallyPrime, Zoho, or your ERP — we format clean export batches matching your existing columns.",
                        },
                    ].map((card) => {
                        const Icon = card.icon;
                        return (
                            <div key={card.title} className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                                <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center">
                                    <Icon size={20} />
                                </div>
                                <h2 className="text-lg font-extrabold text-black">{card.title}</h2>
                                <p className="text-sm text-black/70 leading-relaxed">{card.detail}</p>
                            </div>
                        );
                    })}
                </section>

                {/* Interactive Demo */}
                <DocumentExtractionDemo />

                {/* Supported Document Matrix */}
                <section className="space-y-5">
                    <div className="space-y-2">
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                            01 // SUPPORTED WORKFLOWS
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Documents We Automate for Indian &amp; Global Teams
                        </h2>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-black/15">
                        <table className="w-full text-left border-collapse text-sm">
                            <thead>
                                <tr className="bg-black text-white font-mono text-xs uppercase tracking-wider">
                                    <th className="p-4">Document Type</th>
                                    <th className="p-4">Extracted Fields</th>
                                    <th className="p-4">Typical Output</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/10 bg-white">
                                {documentTypes.map((row) => (
                                    <tr key={row.type} className="hover:bg-neutral-50">
                                        <td className="p-4 font-bold text-black whitespace-nowrap">{row.type}</td>
                                        <td className="p-4 text-black/75">{row.fields}</td>
                                        <td className="p-4 text-black/70">{row.destination}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-sm text-black/75">
                        Looking specifically for accounting imports? Read our step-by-step{" "}
                        <Link href="/automate-pdf-invoices-to-tally" className="text-[#ff6b00] underline font-semibold">
                            PDF Invoice to TallyPrime automation guide →
                        </Link>
                    </p>
                </section>

                {/* Pricing */}
                <section className="space-y-6">
                    <div className="space-y-2">
                        <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                            02 // TRANSPARENT 2027 PRICING
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Setup Packages &amp; Ongoing Running Costs
                        </h2>
                        <p className="text-sm sm:text-base text-black/70">
                            Indicative setup ranges (excl. GST). Running fees go directly to your cloud VPS &amp; AI/OCR
                            API provider — zero markup.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {pricingPackages.map((pkg) => (
                            <div
                                key={pkg.tier}
                                className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
                                    pkg.highlight
                                        ? "border-2 border-[#ff6b00] bg-white shadow-[0_6px_28px_rgba(255,107,0,0.12)]"
                                        : "border-black/15 bg-neutral-50/50"
                                }`}
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-lg font-extrabold text-black">{pkg.tier}</h3>
                                        {pkg.highlight && (
                                            <span className="font-mono text-[10px] font-bold uppercase bg-[#ff6b00] text-white px-2 py-0.5 rounded">
                                                Popular
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <div className="text-2xl font-black text-black">{pkg.inr}</div>
                                        <div className="font-mono text-xs text-black/55 mt-0.5">Global: {pkg.usd}</div>
                                        <div className="font-mono text-xs text-[#ff6b00] font-bold mt-1">
                                            Est. running: {pkg.monthly}
                                        </div>
                                        <div className="font-mono text-[11px] text-black/50 mt-0.5">
                                            Timeline: {pkg.timeline}
                                        </div>
                                    </div>
                                    <ul className="space-y-2.5 text-xs sm:text-sm text-black/80">
                                        {pkg.items.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <Check size={15} className="text-[#ff6b00] shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Link
                                    href="/contact?focus=AI%20Automation"
                                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${
                                        pkg.highlight
                                            ? "bg-[#ff6b00] hover:bg-[#e85e00] text-white"
                                            : "bg-black hover:bg-[#ff6b00] text-white"
                                    }`}
                                >
                                    <span>Request Fixed Quote</span>
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQs */}
                <section className="space-y-5">
                    <div className="font-mono text-xs text-[#ff6b00] font-bold uppercase tracking-wider">
                        03 // FREQUENTLY ASKED QUESTIONS
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                        Common Questions on Document Automation
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((faq) => (
                            <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Final CTA */}
                <section className="rounded-2xl bg-black text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b-4 border-[#ff6b00]">
                    <div className="space-y-2 max-w-[600px]">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold tracking-wider">
                            PROOF BEFORE FULL BUILD
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                            Send 3 Redacted Sample PDFs
                        </h2>
                        <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                            We&apos;ll review your layouts, validate what can be automated cleanly vs flagged for review,
                            and send a clear INR/USD quote within 24 hours.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <Link
                            href="/contact?focus=AI%20Automation"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors"
                        >
                            <span>Start With a Sample Test</span>
                            <ArrowUpRight size={16} />
                        </Link>
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 hover:border-white text-white text-sm font-bold transition-colors"
                        >
                            <MessageCircle size={16} />
                            <span>WhatsApp Nashit</span>
                        </a>
                    </div>
                </section>
            </div>
        </main>
    );
}
