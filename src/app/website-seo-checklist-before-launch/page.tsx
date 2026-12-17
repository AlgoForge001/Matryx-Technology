import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Calendar, Clock, User, AlertTriangle } from "lucide-react";
import { BlogAtAGlance } from "@/components/blog/BlogAtAGlance";
import { BlogQuickJump } from "@/components/blog/BlogQuickJump";
import { BlogLeadCapture } from "@/components/blog/BlogLeadCapture";
import { BlogDisclaimer } from "@/components/blog/BlogDisclaimer";
import { BlogAuthorBox } from "@/components/blog/BlogAuthorBox";
import { LaunchQaChecklistTool } from "@/components/blog/tools/LaunchQaChecklistTool";

export const metadata: Metadata = {
    title: "Pre-Launch Website SEO Checklist: 10 Essentials Before Go-Live",
    description:
        "Verify 10 critical technical SEO checks before launch: unique titles, logical H1/H2 structure, canonical www/apex lock, robots.txt, XML sitemap & mobile speed.",
    alternates: {
        canonical: "https://www.matryxtechnology.com/website-seo-checklist-before-launch",
    },
    openGraph: {
        title: "Website SEO Checklist Before Launch: The Essentials",
        description:
            "Check page titles, headings, crawlable links, URLs, sitemap, mobile usability and indexability before launching a business website.",
        url: "https://www.matryxtechnology.com/website-seo-checklist-before-launch",
        type: "article",
        images: [
            {
                url: "/hero-seo-before-launch.svg",
                alt: "Pre-launch website SEO checklist for titles, links and sitemap.",
            },
        ],
    },
};

const preLaunchSeoItems = [
    {
        num: "01",
        title: "Give every important page a clear purpose & unique title",
        detail: "Avoid reusing the same homepage title across Services, About, and Blog routes. Write a concise unique title tag and descriptive meta description summarizing each page honestly.",
    },
    {
        num: "02",
        title: "Use one clear H1 and logical H2/H3 headings",
        detail: "Structure content so both humans skimming and crawlers parsing headings immediately see the topic, sub-questions, and comparison tables cleanly.",
    },
    {
        num: "03",
        title: "Make internal links crawlable with descriptive anchor text",
        detail: 'Connect blog guides to matching service pages using descriptive links (for example "website development services" instead of "click here") via standard anchor links.',
    },
    {
        num: "04",
        title: "Verify clean URLs, canonicals, robots.txt, and sitemap.xml",
        detail: "Ensure staging noindex meta tags or Disallow: / blocks are removed at cutover, canonical tags point to your final HTTPS domain, and /sitemap.xml lists active pages accurately.",
    },
    {
        num: "05",
        title: "Review images, descriptive alt context, and mobile readiness",
        detail: "Add meaningful alt descriptions to informative diagrams (without stuffing keywords), verify mobile responsiveness on real phones, and check speed.",
    },
];

const launchQaList = [
    "No accidental noindex meta header left from staging.",
    "HTTPS / SSL active with zero mixed-content console errors.",
    "One canonical domain version resolving cleanly (no duplicate www vs non-www indexing).",
    "Redirects mapped if replacing an old website (see our redesign checklist).",
    "Google Search Console verified immediately upon DNS cutover.",
];

const faqs = [
    {
        q: "Does completing a pre-launch SEO checklist guarantee fast rankings?",
        a: "No. Technical hygiene ensures Google can discover, crawl, and understand your pages without barriers — indexing timing and search rankings depend on competition, real content usefulness, and ongoing authority over time.",
    },
    {
        q: "What is the biggest mistake developers make right when launching a new site?",
        a: "Leaving a staging robots.txt block (Disallow: /) or a noindex tag turned on in production, which prevents Google from indexing the brand-new website completely.",
    },
    {
        q: "Should blog posts and service pages use different keywords?",
        a: "Yes. Keep commercial provider queries focused on dedicated service pages while informational blogs answer specific buyer questions and link contextually back to those service pages.",
    },
    {
        q: "What should we do the exact day the new site goes live?",
        a: "Check /sitemap.xml and /robots.txt in an incognito browser, test forms on mobile, and submit the sitemap inside Google Search Console.",
    },
    {
        q: "Why does matching canonical URLs to your live www or apex domain matter?",
        a: "If Vercel or your server returns 200 OK on www.yourdomain.com while canonical tags and sitemap.xml point to non-www (or vice versa), Google receives conflicting indexing signals and delays crawling.",
    },
];

const seoPreLaunchTable = [
    { area: "Titles & Descriptions", target: "Unique per URL (~55 chars title / ~155 chars meta)", checkWay: "Inspect metadata source on every route" },
    { area: "Canonical & Host Lock", target: "Canonicals + sitemap match live 200 OK www/apex host", checkWay: "Run curl -I on both apex and www URLs" },
    { area: "Robots & Sitemap", target: "/robots.txt allows crawlers; /sitemap.xml lists all live URLs", checkWay: "Open both URLs directly in incognito" },
    { area: "Internal Anchors", target: "Crawlable <a href> links from blogs -> services -> contact", checkWay: "Verify zero broken 404 internal hrefs" },
];

const seoMistakes = [
    {
        mistake: "Shipping staging robots.txt Disallow: / or noindex tags into production",
        example: "A redesigned site stayed invisible on Google for 6 weeks until a developer caught the leftover staging noindex flag.",
    },
    {
        mistake: "Canonical tags pointing to non-www while production redirects 307 to www",
        example: "Mixed canonical signals delay indexing and trigger Search Console \"Duplicate without user-selected canonical\" warnings.",
    },
    {
        mistake: "Duplicating the homepage title across About, Services, and Blog routes",
        example: "Every page needs a distinct headline and meta description targeting its exact visitor question.",
    },
];

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            headline: "Website SEO Checklist Before Launch: 10 Technical Checks to Verify",
            description:
                "Verify 10 critical technical SEO checks before launch: unique titles, logical H1/H2 structure, canonical www/apex lock, robots.txt, XML sitemap & mobile speed.",
            image: "https://www.matryxtechnology.com/hero-seo-before-launch.svg",
            author: { "@type": "Person", name: "Nashit Ansari" },
            publisher: {
                "@type": "Organization",
                name: "Matryx Technology",
                url: "https://www.matryxtechnology.com",
                logo: { "@type": "ImageObject", url: "https://www.matryxtechnology.com/icon.png" },
            },
            datePublished: "2026-12-17",
            dateModified: "2026-12-18",
            mainEntityOfPage: "https://www.matryxtechnology.com/website-seo-checklist-before-launch",
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.matryxtechnology.com" },
                { "@type": "ListItem", position: 2, name: "Blogs & Guides", item: "https://www.matryxtechnology.com/blogs" },
                { "@type": "ListItem", position: 3, name: "Website SEO Checklist Before Launch", item: "https://www.matryxtechnology.com/website-seo-checklist-before-launch" },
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

export default function WebsiteSeoChecklistBeforeLaunchPage() {
    const whatsappHref =
        "https://wa.me/919137857420?text=Hi%20Nashit%2C%20I%20read%20your%20Pre-Launch%20Website%20SEO%20Checklist%20and%20want%20help%20checking%20our%20new%20site%20before%20go-live.";

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors">
                    <ArrowLeft size={15} />
                    <span>All Blog Guides</span>
                </Link>
                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">guide / website-seo-checklist-before-launch</span>
            </div>

            <header className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-14 bg-white">
                <div className="max-w-[920px] mx-auto">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">SEARCH FOUNDATIONS // LAUNCH QA</div>
                    <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-black mb-6">
                        Pre-Launch Website SEO Checklist: 10 Technical Checks Before Going Live
                    </h1>
                    <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-black/60 mb-8 pb-6 border-b border-black/10">
                        <span className="inline-flex items-center gap-1.5"><User size={14} className="text-[#ff6b00]" /><span>Nashit Ansari · Matryx Technology</span></span>
                        <span className="inline-flex items-center gap-1.5"><Calendar size={14} className="text-[#ff6b00]" /><span>December 2026</span></span>
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} className="text-[#ff6b00]" /><span>6 min read · Pre-launch QA</span></span>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-950">
                        <Image
                            src="/hero-seo-before-launch.svg"
                            alt="Pre-launch website SEO checklist for titles, links and sitemap."
                            width={1200}
                            height={630}
                            priority
                            unoptimized
                            className="w-full h-auto block"
                        />
                    </div>
                </div>
            </header>

            <article className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
                <div className="max-w-[920px] mx-auto space-y-12 text-black/80 leading-relaxed">
                    <BlogAtAGlance
                        summary="Before switching DNS on a new or rebuilt website, verify 10 essentials per Google Search Central guidelines: unique titles & descriptions per page, one clear H1 with logical H2 subheadings, descriptive crawlable internal links, matching canonicals across your live www/apex host (with permanent 308/301 redirects), zero leftover staging noindex or robots.txt blocks, verified XML sitemap, informative image alt text, HTTPS without mixed content, mobile responsiveness, and Day-1 Search Console verification."
                        metrics={[
                            { label: "Total Launch Checks", value: "10 Technical Items" },
                            { label: "#1 Critical Bug", value: "Leftover Noindex / Canonical" },
                            { label: "Standard Reference", value: "Google Search Central" },
                        ]}
                    />

                    <BlogQuickJump />

                    <section id="the-problem" className="scroll-mt-24 space-y-4 text-base sm:text-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Why brand-new websites sit unindexed on Google for weeks
                        </h2>
                        <p>
                            Working through a practical <strong>website SEO checklist before launch</strong> ensures your new business site enters Google cleanly — rather than losing weeks to broken redirects, duplicate titles, or hidden staging blocks. Notice that good pre-launch foundations prepare your site cleanly for search crawlers as explained in Google&apos;s official{" "}
                            <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" className="text-[#ff6b00] underline font-semibold">
                                Search Engine Optimization Starter Guide
                            </a>
                            , though indexing and rankings do not follow a guaranteed schedule.
                        </p>
                        <p className="text-sm sm:text-base text-black/75">
                            If you are replacing an existing domain or redesigning legacy pages, first map URL changes via our{" "}
                            <Link href="/website-redesign-checklist" className="text-[#ff6b00] underline font-semibold">
                                website redesign checklist
                            </Link>
                            , check phone rendering via our{" "}
                            <Link href="/responsive-website-mobile-checklist" className="text-[#ff6b00] underline font-semibold">
                                mobile usability checklist
                            </Link>
                            , and follow up right after launch with our{" "}
                            <Link href="/google-search-console-new-website" className="text-[#ff6b00] underline font-semibold">
                                Google Search Console setup guide
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="data-breakdown" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Pre-launch crawlability data targets (per Google SEO Starter Guide)
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-black/15">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-black text-white">
                                        <th className="p-4 font-bold">Area</th>
                                        <th className="p-4 font-bold">Target Standard</th>
                                        <th className="p-4 font-bold">How to Verify</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {seoPreLaunchTable.map((row) => (
                                        <tr key={row.area} className="border-t border-black/10 bg-white">
                                            <td className="p-4 font-bold text-black">{row.area}</td>
                                            <td className="p-4 text-black/80">{row.target}</td>
                                            <td className="p-4 font-mono text-xs text-[#ff6b00] font-semibold">{row.checkWay}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section id="step-by-step" className="scroll-mt-24 space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Five actionable steps to verify on staging before DNS switch
                        </h2>
                        <div className="space-y-4">
                            {preLaunchSeoItems.map((item) => (
                                <div key={item.num} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold text-[#ff6b00]">{item.num}</span>
                                        <h3 className="text-base sm:text-lg font-bold text-black">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/75 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-black/10 bg-neutral-50">
                            <Image
                                src="/diagram-seo-qa.svg"
                                alt="Pre-launch crawlability check covering per-page metadata, crawlable structure, and indexing gates"
                                width={1200}
                                height={460}
                                unoptimized
                                className="w-full h-auto block"
                            />
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 sm:p-8 space-y-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">
                            Final pre-launch SEO QA checklist
                        </h2>
                        <ul className="space-y-2.5 text-sm sm:text-base text-black/80">
                            {launchQaList.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <Check size={17} className="text-[#ff6b00] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs sm:text-sm text-black/70 pt-1">
                            Also confirm account permissions and sitemap notes on our{" "}
                            <Link href="/website-handover-checklist-india" className="text-[#ff6b00] underline font-semibold">
                                website handover checklist
                            </Link>{" "}
                            and explore our{" "}
                            <Link href="/services/seo-geo" className="text-[#ff6b00] underline font-semibold">
                                SEO &amp; GEO optimization service
                            </Link>
                            .
                        </p>
                    </section>

                    <section id="common-mistakes" className="scroll-mt-24 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            3 common pre-launch SEO mistakes
                        </h2>
                        <div className="space-y-3">
                            {seoMistakes.map((item) => (
                                <div key={item.mistake} className="rounded-xl border border-black/10 bg-neutral-50/70 p-5 space-y-1.5">
                                    <div className="flex items-start gap-2 text-sm sm:text-base font-bold text-black">
                                        <AlertTriangle size={16} className="text-[#ff6b00] shrink-0 mt-1" />
                                        <span>{item.mistake}</span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-black/70 pl-6">{item.example}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <LaunchQaChecklistTool
                        title="Pre-Launch SEO Readiness Scorer"
                        subtitle="Complete all 6 checks before switching DNS to your live domain."
                        items={[
                            { label: "Unique title & meta description on every page" },
                            { label: "Zero staging noindex or robots.txt blocks" },
                            { label: "Canonicals & sitemap match live 200 OK host" },
                            { label: "HTTPS active cleanly with zero mixed content" },
                            { label: "301 redirects mapped if replacing legacy URLs" },
                            { label: "Search Console & XML sitemap queued Day 1" },
                        ]}
                    />

                    <section id="faq" className="scroll-mt-24 space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">Frequently asked questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div key={faq.q} className="rounded-xl border border-black/10 bg-white p-5 sm:p-6 space-y-2">
                                    <h3 className="text-base sm:text-lg font-bold text-black">{faq.q}</h3>
                                    <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-xl border border-black/10 bg-neutral-50/70 p-6 space-y-3">
                        <div className="font-mono text-xs text-[#ff6b00] uppercase font-bold">RELATED READING &amp; OFFICIAL DOCS</div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 text-sm font-semibold">
                            <Link href="/google-search-console-new-website" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Google Search Console Setup →</Link>
                            <Link href="/website-redesign-checklist" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Website Redesign Checklist →</Link>
                            <Link href="/local-seo-small-business-website-india" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Local SEO Basics India →</Link>
                            <Link href="/services/seo-geo" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Matryx SEO &amp; GEO Services →</Link>
                            <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#ff6b00] underline underline-offset-4">Google SEO Starter Guide ↗</a>
                        </div>
                    </section>

                    <BlogLeadCapture
                        bonusTitle="Get Our 10-Point Pre-Launch SEO Verification Sheet"
                        bonusDescription="Get our compact email QA sheet to run right before pushing any new website or redesign live."
                        bonusSummaryText="Pre-Launch SEO Checklist: 1) Unique per-page titles/metas 2) Clear H1/H2 hierarchy 3) Descriptive internal anchors 4) Canonical host match (www vs non-www) 5) Clean robots.txt & sitemap.xml 6) Remove staging noindex 7) Verify SSL & redirects 8) Submit sitemap to Search Console."
                        guideUrl="https://www.matryxtechnology.com/website-seo-checklist-before-launch"
                        whatsappHref={whatsappHref}
                        defaultFocus="SEO & GEO Optimization"
                    />

                    <BlogDisclaimer type="general" />
                    <BlogAuthorBox />
                </div>
            </article>
        </main>
    );
}
