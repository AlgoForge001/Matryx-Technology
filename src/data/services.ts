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

export interface ServiceProofPoint {
    category: string;
    title: string;
    detail: string;
}

export interface ServicePricingTier {
    tier: string;
    inrRange: string;
    usdRange: string;
    timeline: string;
    scope: string;
}

export interface ServiceRelatedGuide {
    title: string;
    href: string;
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
    ogImage: string;
    heroHeadline: string;
    heroDescription: string;
    stack: string[];
    contactFocus: string;
    proofPoints: ServiceProofPoint[];
    pricingTiers: ServicePricingTier[];
    relatedGuides: ServiceRelatedGuide[];
    faqs: { q: string; a: string }[];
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
        cardImage: "/business.jpg",
        cardImageAlt: "Website building preview",
        cardTags: ["Business Sites", "Landing Pages", "Portals"],
        metaTitle: "Custom Website Development Services | Matryx Technology",
        metaDescription:
            "Need a fast, modern website? Matryx Technology builds custom, SEO-ready business websites for startups and brands worldwide. Get a free quote.",
        ogImage: "/business.jpg",
        heroHeadline: "Custom Website Development Services for Your Business",
        heroDescription:
            "Whether you need a company site, a focused campaign landing page, a client portal, or a portfolio, we build responsive websites that clearly explain what you offer and bring in inquiries.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CMS Options"],
        contactFocus: "Website Building",
        proofPoints: [
            {
                category: "EDUCATION // DELIVERED WORK",
                title: "Schools & Educational Websites",
                detail: "Structured admission info pages, clear enquiry navigation, and mobile-first layouts built for parents and students.",
            },
            {
                category: "PROFESSIONAL SERVICES // DELIVERED WORK",
                title: "Chartered Accountants & Doctors",
                detail: "Trust-focused websites for CA practices and medical clinics highlighting compliance services, treatments, and appointment enquiry flows.",
            },
            {
                category: "PARTNER DELIVERY",
                title: "Techinnosphere & DigitalMediaBombay",
                detail: "Collaborated with digital and engineering teams on conversion-ready business websites and responsive campaign builds.",
            },
        ],
        pricingTiers: [
            {
                tier: "Starter / Landing Page",
                inrRange: "₹8,000 – ₹25,000",
                usdRange: "$150 – $400",
                timeline: "5 – 10 days",
                scope: "1–5 focused pages, responsive UI, contact form + WhatsApp integration, baseline SEO setup.",
            },
            {
                tier: "Business Website",
                inrRange: "₹20,000 – ₹60,000",
                usdRange: "$350 – $950",
                timeline: "2 – 3 weeks",
                scope: "Multi-page service architecture, custom Next.js or CMS setup, speed optimization, Schema & Search Console ready.",
            },
            {
                tier: "Custom Portal / Web App",
                inrRange: "₹60,000 – ₹1,50,000+",
                usdRange: "$1,000 – $2,500+",
                timeline: "3 – 6 weeks",
                scope: "User logins, client/staff dashboards, custom booking workflows, payment gateways, and API sync.",
            },
        ],
        relatedGuides: [
            { title: "Website Development Cost in India (2027 Guide)", href: "/website-cost-in-india" },
            { title: "Website Maintenance Cost & Charges in India", href: "/website-maintenance-cost-india" },
            { title: "Domain & Hosting Cost Per Year in India", href: "/domain-hosting-cost-india" },
            { title: "WordPress vs Custom Website", href: "/wordpress-vs-custom-website-india" },
            { title: "Landing Page vs Full Website", href: "/landing-page-vs-website" },
            { title: "Appointment Booking on Your Website", href: "/appointment-booking-business-website" },
            { title: "Website Security Checklist", href: "/small-business-website-security-checklist" },
            { title: "Website Accessibility Basics Checklist", href: "/website-accessibility-checklist-small-business" },
            { title: "Website Quote Checklist", href: "/website-development-quote-checklist" },
            { title: "Website Handover Checklist", href: "/website-handover-checklist-india" },
        ],
        websitePoints: [
            {
                id: "web-corporate",
                badge: "01 // WEB.BUSINESS",
                title: "Business & Corporate Websites",
                description:
                    "Clean multi-page company websites built to present your services clearly and route inquiries straight to your inbox.",
                image: "/business.jpg",
                imageAlt: "Business and corporate website interface preview",
                tags: ["Responsive UI", "SEO Ready", "Easy Edits"],
            },
            {
                id: "web-landing",
                badge: "02 // WEB.LANDING",
                title: "Product Launch & Landing Pages",
                description:
                    "Focused campaign and waitlist pages designed around clear messaging, fast loading, and lead capture for ads and outreach.",
                image: "/landing.jpg",
                imageAlt: "Product launch landing page preview",
                tags: ["Lead Capture", "Analytics", "Fast Load"],
            },
            {
                id: "web-portals",
                badge: "03 // WEB.PORTALS",
                title: "Custom Web Apps & Portals",
                description:
                    "Booking systems, client dashboards, and internal tools built around how your business actually works with user logins.",
                image: "/custom.jpg",
                imageAlt: "Custom web application and portal preview",
                tags: ["Client Logins", "Dashboards", "Custom Flows"],
            },
            {
                id: "web-identity",
                badge: "04 // WEB.PORTFOLIO",
                title: "Founder & Brand Portfolios",
                description:
                    "Sharp personal brand and agency showcase sites built to highlight your work, case studies, and credibility globally.",
                image: "/portfolio.jpg",
                imageAlt: "Founder and agency portfolio website preview",
                tags: ["Case Studies", "Clean UI", "Direct Booking"],
            },
        ],
        faqs: [
            {
                q: "How much does a custom website cost at Matryx Technology?",
                a: "Basic 1–5 page sites start around ₹8,000–₹25,000, multi-page business websites typically range from ₹20,000–₹60,000, and custom-coded portals or e-commerce builds vary by features. Every project gets a written scope and quote within 24 hours.",
            },
            {
                q: "How long does it take to design and launch a business website?",
                a: "Focused landing pages and portfolio sites usually go live in 5 to 10 days. Multi-page corporate websites and custom web portals take 2 to 4 weeks depending on content readiness and integrations.",
            },
            {
                q: "Do we get full ownership of our website source code and domain?",
                a: "Yes. You own 100% of your Git repository, source code, domain, and hosting accounts from day one — with zero agency lock-in.",
            },
            {
                q: "Are websites built mobile-friendly and SEO-ready out of the box?",
                a: "Yes. Every site includes responsive mobile layouts, clean headings, OpenGraph tags, sitemap.xml, robots.txt, and fast Next.js performance.",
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
        ogImage: "/saas.jpg",
        heroHeadline: "SaaS Development Services: From Idea to Launch",
        heroDescription:
            "Have a software product idea you want to launch? We help founders and businesses turn rough ideas into real, working SaaS web apps — with clean dashboards, user accounts, and online payments.",
        stack: ["Next.js", "PostgreSQL", "Stripe / Razorpay", "User Auth", "REST APIs"],
        contactFocus: "SaaS Product / MVP",
        proofPoints: [
            {
                category: "SAAS PRODUCT // DELIVERED WORK",
                title: "Car Services SaaS Platform",
                detail: "Built a SaaS workflow application tailored for automotive service operations, customer bookings, and internal management.",
            },
            {
                category: "ARCHITECTURE // PRODUCTION STACK",
                title: "Auth, Dashboards & Billing",
                detail: "Production Next.js + TypeScript + PostgreSQL architectures engineered with role-based logins and Stripe / Razorpay subscriptions.",
            },
            {
                category: "DIRECT OWNERSHIP",
                title: "Full Git & Cloud Control",
                detail: "Clean documentation, environment setup, and complete intellectual property ownership inside your organization's accounts.",
            },
        ],
        pricingTiers: [
            {
                tier: "Interactive Prototype / Validation MVP",
                inrRange: "₹60,000 – ₹1,50,000",
                usdRange: "$900 – $2,200",
                timeline: "3 – 4 weeks",
                scope: "Core user flow, authentication, database schema, primary dashboard, and production deployment.",
            },
            {
                tier: "Revenue-Ready SaaS MVP",
                inrRange: "₹1,50,000 – ₹3,50,000",
                usdRange: "$2,200 – $4,800",
                timeline: "4 – 7 weeks",
                scope: "Multi-screen customer + admin portal, Stripe or Razorpay subscriptions, webhooks, email alerts, and API integrations.",
            },
            {
                tier: "Custom SaaS Expansion",
                inrRange: "Custom Milestone",
                usdRange: "Custom Milestone",
                timeline: "Ongoing sprints",
                scope: "Multi-tenant permissions, AI workflow features, analytics exports, and companion mobile APIs.",
            },
        ],
        relatedGuides: [
            { title: "How to Build a SaaS Product From Scratch", href: "/how-to-build-a-saas-product" },
            { title: "SaaS MVP Development Cost in India", href: "/saas-mvp-development-cost-in-india" },
            { title: "Asana vs monday.com Real Seat Cost", href: "/asana-vs-monday" },
            { title: "WordPress vs Custom Web App", href: "/wordpress-vs-custom-website-india" },
            { title: "DPDP Act Compliance for Web Apps", href: "/dpdp-act-compliance-small-business-website" },
        ],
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
        faqs: [
            {
                q: "How quickly can you build and launch a SaaS MVP?",
                a: "A focused starter MVP with user login, core workflow screens, database, and Stripe or Razorpay billing usually launches in 3 to 6 weeks.",
            },
            {
                q: "What tech stack do you use for SaaS products?",
                a: "We typically build SaaS products with Next.js, TypeScript, Tailwind CSS, PostgreSQL, REST/webhook APIs, and Stripe or Razorpay subscriptions.",
            },
            {
                q: "Can you build custom SaaS platforms for specific industries?",
                a: "Yes — we have already built custom SaaS tooling such as our Car Services SaaS platform, internal booking portals, and client dashboards tailored to real operational workflows.",
            },
            {
                q: "Do I keep full intellectual property and source code ownership?",
                a: "Yes. All repository code, database schemas, and cloud infrastructure remain completely in your organization's accounts.",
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
        metaTitle: "AI Automation Agency India | Workflows, Bots & Agents",
        metaDescription:
            "Partner with an AI automation agency in India serving clients worldwide. Save hours with n8n, Make, Zapier, WhatsApp bots & custom AI agents.",
        ogImage: "/ai-automation.jpg",
        heroHeadline: "AI Automation Agency in India for Businesses Worldwide",
        heroDescription:
            "Stop spending hours copying data between forms, WhatsApp, PDFs, emails, and spreadsheets. We build practical automations around the tools you already use so repetitive tasks run on autopilot.",
        stack: ["n8n / Make", "OpenAI / ChatGPT", "Google Sheets", "WhatsApp / Email", "Slack / Notion"],
        contactFocus: "AI Automation",
        proofPoints: [
            {
                category: "LEAD OPS // LIVE ARCHITECTURE",
                title: "Website Leads → Google Sheets & Email",
                detail: "Built reliable Next.js API + Google Sheets + branded Gmail auto-reply pipelines capturing DPDP consent timestamps.",
            },
            {
                category: "ORCHESTRATION // N8N & MAKE",
                title: "Cost-Controlled Multi-Step Workflows",
                detail: "Designed flat-cost n8n VPS and Make scenarios replacing bloated per-task Zapier bills across intake, routing, and notifications.",
            },
            {
                category: "WHATSAPP & AI SUPPORT",
                title: "WhatsApp Qualification & FAQ Routing",
                detail: "Structured human-handoff guardrails, calendar links, and tiered OpenAI/Claude routing to control token costs.",
            },
        ],
        pricingTiers: [
            {
                tier: "Single Workflow Automation",
                inrRange: "₹10,000 – ₹25,000",
                usdRange: "$150 – $350",
                timeline: "3 – 7 days",
                scope: "Connect 2–4 apps (website form, Google Sheets, email, Slack, or CRM) with error notifications.",
            },
            {
                tier: "WhatsApp + AI Support Agent",
                inrRange: "₹25,000 – ₹75,000",
                usdRange: "$350 – $950",
                timeline: "1 – 3 weeks",
                scope: "WhatsApp Business API setup, FAQ/lead qualification bot, human handoff triggers, and booking/CRM sync.",
            },
            {
                tier: "Full Ops & n8n Infrastructure",
                inrRange: "₹75,000+",
                usdRange: "$1,000+",
                timeline: "2 – 4 weeks",
                scope: "Private n8n VPS deployment, multi-workflow PDF/invoice extraction, reporting pipelines, and staff handover.",
            },
        ],
        relatedGuides: [
            { title: "AI Automation for Small Business (Complete Guide)", href: "/ai-automation-for-small-business" },
            { title: "AI Agents vs AI Chatbots (2027 Comparison)", href: "/ai-agents-vs-ai-chatbots" },
            { title: "IndiaMART Lead & Quotation Automation", href: "/indiamart-lead-automation" },
            { title: "AI Document Processing Services", href: "/ai-document-processing-services" },
            { title: "Automate PDF Invoices to TallyPrime", href: "/automate-pdf-invoices-to-tally" },
            { title: "AI Lead Automation Cost (2027 Guide)", href: "/ai-lead-automation-cost" },
            { title: "AI Automation Cost in India (2027)", href: "/ai-automation-cost-in-india" },
            { title: "n8n vs Make vs Zapier Cost Breakdown", href: "/n8n-vs-make-vs-zapier-india" },
            { title: "Automate WhatsApp Customer Support with AI", href: "/automate-whatsapp-customer-support-with-ai" },
            { title: "WhatsApp API Pricing in India (2027 Calculator)", href: "/whatsapp-api-pricing-india" },
            { title: "Automate Website Leads to WhatsApp & Sheets", href: "/automate-website-leads-whatsapp-google-sheets" },
            { title: "Best AI Model for Business Automation", href: "/best-ai-model-for-business-automation" },
            { title: "Asana vs monday.com Real Seat Cost", href: "/asana-vs-monday" },
        ],
        overviewHeading: "Tell us what repetitive work slows you down",
        overviewParagraphs: [
            "You do not need complicated enterprise AI to get real value. As an independent AI automation agency in India serving businesses worldwide, we help founders save hours every week on daily work — like routing website leads to Google Sheets, organizing PDF invoices, answering common FAQ messages, or sending WhatsApp team alerts.",
            "Tell us how your current process works step by step, and we will build a clean, reliable workflow using n8n, Make, Zapier, and OpenAI (only where AI genuinely helps) — with error alerts and clear controls so you stay in charge.",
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
        faqs: [
            {
                q: "What business workflows can we automate first with AI?",
                a: "Most teams start with instant WhatsApp and contact-form lead replies, syncing leads into Google Sheets or CRM, extracting data from PDF invoices, appointment reminders, and 24/7 FAQ chatbots.",
            },
            {
                q: "How much does AI or WhatsApp automation cost in India?",
                a: "Simple workflow automations start around ₹10,000–₹25,000 setup, while official WhatsApp API chatbots with CRM & booking sync typically range from ₹25,000–₹75,000 plus affordable monthly API/hosting costs.",
            },
            {
                q: "Which tools do you use to build automations?",
                a: "Depending on your budget and privacy needs, we connect n8n, Make, Zapier, official WhatsApp Business API, OpenAI GPT or Claude APIs, Google Sheets, and webhooks.",
            },
            {
                q: "Can a human team member take over from the AI chatbot anytime?",
                a: "Yes. Every customer-facing bot includes clean human handoff triggers when a buyer asks for pricing negotiation, urgent help, or custom requests.",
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
        ogImage: "/mobile-flutter.jpg",
        heroHeadline: "Mobile App Development for iOS and Android",
        heroDescription:
            "Whether you want a native Android app in Kotlin or a cross-platform Android and iOS app using Flutter or React Native, we build fast, reliable mobile apps tailored to your idea.",
        stack: ["Android (Kotlin)", "Jetpack Compose", "Flutter", "React Native", "Firebase / REST APIs"],
        contactFocus: "Mobile App (Android / Flutter / RN)",
        proofPoints: [
            {
                category: "NATIVE ANDROID // KOTLIN",
                title: "Kotlin & Jetpack Compose Apps",
                detail: "Clean native Android experiences built for fast startup, reliable offline handling, and modern Material UI.",
            },
            {
                category: "CROSS-PLATFORM // FLUTTER & RN",
                title: "Shared iOS + Android Codebases",
                detail: "Single-codebase mobile applications connecting cleanly to REST APIs, Firebase auth, push alerts, and Razorpay/Stripe.",
            },
            {
                category: "END-TO-END LAUNCH",
                title: "Store Readiness & API Sync",
                detail: "Guided testing builds, store metadata preparation, privacy disclosures, and Play Store / App Store submission support.",
            },
        ],
        pricingTiers: [
            {
                tier: "Focused Utility / Companion App",
                inrRange: "₹45,000 – ₹1,20,000",
                usdRange: "$650 – $1,600",
                timeline: "3 – 5 weeks",
                scope: "Clean 5–10 screen mobile app connected to existing backend/Firebase with login and push notifications.",
            },
            {
                tier: "Cross-Platform MVP (Android + iOS)",
                inrRange: "₹1,20,000 – ₹2,80,000",
                usdRange: "$1,600 – $3,800",
                timeline: "5 – 8 weeks",
                scope: "Flutter or React Native app + backend API, user accounts, bookings or payments, and store release prep.",
            },
            {
                tier: "Custom Kotlin / Full Product Suite",
                inrRange: "Custom Milestone",
                usdRange: "Custom Milestone",
                timeline: "6+ weeks",
                scope: "Dedicated native Kotlin Android build or multi-role mobile ecosystem with companion web admin.",
            },
        ],
        relatedGuides: [
            { title: "Mobile App Development Cost in India (2027)", href: "/mobile-app-development-cost-india" },
            { title: "SaaS MVP Development Cost Guide", href: "/saas-mvp-development-cost-in-india" },
            { title: "Project Brief Scoping Template", href: "/website-development-brief-template" },
            { title: "DPDP Act Consent & Privacy Rules", href: "/dpdp-act-compliance-small-business-website" },
        ],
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
        faqs: [
            {
                q: "Should I build my mobile app with Kotlin, Flutter, or React Native?",
                a: "Choose native Android (Kotlin & Jetpack Compose) for maximum Android hardware performance, or Flutter / React Native if you want one codebase shipping cleanly to both Android and iOS on a leaner budget.",
            },
            {
                q: "Do you help publish the app to Google Play Store and Apple App Store?",
                a: "Yes. We assist with store screenshots, bundle preparation, Firebase notifications, privacy metadata, and submission checks for both stores.",
            },
            {
                q: "Can the mobile app connect to our existing website or SaaS backend?",
                a: "Yes. We connect mobile apps directly to REST APIs, PostgreSQL backends, Firebase, and payment gateways like Razorpay or Stripe.",
            },
            {
                q: "How long does mobile app MVP development take?",
                a: "Most focused mobile MVPs take 4 to 8 weeks from UI wireframes to Play Store / TestFlight beta testing.",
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
        metaTitle: "Generative Engine Optimization Services & SEO | Matryx",
        metaDescription:
            "Rank on Google, ChatGPT and Perplexity with technical SEO and generative engine optimization services for India and global businesses.",
        ogImage: "/landing.jpg",
        heroHeadline: "SEO & Generative Engine Optimization Services (GEO)",
        heroDescription:
            "Building a great website is only half the job — people also need to find you. We improve your Google Search rankings (SEO) and optimize your site so AI assistants like ChatGPT, Perplexity, and Google AI Overviews recommend your business (GEO).",
        stack: ["Technical SEO", "GEO / llms.txt", "Schema / JSON-LD", "Google Search Console", "Local SEO"],
        contactFocus: "SEO & GEO Optimization",
        proofPoints: [
            {
                category: "TECHNICAL SEO // LIVE IMPLEMENTATION",
                title: "Canonical, Sitemap & Core Web Vitals",
                detail: "Hands-on technical engineering across XML sitemaps, robots.txt, canonical hygiene, and Next.js rendering performance.",
            },
            {
                category: "AI DISCOVERY // GEO STACK",
                title: "Schema.org + llms.txt + FAQ Architecture",
                detail: "Structured Organization, Service, Article, and FAQPage JSON-LD paired with machine-readable llms.txt entity summaries.",
            },
            {
                category: "LOCAL VISIBILITY",
                title: "Google Business Profile Alignment",
                detail: "Clean NAP/domain synchronization linking regional Mumbai/India service proof with honest Google Business Profile optimization.",
            },
        ],
        pricingTiers: [
            {
                tier: "One-Time SEO & GEO Audit + Fixes",
                inrRange: "₹12,000 – ₹30,000",
                usdRange: "$180 – $450",
                timeline: "5 – 10 days",
                scope: "Full indexing, canonical, speed, Schema/JSON-LD, llms.txt, Search Console, and GA4 conversion setup.",
            },
            {
                tier: "Growth SEO + Cluster Content Setup",
                inrRange: "₹25,000 – ₹55,000 / mo",
                usdRange: "$400 – $850 / mo",
                timeline: "Monthly",
                scope: "Search Console query expansion, commercial landing page tuning, internal linking, and local/global GEO.",
            },
        ],
        relatedGuides: [
            { title: "Local SEO for Small Businesses in India", href: "/local-seo-small-business-website-india" },
            { title: "Website SEO Checklist Before Launch", href: "/website-seo-checklist-before-launch" },
            { title: "Google Search Console Setup Guide", href: "/google-search-console-new-website" },
            { title: "Website Speed & Core Web Vitals", href: "/website-speed-core-web-vitals-checklist" },
        ],
        overviewHeading: "Technical SEO and generative engine optimization services for AI search",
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
        faqs: [
            {
                q: "What is the difference between SEO and GEO?",
                a: "SEO optimizes your website to rank higher in traditional search results like Google Search and Maps. GEO (Generative Engine Optimization) structures your entity facts, JSON-LD schema, FAQs, and llms.txt so AI tools like ChatGPT, Perplexity, and Google AI Overviews cite and recommend your brand accurately.",
            },
            {
                q: "How long does SEO & GEO optimization take to show results?",
                a: "Technical fixes, schema, and Google Search Console indexing improve crawlability within days to weeks, while competitive keyword rankings and steady organic leads typically compound over 2 to 4 months.",
            },
            {
                q: "Do you also optimize Google Business Profile for local leads?",
                a: "Yes. We align your Google Business Profile categories, service descriptions, local keywords, and website schema so local searches and Maps visibility reinforce each other.",
            },
            {
                q: "Can we audit our current site before starting monthly SEO?",
                a: "Yes — share your website URL and we will run a free initial check highlighting speed, indexing, metadata, and AI search gaps.",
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
        ogImage: "/landing.jpg",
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
        proofPoints: [
            {
                category: "VIDEO WORKFLOW",
                title: "YouTube Long-Form & Shorts Handling",
                detail: "Consistent topic planning, hook scripting, clean editing, SEO titles, and click-worthy thumbnails.",
            },
            {
                category: "ON-SITE / REMOTE SHOOTS",
                title: "Social Media Video Shooting & Reels",
                detail: "Founder-led talking-head and product shoots structured around Instagram Reels and Facebook visibility.",
            },
            {
                category: "FUNNEL CONNECTION",
                title: "Linked to Website & WhatsApp Capture",
                detail: "Connects social bio links and campaign posts straight to high-converting landing pages and WhatsApp intake.",
            },
        ],
        pricingTiers: [
            {
                tier: "Starter Reels / Shorts Editing",
                inrRange: "₹15,000 – ₹30,000 / mo",
                usdRange: "$250 – $450 / mo",
                timeline: "Monthly",
                scope: "Consistent short-form edits, captions, hooks, and scheduled Instagram/Facebook/YouTube Shorts posting.",
            },
            {
                tier: "Full Channel + Shoot Management",
                inrRange: "Custom Scope",
                usdRange: "Custom Scope",
                timeline: "Monthly",
                scope: "Content calendar, video shooting coordination (Mumbai), full YouTube + Instagram + Facebook management.",
            },
        ],
        relatedGuides: [
            { title: "Website Contact Options (WhatsApp vs Form)", href: "/business-website-contact-options" },
            { title: "Landing Page vs Full Website for Ads", href: "/landing-page-vs-website" },
            { title: "Why Website Visitors Leave Without Enquiring", href: "/website-visitors-no-enquiries" },
        ],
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
        faqs: [
            {
                q: "Which platforms do you manage under Social Media Management?",
                a: "We handle end-to-end content planning, shooting, editing, and scheduled publishing across YouTube (long-form & Shorts), Instagram (Reels, posts, stories), and Facebook pages.",
            },
            {
                q: "Do you handle video shooting as well as editing?",
                a: "Yes — we support scripting, framing, video shooting, clean editing with captions, thumbnail design, and platform-optimized formatting.",
            },
            {
                q: "Can social media content connect directly to our website or WhatsApp leads?",
                a: "Yes. We pair bio links, campaign landing pages, and WhatsApp lead-capture automations so social views convert into measurable enquiries.",
            },
            {
                q: "How do we get started with monthly account handling?",
                a: "Share your niche, current handles, and monthly video volume goals, and we will prepare a custom content and shooting plan within 24 hours.",
            },
        ],
    },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
    return servicesList.find((s) => s.slug === slug);
}
