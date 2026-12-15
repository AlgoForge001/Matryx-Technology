"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { ServiceCard } from "@/components/ui/service-card";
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
        "mailto:matryxtechnology@gmail.com?subject=Custom%20Project%20Idea%20%E2%80%94%20Matryx%20Technology&body=Hi%20Nashit%2C%0A%0AI%20have%20a%20custom%20project%20idea%20or%20topic%20I%27d%20like%20to%20discuss%3A%0A%0A";

    return (
        <section id="services" className="bg-white border-b border-black/10">
            {/* Section Header */}
            <div className="w-full border-b border-black/10 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 bg-white">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                        <div className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider mb-3">
                            02 // SERVICES &amp; CAPABILITIES
                        </div>
                        <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-black">
                            Pick a service to explore
                        </h2>
                    </div>
                    <div className="text-black/60 font-mono text-xs max-w-[300px]">
                        {"// click any card to view service details, workflow & pricing inquiry"}
                    </div>
                </div>
            </div>

            {/* 6 Service Category Cards (2 balanced rows of 3 on desktop) */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 sm:px-10 lg:px-12 py-10 sm:py-12 bg-white">
                {servicesList.map((service) => (
                    <ServiceCard
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        title={service.title}
                        description={service.cardDescription}
                        image={service.cardImage}
                        imageAlt={service.cardImageAlt}
                        badge={`${service.index} // ${service.code}`}
                        tags={service.cardTags}
                        actionLabel="View Service"
                    />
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
