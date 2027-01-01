import type { MetadataRoute } from "next";
import { servicesList } from "@/data/services";

const BASE_URL = "https://www.matryxtechnology.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes = [
        { path: "", priority: 1.0, changeFrequency: "weekly" as const, lastModified: "2026-12-24" },
        { path: "/about", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-29" },
        { path: "/web-development-agency-mumbai", priority: 0.95, changeFrequency: "monthly" as const, lastModified: "2026-12-29" },
        { path: "/blogs", priority: 0.8, changeFrequency: "weekly" as const, lastModified: "2027-01-01" },
        { path: "/ai-automation-for-small-business", priority: 0.95, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/ai-agents-vs-ai-chatbots", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/how-to-build-a-saas-product", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/mobile-app-development-cost-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/indiamart-lead-automation", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
        { path: "/ai-document-processing-services", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/automate-pdf-invoices-to-tally", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/ai-lead-automation-cost", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/whatsapp-api-pricing-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/asana-vs-monday", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
        { path: "/website-cost-in-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
        { path: "/ai-automation-cost-in-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/automate-whatsapp-customer-support-with-ai", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
        { path: "/best-ai-model-for-business-automation", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
        { path: "/website-and-ai-automation-checklist-2027", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2027-01-01" },
        { path: "/dpdp-act-compliance-small-business-website", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/n8n-vs-make-vs-zapier-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/saas-mvp-development-cost-in-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/automate-website-leads-whatsapp-google-sheets", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-handover-checklist-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-maintenance-cost-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/wordpress-vs-custom-website-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-development-quote-checklist", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/freelancer-vs-agency-website-development", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/small-business-website-pages-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/business-website-development-timeline", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-redesign-checklist", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/landing-page-vs-website", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/responsive-website-mobile-checklist", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
        { path: "/website-visitors-no-enquiries", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/business-website-contact-options", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/local-seo-small-business-website-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-seo-checklist-before-launch", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/google-search-console-new-website", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-speed-core-web-vitals-checklist", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/domain-hosting-cost-india", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/small-business-website-security-checklist", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/appointment-booking-business-website", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-accessibility-checklist-small-business", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/website-development-brief-template", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-18" },
        { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-29" },
        { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const, lastModified: "2026-12-29" },
        { path: "/your-data", priority: 0.4, changeFrequency: "yearly" as const, lastModified: "2026-12-29" },
    ];

    const serviceRoutes = servicesList.map((service) => ({
        path: `/services/${service.slug}`,
        priority: 0.85,
        changeFrequency: "monthly" as const,
        lastModified: "2026-12-26",
    }));

    return [...staticRoutes, ...serviceRoutes].map((route) => ({
        url: `${BASE_URL}${route.path}`,
        lastModified: new Date(`${route.lastModified}T00:00:00Z`),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
}
