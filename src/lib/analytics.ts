declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

export const GA_MEASUREMENT_ID =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-F6F62SHQ42";

/**
 * Dispatches a safe Google Analytics 4 custom event when gtag is loaded.
 */
export function trackEvent(eventName: string, params: Record<string, unknown> = {}): void {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
        return;
    }
    window.gtag("event", eventName, params);
}
