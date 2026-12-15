"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Mail, ChevronDown } from "lucide-react";
import { servicesList } from "@/data/services";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        return () => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        };
    }, []);

    const openServicesMenu = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
        setServicesOpen(true);
    };

    const scheduleCloseServicesMenu = () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
            setServicesOpen(false);
        }, 120);
    };

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        setMobileOpen(false);
        setServicesOpen(false);
        if (pathname === "/" && href.startsWith("/#")) {
            e.preventDefault();
            const hash = href.slice(1);
            const target = document.querySelector(hash);
            if (target) {
                const offset = 65;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: "smooth" });
            }
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 h-[60px] border-b border-black/10 ${
                scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
                    : "bg-white"
            }`}
        >
            {/* Edge-to-edge modular grid occupying 100% of space with 0 gap */}
            <div className="w-full h-full flex items-stretch divide-x divide-black/10">
                {/* 1. Left Corner Logo Cell */}
                <Link
                    href="/"
                    onClick={(e) => handleNavClick(e, "/#home")}
                    className="flex-[1.1] min-w-[110px] max-w-[170px] h-full flex items-center justify-center px-4 sm:px-6 hover:bg-black/[0.02] transition-colors"
                    aria-label="Matryx Technology Home"
                >
                    <Image
                        src="/logo-mark.png"
                        alt="Matryx Technology"
                        width={48}
                        height={50}
                        priority
                        className="h-11 sm:h-12 w-auto object-contain"
                    />
                </Link>

                {/* 2. About */}
                <Link
                    href="/about"
                    onClick={() => setServicesOpen(false)}
                    className={`hidden lg:flex flex-1 h-full items-center justify-center px-4 text-[14px] font-semibold transition-colors tracking-tight text-center ${
                        pathname === "/about"
                            ? "text-[#ff6b00] bg-black/[0.03]"
                            : "text-black/85 hover:text-black hover:bg-black/[0.03]"
                    }`}
                >
                    About
                </Link>

                {/* 3. Services (Hover opens simple redirecting buttons) */}
                <div
                    className="relative hidden lg:flex flex-1 h-full"
                    onMouseEnter={openServicesMenu}
                    onMouseLeave={scheduleCloseServicesMenu}
                >
                    <Link
                        href="/#services"
                        onClick={(e) => handleNavClick(e, "/#services")}
                        aria-expanded={servicesOpen}
                        className={`w-full h-full flex items-center justify-center gap-1.5 px-4 text-[14px] font-semibold transition-colors tracking-tight text-center ${
                            servicesOpen || pathname.startsWith("/services")
                                ? "text-[#ff6b00] bg-black/[0.03]"
                                : "text-black/85 hover:text-black hover:bg-black/[0.03]"
                        }`}
                    >
                        <span>Services</span>
                        <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${
                                servicesOpen ? "rotate-180 text-[#ff6b00]" : "text-black/60"
                            }`}
                        />
                    </Link>

                    {servicesOpen && (
                        <div className="absolute left-0 top-full min-w-[240px] w-max bg-white border border-black/15 border-t-0 shadow-[0_16px_40px_rgba(0,0,0,0.08)] divide-y divide-black/10 z-50">
                            {servicesList.map((service) => (
                                <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    onClick={() => setServicesOpen(false)}
                                    className={`group flex items-center justify-between gap-6 px-5 py-3.5 text-[13px] font-semibold transition-colors ${
                                        pathname === `/services/${service.slug}`
                                            ? "bg-neutral-50 text-[#ff6b00]"
                                            : "text-black/85 hover:bg-neutral-50 hover:text-[#ff6b00]"
                                    }`}
                                >
                                    <span>
                                        {service.slug === "mobile-apps"
                                            ? "Mobile Development"
                                            : service.title}
                                    </span>
                                    <ArrowUpRight
                                        size={14}
                                        className="text-black/35 group-hover:text-[#ff6b00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                                    />
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {/* 4. Products */}
                <Link
                    href="/products"
                    onClick={() => setServicesOpen(false)}
                    className={`hidden lg:flex flex-1 h-full items-center justify-center px-4 text-[14px] font-semibold transition-colors tracking-tight text-center ${
                        pathname === "/products"
                            ? "text-[#ff6b00] bg-black/[0.03]"
                            : "text-black/85 hover:text-black hover:bg-black/[0.03]"
                    }`}
                >
                    Products
                </Link>

                {/* 5. Blogs */}
                <Link
                    href="/blogs"
                    onClick={() => setServicesOpen(false)}
                    className={`hidden lg:flex flex-1 h-full items-center justify-center px-4 text-[14px] font-semibold transition-colors tracking-tight text-center ${
                        pathname === "/blogs"
                            ? "text-[#ff6b00] bg-black/[0.03]"
                            : "text-black/85 hover:text-black hover:bg-black/[0.03]"
                    }`}
                >
                    Blogs
                </Link>

                {/* 6. Contact */}
                <Link
                    href="/contact"
                    onClick={() => setServicesOpen(false)}
                    className={`hidden lg:flex flex-1 h-full items-center justify-center px-4 text-[14px] font-semibold transition-colors tracking-tight text-center ${
                        pathname === "/contact"
                            ? "text-[#ff6b00] bg-black/[0.03]"
                            : "text-black/85 hover:text-black hover:bg-black/[0.03]"
                    }`}
                >
                    Contact
                </Link>

                {/* 7. Secondary Action Cell: Inquire */}
                <Link
                    href="/#contact"
                    onClick={(e) => handleNavClick(e, "/#contact")}
                    className="hidden md:flex flex-1 min-w-[110px] max-w-[145px] h-full items-center justify-center gap-2 px-4 text-[14px] font-semibold text-black/85 hover:text-black hover:bg-black/[0.03] transition-colors tracking-tight"
                >
                    <span>Inquire</span>
                    <Mail size={15} className="text-black/70" />
                </Link>

                {/* 8. Far Right Primary Action Cell: Orange CTA Button */}
                <Link
                    href="/#contact"
                    onClick={(e) => handleNavClick(e, "/#contact")}
                    className="flex-[1.5] min-w-[150px] max-w-[210px] h-full flex items-center justify-center gap-2 px-5 sm:px-6 bg-[#ff6b00] hover:bg-[#e85e00] active:bg-[#d65500] text-white text-[14px] font-bold tracking-tight transition-colors duration-150"
                >
                    <span>Get Started</span>
                    <ArrowUpRight size={17} strokeWidth={2.6} />
                </Link>

                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation menu"
                    className="lg:hidden w-[60px] h-full flex items-center justify-center text-black hover:bg-black/[0.04] transition-colors shrink-0"
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <div
                className={`lg:hidden fixed top-[60px] left-0 w-full bg-white border-b border-black/10 shadow-2xl transition-all duration-300 overflow-y-auto ${
                    mobileOpen ? "max-h-[calc(100vh-60px)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                }`}
            >
                <div className="flex flex-col divide-y divide-black/10">
                    <Link
                        href="/about"
                        onClick={() => setMobileOpen(false)}
                        className="px-6 py-4 text-sm font-semibold text-black/90 hover:bg-black/[0.03] hover:text-[#ff6b00] transition-colors flex items-center justify-between"
                    >
                        <span>About</span>
                        <ArrowUpRight size={15} className="text-black/40" />
                    </Link>

                    {/* Mobile Services Accordion */}
                    <div>
                        <button
                            type="button"
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            className="w-full px-6 py-4 text-sm font-semibold text-black/90 hover:bg-black/[0.03] transition-colors flex items-center justify-between"
                        >
                            <span>Services</span>
                            <ChevronDown
                                size={16}
                                className={`text-black/50 transition-transform duration-200 ${
                                    mobileServicesOpen ? "rotate-180 text-[#ff6b00]" : ""
                                }`}
                            />
                        </button>
                        {mobileServicesOpen && (
                            <div className="bg-neutral-50 border-t border-black/10 divide-y divide-black/10">
                                {servicesList.map((service) => (
                                    <Link
                                        key={service.slug}
                                        href={`/services/${service.slug}`}
                                        onClick={() => setMobileOpen(false)}
                                        className="px-8 py-3 text-xs font-semibold text-black/80 hover:text-[#ff6b00] flex items-center justify-between"
                                    >
                                        <span>{`${service.index} // ${service.title}`}</span>
                                        <ArrowUpRight size={14} className="text-black/40" />
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <Link
                        href="/products"
                        onClick={() => setMobileOpen(false)}
                        className="px-6 py-4 text-sm font-semibold text-black/90 hover:bg-black/[0.03] hover:text-[#ff6b00] transition-colors flex items-center justify-between"
                    >
                        <span>Products</span>
                        <ArrowUpRight size={15} className="text-black/40" />
                    </Link>

                    <Link
                        href="/blogs"
                        onClick={() => setMobileOpen(false)}
                        className="px-6 py-4 text-sm font-semibold text-black/90 hover:bg-black/[0.03] hover:text-[#ff6b00] transition-colors flex items-center justify-between"
                    >
                        <span>Blogs</span>
                        <ArrowUpRight size={15} className="text-black/40" />
                    </Link>

                    <Link
                        href="/contact"
                        onClick={() => setMobileOpen(false)}
                        className="px-6 py-4 text-sm font-semibold text-black/90 hover:bg-black/[0.03] hover:text-[#ff6b00] transition-colors flex items-center justify-between"
                    >
                        <span>Contact</span>
                        <ArrowUpRight size={15} className="text-black/40" />
                    </Link>

                    <div className="p-4 bg-neutral-50 flex flex-col gap-3">
                        <Link
                            href="/#contact"
                            onClick={(e) => handleNavClick(e, "/#contact")}
                            className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#ff6b00] hover:bg-[#e85e00] text-white text-sm font-bold rounded-lg transition-colors"
                        >
                            <span>Get Consultation</span>
                            <ArrowUpRight size={16} strokeWidth={2.6} />
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
