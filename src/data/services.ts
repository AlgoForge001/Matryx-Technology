export type ServiceSlug =
    | "websites"
    | "saas"
    | "ai-automation"
    | "mobile-apps"
    | "seo-geo"
    | "social-media";

export interface WebsiteCardPoint {
    id: string;
    badge: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    tags: string[];
}

export interface ServiceDetail {
    slug: ServiceSlug;
    index: string;
    code: string;
    title: string;
    cardDescription: string;
    cardImage: string;
    cardImageAlt: string;
    cardTags: string[];
    metaTitle: string;
    metaDescription: string;
    heroHeadline: string;
    heroDescription: string;
    stack: string[];
    contactFocus: string;
    websitePoints?: WebsiteCardPoint[];
    overviewHeading?: string;
    overviewParagraphs?: string[];
    whatWeCover?: string[];
    processSteps?: { step: string; title: string; detail: string }[];
}

export const servicesList: ServiceDetail[] = [
    {
        slug: "websites",
        index: "01",
        code: "WEB",
        title: "Website Building",
        cardDescription:
            "Business websites, landing pages, custom web portals, and founder portfolios built for speed and clarity.",
        cardImage: "/business.png",
        cardImageAlt: "Website building preview",
        cardTags: ["Business Sites", "Landing Pages", "Portals"],
        metaTitle: "Custom Website Development Services | Matryx Technology",
        metaDescription:
            "Need a fast, modern website? Matryx Technology builds custom, SEO-ready business websites for startups and brands worldwide. Get a free quote.",
        heroHeadline: "Custom Website Development Services for Your Business",
        heroDescription:
            "Whether you need a company site, a focused campaign landing page, a client portal, or a portfolio, we build responsive websites that clearly explain what you offer and bring in inquiries.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CMS Options"],
        contactFocus: "Website Building",
        websitePoints: [
            {
                id: "web-corporate",
                badge: "01 // WEB.BUSINESS",
                title: "Business & Corporate Websites",
                description:
                    "Clean multi-page company websites built to present your services clearly and route inquiries straight to your inbox.",
                image: "/business.png",
                imageAlt: "Business and corporate website interface preview",
                tags: ["Responsive UI", "SEO Ready", "Easy Edits"],
            },
            {
                id: "web-landing",
                badge: "02 // WEB.LANDING",
                title: "Product Launch & Landing Pages",
                description:
                    "Focused campaign and waitlist pages designed around clear messaging, fast loading, and lead capture for ads and outreach.",
                image: "/landing.png",
                imageAlt: "Product launch landing page preview",
                tags: ["Lead Capture", "Analytics", "Fast Load"],
            },
            {
                id: "web-portals",
                badge: "03 // WEB.PORTALS",
                title: "Custom Web Apps & Portals",
                description:
                    "Booking systems, client dashboards, and internal tools built around how your business actually works with user logins.",
                image: "/custom.png",
                imageAlt: "Custom web application and portal preview",
                tags: ["Client Logins", "Dashboards", "Custom Flows"],
            },
            {
                id: "web-identity",
                badge: "04 // WEB.PORTFOLIO",
                title: "Founder & Brand Portfolios",
                description:
                    "Sharp personal brand and agency showcase sites built to highlight your work, case studies, and credibility globally.",
                image: "/portfolio.png",
                imageAlt: "Founder and agency portfolio website preview",
                tags: ["Case Studies", "Clean UI", "Direct Booking"],
            },
        ],
    },
    {
        slug: "saas",
        index: "02",
        code: "SAAS",
        title: "SaaS Products",
        cardDescription:
            "Turn your software idea into a live SaaS product with user accounts, dashboards, and online subscriptions.",
        cardImage: "/saas.jpg",
        cardImageAlt: "SaaS product dashboard preview",
        cardTags: ["Starter MVPs", "Subscriptions", "Dashboards"],
        metaTitle: "SaaS Development Services | Build Your MVP",
        metaDescription:
            "Turn your SaaS idea into a working product. Custom SaaS development for MVPs, dashboards, subscriptions and scalable architecture. Get a quote.",
        heroHeadline: "SaaS Development Services: From Idea to Launch",
        heroDescription:
            "Have a software product idea you want to launch? We help founders and businesses turn rough ideas into real, working SaaS web apps — with clean dashboards, user accounts, and online payments.",
        stack: ["Next.js", "PostgreSQL", "Stripe / Razorpay", "User Auth", "REST APIs"],
        contactFocus: "SaaS Product / MVP",
        overviewHeading: "From your idea to a live software product",
        overviewParagraphs: [
            "Every SaaS product starts with one clear problem you want to solve for your customers. Instead of overbuilding complicated features on day one, we scope a clean, practical version you can launch, test with real users, and grow over time.",
            "Whether you are building an internal team tool, a client portal, or a subscription product for customers worldwide, you work directly with the developer building your frontend, backend, database, and payment setup.",
        ],
        whatWeCover: [
            "Starter MVP built around your exact product idea and user flow",
            "User signup, login, team accounts, and clean customer dashboards",
            "Monthly or yearly subscription plans with Stripe or Razorpay",
            "Connecting emails, webhooks, spreadsheets, or simple AI features",
        ],
        processSteps: [
            {
                step: "01",
                title: "Share Your Idea",
                detail: "Tell us what problem your SaaS solves and who it is for — even a rough sketch or note is enough.",
            },
            {
                step: "02",
                title: "Scope & Build",
                detail: "We agree on clear milestones, design the screens, and build the app with regular live previews.",
            },
            {
                step: "03",
                title: "Launch & Support",
                detail: "We deploy your product live with full source code ownership and support as your first users join.",
            },
        ],
    },
    {
        slug: "ai-automation",
        index: "03",
        code: "AI",
        title: "AI Automation",
        cardDescription:
            "Everyday time-saving automations connecting your forms, WhatsApp, email, PDFs, and Google Sheets.",
        cardImage: "/ai-automation.jpg",
        cardImageAlt: "AI automation workflow preview",
        cardTags: ["Lead Replies", "Sheets Sync", "Chatbots"],
        metaTitle: "AI Automation Services | Automate Your Business",
        metaDescription:
            "Save hours every week with AI workflow automation, custom chatbots and AI agents using n8n, Make and Zapier. Book a free consultation.",
        heroHeadline: "AI Automation Services to Automate Your Business",
        heroDescription:
            "Stop spending hours copying data between forms, WhatsApp, PDFs, emails, and spreadsheets. We build practical automations around the tools you already use so repetitive tasks run on autopilot.",
        stack: ["n8n / Make", "OpenAI / ChatGPT", "Google Sheets", "WhatsApp / Email", "Slack / Notion"],
        contactFocus: "AI Automation",
        overviewHeading: "Tell us what repetitive work slows you down",
        overviewParagraphs: [
            "You do not need complicated enterprise AI to get real value. Most founders, agencies, and small businesses save the most time by automating simple daily work — like replying to website leads, organizing PDF invoices into Sheets, answering common FAQ messages, or booking calls on WhatsApp.",
            "Tell us how your current process works step by step, and we will build a clean, reliable automation using tools like n8n, Make, Zapier, and OpenAI — with simple controls so you stay in charge.",
        ],
        whatWeCover: [
            "Auto-saving website leads into Google Sheets / CRM with instant replies",
            "Reading PDFs, invoices, and forms cleanly into Excel or Google Sheets",
            "Smart FAQ chatbots for your website or WhatsApp synced with your calendar",
            "Daily sales/lead summary reports and post-order review follow-ups",
        ],
        processSteps: [
            {
                step: "01",
                title: "Explain Your Workflow",
                detail: "Walk us through the manual task or repetitive copy-paste work you want off your plate.",
            },
            {
                step: "02",
                title: "Connect & Automate",
                detail: "We wire your existing apps together with AI steps, test edge cases, and verify the output.",
            },
            {
                step: "03",
                title: "Run on Autopilot",
                detail: "Your workflow runs smoothly in the background with clear alerts and easy handover docs.",
            },
        ],
    },
    {
        slug: "mobile-apps",
        index: "04",
        code: "MOBILE",
        title: "Mobile App Building",
        cardDescription:
            "Custom Android (Kotlin), Flutter, and React Native mobile apps built cleanly for Play Store & App Store.",
        cardImage: "/mobile-flutter.jpg",
        cardImageAlt: "Mobile app building preview",
        cardTags: ["Android Kotlin", "Flutter", "React Native"],
        metaTitle: "Mobile App Development Services | iOS & Android",
        metaDescription:
            "Build your iOS and Android app from MVP to launch with Matryx Technology. Native Kotlin, Flutter and React Native. Book a free consultation.",
        heroHeadline: "Mobile App Development for iOS and Android",
        heroDescription:
            "Whether you want a native Android app in Kotlin or a cross-platform Android and iOS app using Flutter or React Native, we build fast, reliable mobile apps tailored to your idea.",
        stack: ["Android (Kotlin)", "Jetpack Compose", "Flutter", "React Native", "Firebase / REST APIs"],
        contactFocus: "Mobile App (Android / Flutter / RN)",
        overviewHeading: "Pick the right mobile stack for your idea and budget",
        overviewParagraphs: [
            "If you are targeting Android-first users or need deep device capabilities, native Kotlin with Jetpack Compose delivers crisp speed and reliability. If you want both Android and iOS from one codebase to launch faster and keep costs efficient, Flutter or React Native is ideal.",
            "We handle UI design, backend & API integration, login flows, push notifications, and help you publish cleanly on Google Play Store and Apple App Store.",
        ],
        whatWeCover: [
            "Native Android app development using Kotlin & Jetpack Compose",
            "Cross-platform iOS & Android apps using Flutter or React Native",
            "User logins, real-time data sync, push notifications & payments",
            "Play Store & App Store preparation, testing, and ongoing updates",
        ],
        processSteps: [
            {
                step: "01",
                title: "Discuss App Idea & Platform",
                detail: "Share your app concept and we help choose Kotlin, Flutter, or React Native based on your goals.",
            },
            {
                step: "02",
                title: "Design & Build Screens",
                detail: "We build clean mobile screens, connect your APIs/database, and share test builds on your phone.",
            },
            {
                step: "03",
                title: "Store Launch",
                detail: "We polish performance, configure notifications, and guide you through Play Store / App Store release.",
            },
        ],
    },
    {
        slug: "seo-geo",
        index: "05",
        code: "SEO & GEO",
        title: "SEO & GEO",
        cardDescription:
            "Get found on Google Search (SEO) and inside AI tools like ChatGPT & Perplexity (GEO).",
        cardImage: "/seo-geo.svg",
        cardImageAlt: "SEO and GEO search visibility preview",
        cardTags: ["Google SEO", "AI Search (GEO)", "Local Reach"],
        metaTitle: "SEO & GEO Services | Rank on Google & AI Search",
        metaDescription:
            "Get found on Google, ChatGPT and Perplexity. Strategic SEO and generative engine optimization for businesses worldwide. Book a free audit.",
        heroHeadline: "SEO & GEO Services to Rank on Google and AI Search",
        heroDescription:
            "Building a great website is only half the job — people also need to find you. We improve your Google Search rankings (SEO) and optimize your site so AI assistants like ChatGPT, Perplexity, and Google AI Overviews recommend your business (GEO).",
        stack: ["Technical SEO", "GEO / llms.txt", "Schema / JSON-LD", "Google Search Console", "Local SEO"],
        contactFocus: "SEO & GEO Optimization",
        overviewHeading: "Search optimization for both Google and modern AI assistants",
        overviewParagraphs: [
            "Traditional SEO helps your pages rank on Google when buyers search for your services — by fixing site speed, page structure, keywords, sitemaps, and local Google Business listings.",
            "GEO (Generative Engine Optimization) prepares your website for the new way people search: asking ChatGPT, Perplexity, and Gemini for recommendations. Using structured schema markup, clear FAQ answers, and llms.txt, we make it easy for AI search tools to read and cite your business accurately.",
        ],
        whatWeCover: [
            "Technical SEO fixes: site speed, indexing, sitemaps & clean meta tags",
            "GEO setup: structured JSON-LD schema, clear FAQs & llms.txt for AI search",
            "On-page keyword structure for your key service & landing pages",
            "Local & global geo-targeted SEO including Google Business setup",
        ],
        processSteps: [
            {
                step: "01",
                title: "Audit Your Website",
                detail: "We check your current speed, Google indexing, keywords, and how AI search tools see your brand.",
            },
            {
                step: "02",
                title: "Fix & Optimize",
                detail: "We implement technical fixes, clean headings, schema markup, llms.txt, and local/geo pages.",
            },
            {
                step: "03",
                title: "Track Growth",
                detail: "We connect Search Console & analytics so you can clearly see impressions, clicks, and inquiries.",
            },
        ],
    },
    {
        slug: "social-media",
        index: "06",
        code: "SOCIAL",
        title: "Social Media Management",
        cardDescription:
            "YouTube channel handling, social media video shooting, Reels & Shorts editing, and complete Instagram & Facebook account management.",
        cardImage: "/social-media.svg",
        cardImageAlt: "Social media management for YouTube, Instagram, and Facebook",
        cardTags: ["YouTube", "Video Shooting", "FB & Insta"],
        metaTitle: "Social Media Management & Video Shooting | Matryx Technology",
        metaDescription:
            "Full social media management for YouTube, Instagram and Facebook — video shooting, Reels & Shorts editing, content calendars and account handling.",
        heroHeadline: "Social Media Management, Video Shooting & Account Handling",
        heroDescription:
            "Consistent content builds trust before a customer ever messages you. From planning and shooting social media videos to managing your YouTube, Instagram, and Facebook accounts daily, we handle the full workflow.",
        stack: [
            "YouTube",
            "Instagram Reels",
            "Facebook",
            "Video Shooting",
            "Editing & Thumbnails",
            "Content Calendar",
        ],
        contactFocus: "Social Media Management",
        overviewHeading: "End-to-end content production and account handling",
        overviewParagraphs: [
            "Most business owners know they need consistent Reels, YouTube videos, and Facebook updates, but running shoots, editing, writing captions, designing thumbnails, and posting on schedule eats up hours every week.",
            "We take over the entire process — from video shooting and clean editing to full account handling across YouTube, Instagram, and Facebook — keeping your brand active, sharp, and aligned with your business goals.",
        ],
        whatWeCover: [
            "YouTube channel handling: full-length videos, YouTube Shorts, SEO titles, descriptions & thumbnails",
            "Social media video shooting, framing, scripting, and crisp editing for Reels & Shorts",
            "Instagram & Facebook account handling: consistent posting, captions, hashtags & profile optimization",
            "Monthly content planning, comment/inbox hygiene, and steady audience growth tracking",
        ],
        processSteps: [
            {
                step: "01",
                title: "Content Plan & Scripting",
                detail: "We map out monthly video topics, hooks, and post ideas tailored to your business and audience.",
            },
            {
                step: "02",
                title: "Video Shooting & Editing",
                detail: "We handle video shooting, clean cuts, captions, thumbnails, and platform-ready formatting.",
            },
            {
                step: "03",
                title: "Account Handling & Publishing",
                detail: "We publish consistently across YouTube, Instagram, and Facebook, keeping your pages active and organized.",
            },
        ],
    },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
    return servicesList.find((s) => s.slug === slug);
}
