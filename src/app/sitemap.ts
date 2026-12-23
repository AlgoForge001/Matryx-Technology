import type { MetadataRoute } from "next";
import { servicesList } from "@/data/services";

const BASE_URL = "https://www.matryxtechnology.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const staticRoutes = [
        { path: "", priority: 1.0, changeFrequency: "weekly" as const },
        { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
        { path: "/web-development-agency-mumbai", priority: 0.95, changeFrequency: "monthly" as const },
        { path: "/blogs", priority: 0.8, changeFrequency: "weekly" as const },
        { path: "/whatsapp-api-pricing-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/asana-vs-monday", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-cost-in-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/ai-automation-cost-in-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/automate-whatsapp-customer-support-with-ai", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/best-ai-model-for-business-automation", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-and-ai-automation-checklist-2027", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/dpdp-act-compliance-small-business-website", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/n8n-vs-make-vs-zapier-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/saas-mvp-development-cost-in-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/automate-website-leads-whatsapp-google-sheets", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-handover-checklist-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-maintenance-cost-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/wordpress-vs-custom-website-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-development-quote-checklist", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/freelancer-vs-agency-website-development", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/small-business-website-pages-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/business-website-development-timeline", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-redesign-checklist", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/landing-page-vs-website", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/responsive-website-mobile-checklist", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-visitors-no-enquiries", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/business-website-contact-options", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/local-seo-small-business-website-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-seo-checklist-before-launch", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/google-search-console-new-website", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-speed-core-web-vitals-checklist", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/domain-hosting-cost-india", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/small-business-website-security-checklist", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/appointment-booking-business-website", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-accessibility-checklist-small-business", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/website-development-brief-template", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/products", priority: 0.6, changeFrequency: "monthly" as const },
        { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
        { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" as const },
        { path: "/your-data", priority: 0.4, changeFrequency: "yearly" as const },
    ];

    const serviceRoutes = servicesList.map((service) => ({
        path: `/services/${service.slug}`,
        priority: 0.85,
        changeFrequency: "monthly" as const,
    }));

    return [...staticRoutes, ...serviceRoutes].map((route) => ({
        url: `${BASE_URL}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
}
