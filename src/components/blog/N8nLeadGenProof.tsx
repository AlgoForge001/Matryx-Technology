import Image from "next/image";
import { Wrench, AlertCircle } from "lucide-react";

/**
 * Real-world build proof showcasing Nashit's n8n + Apify + Groq → Google Sheets
 * lead-generation workflow and a genuine formatting edge case caught during testing.
 */
export function N8nLeadGenProof() {
    return (
        <section
            id="real-workflow-proof"
            className="scroll-mt-24 rounded-2xl border-2 border-black/15 bg-neutral-50/70 p-6 sm:p-8 space-y-6"
        >
            <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                    <Wrench size={14} />
                    <span>Real Build From Our Lab // n8n + Apify + Groq → Google Sheets</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-black tracking-tight">
                    Inside an Actual Lead-Generation Automation Built in n8n
                </h2>
                <p className="text-sm sm:text-base text-black/75 leading-relaxed">
                    Instead of showing only clean textbook diagrams, here is an actual early n8n workflow we built for
                    lead research and personalized outreach drafting — triggered from a simple form, fetching 20 local
                    business listings via <strong>Apify</strong>, drafting custom intros using{" "}
                    <strong>Groq&apos;s LLM API</strong>, and saving every row straight into{" "}
                    <strong>Google Sheets</strong>.
                </p>
            </div>

            <div className="space-y-5">
                {/* Workflow Canvas Screenshot */}
                <figure className="space-y-2">
                    <div className="relative w-full aspect-[1200/540] rounded-xl overflow-hidden border border-black/15 bg-[#121212]">
                        <Image
                            src="/proof-n8n-lead-gen-workflow.jpg"
                            alt="Actual n8n workflow canvas running form trigger, Apify HTTP requests, Wait node, Groq LLM API, and Google Sheets append"
                            fill
                            loading="lazy"
                            sizes="(max-width: 960px) 100vw, 880px"
                            className="object-cover"
                        />
                    </div>
                    <figcaption className="text-xs text-black/60 leading-relaxed">
                        <strong>Actual n8n canvas:</strong> Form submission → <code className="bg-white px-1 rounded border border-black/10">POST api.apify.com</code>{" "}
                        → <code className="bg-white px-1 rounded border border-black/10">Wait</code> node →{" "}
                        <code className="bg-white px-1 rounded border border-black/10">GET api.apify.com/v2</code> (20
                        items) → <code className="bg-white px-1 rounded border border-black/10">POST api.groq.com</code>{" "}
                        (draft outreach line) → <strong>Google Sheets</strong> append.
                    </figcaption>
                </figure>

                {/* Google Sheets Output Screenshot */}
                <figure className="space-y-2">
                    <div className="relative w-full aspect-[1200/560] rounded-xl overflow-hidden border border-black/15 bg-white">
                        <Image
                            src="/proof-n8n-lead-gen-sheet.jpg"
                            alt="Google Sheets output from n8n lead-generation workflow showing Mumbai dental clinic rows, website links, AI-drafted outreach messages, and #ERROR! phone formatting lesson"
                            fill
                            loading="lazy"
                            sizes="(max-width: 960px) 100vw, 880px"
                            className="object-cover object-top"
                        />
                    </div>
                    <figcaption className="text-xs text-black/60 leading-relaxed">
                        <strong>Actual Google Sheets output:</strong> Populated rows with business names, category,
                        locality (Mumbai), website URLs, and Groq-drafted opening outreach messages.
                    </figcaption>
                </figure>
            </div>

            {/* Real-World Bug Lesson (Authentic E-E-A-T Detail!) */}
            <div className="rounded-xl border border-amber-400/70 bg-amber-50 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                <AlertCircle size={17} className="text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1 leading-relaxed">
                    <strong>Real debugging lesson visible in Column E (<code className="bg-white/70 px-1 rounded">#ERROR!</code>):</strong>{" "}
                    Look closely at the phone column — Google Sheets tried to evaluate international numbers starting
                    with <code className="bg-white/70 px-1 rounded">+</code> (like <code className="bg-white/70 px-1 rounded">+91...</code>)
                    as a math formula and threw <code className="bg-white/70 px-1 rounded">#ERROR!</code>. That is why
                    in production client pipelines we always prepend a leading apostrophe (<code className="bg-white/70 px-1 rounded">&apos;+91...</code>),
                    format the column as <strong>Plain Text</strong>, and validate phone numbers before appending —
                    plus filter wrong-city matches (like row 31&apos;s off-location result) before any outreach runs.
                </div>
            </div>
        </section>
    );
}
