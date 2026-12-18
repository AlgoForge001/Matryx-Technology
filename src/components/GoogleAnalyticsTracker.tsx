"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

/**
 * Loads Google Analytics 4 (Measurement ID G-F6F62SHQ42 or NEXT_PUBLIC_GA_MEASUREMENT_ID)
 * and tracks Next.js route changes, service_view, and WhatsApp/email/phone link clicks.
 */
export function GoogleAnalyticsTracker() {
    const pathname = usePathname();
    const prevPathRef = useRef<string | null>(null);

    // Track SPA route navigation pageviews + service_view events
    useEffect(() => {
        if (!pathname) return;

        if (prevPathRef.current !== null && prevPathRef.current !== pathname) {
            if (typeof window.gtag === "function") {
                window.gtag("config", GA_MEASUREMENT_ID, { page_path: pathname });
            }
        }
        prevPathRef.current = pathname;

        if (pathname.startsWith("/services/")) {
            const serviceSlug = pathname.replace("/services/", "");
            trackEvent("service_view", {
                service_slug: serviceSlug,
                page_path: pathname,
            });
        }
    }, [pathname]);

    // Delegated listener for WhatsApp, email, and phone link clicks sitewide
    useEffect(() => {
        const handleDocumentClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const anchor = target?.closest("a");
            if (!anchor) return;

            const href = anchor.getAttribute("href") || "";
            const pagePath = window.location.pathname;

            if (href.startsWith("https://wa.me/") || href.includes("whatsapp.com/")) {
                trackEvent("click_whatsapp", { link_url: href, page_path: pagePath });
            } else if (href.startsWith("mailto:")) {
                trackEvent("click_email", { link_url: href, page_path: pagePath });
            } else if (href.startsWith("tel:")) {
                trackEvent("click_phone", { link_url: href, page_path: pagePath });
            }
        };

        document.addEventListener("click", handleDocumentClick);
        return () => document.removeEventListener("click", handleDocumentClick);
    }, []);

    if (!GA_MEASUREMENT_ID) {
        return null;
    }

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    window.gtag = gtag;
                    gtag('js', new Date());
                    gtag('config', '${GA_MEASUREMENT_ID}');
                `}
            </Script>
        </>
    );
}
