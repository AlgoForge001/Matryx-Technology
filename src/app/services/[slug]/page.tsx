import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Mail } from "lucide-react";
import { getServiceBySlug, servicesList } from "@/data/services";
import { ServiceCard } from "@/components/ui/service-card";

interface ServicePageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return servicesList.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) {
        return { title: "Service Not Found — Matryx Technology" };
    }
    const pageUrl = `https://www.matryxtechnology.com/services/${slug}`;
    return {
        title: service.metaTitle,
        description: service.metaDescription,
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: service.metaTitle,
            description: service.metaDescription,
            url: pageUrl,
            type: "website",
            images: [
                {
                    url: service.ogImage,
                    alt: service.title,
                },
            ],
        },
    };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    const serviceUrl = `https://www.matryxtechnology.com/services/${service.slug}`;
    const serviceJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                name: service.title,
                serviceType: service.title,
                description: service.metaDescription,
                url: serviceUrl,
                provider: {
                    "@id": "https://www.matryxtechnology.com/#organization",
                },
                areaServed: "Worldwide",
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://www.matryxtechnology.com",
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Services",
                        item: "https://www.matryxtechnology.com/#services",
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: service.title,
                        item: serviceUrl,
                    },
                ],
            },
            {
                "@type": "FAQPage",
                mainEntity: service.faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: faq.a,
                    },
                })),
            },
        ],
    };

    const contactHref = `/contact?focus=${encodeURIComponent(service.contactFocus)}`;
    const mailtoHref = `mailto:matryxtechnology@gmail.com?subject=${encodeURIComponent(
        `${service.title} Inquiry — Matryx Technology`
    )}&body=${encodeURIComponent(
        `Hi Nashit,\n\nI'm interested in ${service.title}. Here is what I have in mind:\n\n`
    )}`;

    return (
        <main className="pt-[60px] bg-white min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
            />
            {/* Top Breadcrumb Bar */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-4 flex items-center justify-between gap-4 bg-neutral-50/60">
                <Link
                    href="/#services"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] transition-colors"
                >
                    <ArrowLeft size={15} />
                    <span>Back to All Services</span>
                </Link>

                <span className="font-mono text-xs text-black/50 uppercase tracking-wider">
                    {`services / ${service.slug}`}
                </span>
            </div>

            {/* Hero Split Row */}
            <section className="w-full grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-black/10 border-b border-black/10">
                <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-4">
                            {`${service.index} // ${service.code}`}
                        </div>
                        <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black mb-5">
                            {service.heroHeadline}
                        </h1>
                        <p className="text-base sm:text-lg text-black/75 leading-relaxed max-w-[640px] mb-6">
                            {service.heroDescription}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {service.stack.map((item) => (
                                <span
                                    key={item}
                                    className="px-3 py-1 rounded bg-neutral-100 border border-black/10 font-mono text-xs text-black/80"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                        <Link
                            href={contactHref}
                            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_16px_rgba(255,107,0,0.22)]"
                        >
                            <span>Contact for Pricing &amp; Details</span>
                            <ArrowUpRight
                                size={16}
                                strokeWidth={2.5}
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                        <a
                            href={mailtoHref}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                        >
                            <Mail size={16} />
                            <span>Email Directly</span>
                        </a>
                    </div>
                </div>

                {/* Right Visual */}
                <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] bg-neutral-900 overflow-hidden">
                    <Image
                        src={service.cardImage}
                        alt={service.cardImageAlt}
                        fill
                        priority
                        className="object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 rounded bg-black/80 backdrop-blur-md text-white font-mono text-[11px] tracking-wide border border-white/10">
                        {`.${service.slug}/`}
                    </div>
                </div>
            </section>

            {/* Body Content: 4 Cards for Website Building OR Clean Info Layout for Other Services */}
            {service.websitePoints ? (
                <section className="w-full border-b border-black/10">
                    <div className="px-6 sm:px-10 lg:px-12 py-10 sm:py-12 border-b border-black/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <div className="font-mono text-xs text-black/50 uppercase tracking-wider mb-2">
                                website.options()
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                                Four ways we build websites for clients
                            </h2>
                        </div>
                        <span className="font-mono text-xs text-black/55">
                            {"// click any card to discuss pricing & timeline"}
                        </span>
                    </div>

                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 sm:px-10 lg:px-12 py-10 sm:py-12 bg-white">
                        {service.websitePoints.map((point) => (
                            <ServiceCard
                                key={point.id}
                                href={contactHref}
                                title={point.title}
                                description={point.description}
                                image={point.image}
                                imageAlt={point.imageAlt}
                                badge={point.badge}
                                tags={point.tags}
                                actionLabel="Inquire"
                            />
                        ))}
                    </div>
                </section>
            ) : (
                <section className="w-full grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/10 border-b border-black/10">
                    {/* Left: Overview & What's Included */}
                    <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                        <div>
                            <div className="font-mono text-xs text-black/50 uppercase tracking-wider mb-4">
                                service.overview()
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-5">
                                {service.overviewHeading}
                            </h2>
                            <div className="space-y-4 text-sm sm:text-base text-black/75 leading-relaxed mb-8">
                                {service.overviewParagraphs?.map((para, idx) => (
                                    <p key={idx}>{para}</p>
                                ))}
                            </div>

                            {service.whatWeCover && (
                                <div className="pt-6 border-t border-black/10">
                                    <div className="font-mono text-xs text-black/50 uppercase tracking-wider mb-4">
                                        What We Can Build Around Your Idea
                                    </div>
                                    <ul className="space-y-3">
                                        {service.whatWeCover.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-3 text-sm text-black/85 font-medium"
                                            >
                                                <span className="w-5 h-5 mt-0.5 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] flex items-center justify-center shrink-0">
                                                    <Check size={12} strokeWidth={3} />
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Simple 3-Step Process */}
                    <div className="flex flex-col divide-y divide-black/10 bg-neutral-50/40">
                        <div className="px-6 sm:px-10 py-6 font-mono text-xs text-black/50 uppercase tracking-wider flex items-center justify-between">
                            <span>how.we_work()</span>
                            <span>worldwide remote</span>
                        </div>

                        {service.processSteps?.map((step) => (
                            <div
                                key={step.step}
                                className="p-6 sm:p-10 flex flex-col gap-2 bg-white/70 hover:bg-white transition-colors"
                            >
                                <span className="font-mono text-xs text-[#ff6b00] font-bold">
                                    {`STEP ${step.step}`}
                                </span>
                                <h3 className="text-xl font-bold text-black tracking-tight">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-black/70 leading-relaxed">
                                    {step.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Proof & Delivered Work */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16 border-b border-black/10 bg-neutral-50/40">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                            evidence &amp; engineering proof
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Real Delivery &amp; Architecture in {service.title}
                        </h2>
                    </div>
                    <Link
                        href="/about"
                        className="text-xs sm:text-sm font-semibold text-black/80 hover:text-[#ff6b00] underline underline-offset-4 shrink-0"
                    >
                        View Founder Work &amp; Collaborations →
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                    {service.proofPoints.map((proof) => (
                        <div
                            key={proof.title}
                            className="rounded-xl border border-black/10 bg-white p-6 flex flex-col gap-2.5"
                        >
                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b00]">
                                {proof.category}
                            </span>
                            <h3 className="text-lg font-bold text-black tracking-tight">{proof.title}</h3>
                            <p className="text-sm text-black/70 leading-relaxed">{proof.detail}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Indicative Starting Budgets */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16 border-b border-black/10 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                            india (inr) &amp; global (usd)
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                            Indicative Project Ranges
                        </h2>
                    </div>
                    <span className="font-mono text-xs text-black/55">
                        {"// written scope & fixed milestones before coding"}
                    </span>
                </div>

                <div
                    className={`grid grid-cols-1 ${
                        service.pricingTiers.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                    } gap-4 sm:gap-5`}
                >
                    {service.pricingTiers.map((tier) => (
                        <div
                            key={tier.tier}
                            className="rounded-xl border border-black/15 bg-neutral-50/50 p-6 flex flex-col justify-between gap-4"
                        >
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-black/55 uppercase">
                                    <span>{tier.tier}</span>
                                    <span className="text-[#ff6b00] font-bold">{tier.timeline}</span>
                                </div>
                                <div className="text-2xl font-extrabold text-black tracking-tight">
                                    {tier.inrRange}
                                </div>
                                <div className="font-mono text-xs font-semibold text-black/60">
                                    Global / USD: {tier.usdRange}
                                </div>
                                <p className="text-sm text-black/75 leading-relaxed pt-2">{tier.scope}</p>
                            </div>
                            <Link
                                href={contactHref}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-black hover:text-[#ff6b00] underline underline-offset-4 pt-2"
                            >
                                <span>Request exact quote for this tier</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Related Topic Cluster Guides */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-6 border-b border-black/10 bg-neutral-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                <span className="font-mono text-xs text-black/60 uppercase shrink-0">
                    related guides &amp; checklists:
                </span>
                <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
                    {service.relatedGuides.map((guide) => (
                        <Link
                            key={guide.href}
                            href={guide.href}
                            className="text-black hover:text-[#ff6b00] underline underline-offset-4"
                        >
                            {guide.title} →
                        </Link>
                    ))}
                </div>
            </section>

            {/* Service FAQs */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16 border-b border-black/10 bg-white">
                <div className="mb-8">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                        frequently asked questions
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                        Common Questions About {service.title}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {service.faqs.map((faq) => (
                        <div
                            key={faq.q}
                            className="rounded-xl border border-black/10 bg-neutral-50/60 p-5 sm:p-6 space-y-2"
                        >
                            <h3 className="text-base font-bold text-black">{faq.q}</h3>
                            <p className="text-sm text-black/70 leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom Contact & Pricing Callout */}
            <section className="w-full px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-neutral-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-[680px]">
                    <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2">
                        pricing &amp; scope
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mb-2">
                        Have an idea in mind for {service.title}?
                    </h2>
                    <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                        Every project is scoped based on what you actually need — reach out with your idea and we will share clear pricing, timeline, and next steps within 24 hours.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <Link
                        href={contactHref}
                        className="group inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold transition-colors shadow-[0_4px_20px_rgba(255,107,0,0.25)]"
                    >
                        <span>Contact for Pricing &amp; More Details</span>
                        <ArrowUpRight
                            size={17}
                            strokeWidth={2.5}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                    <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                    >
                        <Mail size={16} />
                        <span>Email Us</span>
                    </a>
                </div>
            </section>
        </main>
    );
}
