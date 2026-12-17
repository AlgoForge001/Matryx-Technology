import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: [
                    "*",
                    "Googlebot",
                    "Google-Extended",
                    "GPTBot",
                    "OAI-SearchBot",
                    "ChatGPT-User",
                    "PerplexityBot",
                    "ClaudeBot",
                    "anthropic-ai",
                ],
                allow: "/",
                disallow: ["/api/"],
            },
        ],
        sitemap: "https://www.matryxtechnology.com/sitemap.xml",
    };
}
