"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { servicesList } from "@/data/services";

export default function Services() {
    const handleCustomFormClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.dispatchEvent(
            new CustomEvent("matryx:select-contact-focus", {
                detail: "Custom Project Idea",
            })
        );
        const contactEl = document.querySelector("#contact");
        if (contactEl) {
            const top = contactEl.getBoundingClientRect().top + window.scrollY - 65;
            window.scrollTo({ top, behavior: "smooth" });
        }
    };

    const customIdeaMailto =
        "mailto:sales@matryxtechnology.com?subject=Custom%20Project%20Idea%20%E2%80%94%20Matryx%20Technology&body=Hi%20Nashit%2C%0A%0AI%20have%20a%20custom%20project%20idea%20or%20topic%20I%27d%20like%20to%20discuss%3A%0A%0A";

    return (
        <section id="services" className="bg-white border-b border-black/10">
            {/* Section Header */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-10 sm:py-12 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-2.5">
                            02 // SERVICES &amp; CAPABILITIES
                        </div>
                        <h2 className="text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            Pick a service to explore
                        </h2>
                    </div>
                    <div className="text-black/60 font-mono text-xs max-w-[300px]">
                        {"// click any card to view service details, workflow & pricing inquiry"}
                    </div>
                </div>
            </div>

            {/* 6 Compact Borderless Notched Service Cards (2 rows of 3 on desktop) */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9 px-6 sm:px-10 lg:px-12 py-9 sm:py-11 bg-white">
                {servicesList.map((service) => (
                    <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b00] focus-visible:ring-offset-4 rounded-[22px]"
                    >
                        {/* Notched Rounded Image Container */}
                        <div className="relative w-full h-[180px] sm:h-[190px] overflow-hidden rounded-[22px] bg-neutral-900">
                            <Image
                                src={service.cardImage}
                                alt={service.cardImageAlt}
                                fill
                                loading="lazy"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />

                            {/* Centered Top Pill Badge */}
                            <span className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md whitespace-nowrap">
                                {`${service.index} // ${service.code}`}
                            </span>

                            {/* Concave Bottom-Right Cutout + Circular Arrow Button */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute right-0 bottom-[62px] w-5 h-5"
                                style={{
                                    background: "radial-gradient(circle at 0 0, transparent 19.5px, #ffffff 20px)",
                                }}
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute right-[62px] bottom-0 w-5 h-5"
                                style={{
                                    background: "radial-gradient(circle at 0 0, transparent 19.5px, #ffffff 20px)",
                                }}
                            />
                            <div className="absolute right-0 bottom-0 w-[62px] h-[62px] rounded-tl-[26px] bg-white flex items-end justify-end">
                                <span className="w-[52px] h-[52px] rounded-full bg-neutral-100 text-black flex items-center justify-center transition-colors duration-200 group-hover:bg-[#ff6b00] group-hover:text-white">
                                    <ArrowUpRight
                                        size={20}
                                        strokeWidth={2.2}
                                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </span>
                            </div>
                        </div>

                        {/* Borderless Content Below Image */}
                        <div className="mt-3.5 px-0.5">
                            <h3 className="text-lg sm:text-[19px] font-extrabold tracking-tight text-black transition-colors group-hover:text-[#ff6b00]">
                                {service.title}
                            </h3>
                            <p className="mt-1.5 text-[13px] sm:text-sm leading-snug text-black/65 line-clamp-2">
                                {service.cardDescription}
                            </p>
                            <ul className="mt-3 flex flex-wrap gap-1.5">
                                {service.cardTags.slice(0, 3).map((tag, i) => (
                                    <li
                                        key={`${service.slug}-${tag}-${i}`}
                                        className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-black/70"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Custom Project Idea CTA Strip */}
            <div className="w-full border-t border-black/10 px-6 sm:px-10 lg:px-12 py-7 sm:py-8 bg-neutral-50/70 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div>
                    <div className="font-mono text-[11px] text-[#ff6b00] uppercase tracking-wider mb-1">
                        custom.idea()
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-black tracking-tight">
                        Have a custom project idea or a different topic in mind?
                    </h3>
                    <p className="text-sm text-black/65 mt-1">
                        Send us your idea directly by email or use the inquiry form — we will reply with how it can be built.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <a
                        href={customIdeaMailto}
                        className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-black hover:bg-[#ff6b00] text-white text-sm font-bold transition-colors"
                    >
                        <Mail size={16} />
                        <span>Email Your Custom Idea</span>
                        <ArrowUpRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </a>
                    <a
                        href="#contact"
                        onClick={handleCustomFormClick}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-black text-sm font-semibold transition-colors"
                    >
                        <span>Use Inquiry Form</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
