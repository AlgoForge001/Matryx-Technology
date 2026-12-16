import type { MetadataRoute } from "next";
import { servicesList } from "@/data/services";

const BASE_URL = "https://matryxtechnology.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const staticRoutes = [
        { path: "", priority: 1.0, changeFrequency: "weekly" as const },
        { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
        { path: "/blogs", priority: 0.8, changeFrequency: "weekly" as const },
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
