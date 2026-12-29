import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalyticsTracker } from "@/components/GoogleAnalyticsTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.matryxtechnology.com"),
  title: "Matryx Technology | Web Development Company in Mumbai",
  description:
    "Mumbai-based web development company & software studio building custom websites, SaaS MVPs, mobile apps, SEO & GEO, and AI automation worldwide.",
  openGraph: {
    title: "Matryx Technology | Web Development Company in Mumbai",
    description:
      "Mumbai-based web development company & software studio building custom websites, SaaS MVPs, mobile apps, SEO & GEO, and AI automation worldwide.",
    type: "website",
    siteName: "Matryx Technology",
    images: [
      {
        url: "/landing.jpg",
        width: 1200,
        height: 800,
        alt: "Matryx Technology — Web Development Company in Mumbai & Global Software Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Nashit_Matryx",
    title: "Matryx Technology | Web Development Company in Mumbai",
    description:
      "Custom websites, SaaS MVPs, mobile apps, AI automation, and SEO & GEO services from Mumbai for businesses worldwide.",
    images: ["/landing.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://www.matryxtechnology.com/#organization",
      name: "Matryx Technology",
      url: "https://www.matryxtechnology.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.matryxtechnology.com/icon.png",
      },
      image: "https://www.matryxtechnology.com/landing.jpg",
      description:
        "Matryx Technology is an independent Mumbai-based web development agency, SaaS MVP, mobile app, AI workflow automation, and SEO & GEO studio founded in March 2026 by Nashit Ansari, serving clients in Mumbai, across India, and worldwide.",
      foundingDate: "2026-03",
      email: "contact@matryxtechnology.com",
      telephone: "+91-9137857420",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Mumbai" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      founder: {
        "@id": "https://www.matryxtechnology.com/#founder",
      },
      knowsAbout: [
        "Web Development Agency in Mumbai",
        "Custom Website Development Services",
        "Next.js and React Web Development",
        "SaaS Product Engineering",
        "Mobile App Development (Kotlin, Flutter, React Native)",
        "AI Workflow Automation (n8n, Make, Zapier, OpenAI)",
        "Technical SEO",
        "Generative Engine Optimization (GEO)",
        "Social Media Management (YouTube, Instagram, Facebook)",
        "Video Shooting & Short-Form Production",
      ],
      sameAs: [
        "https://www.instagram.com/matryx_technology?igsh=MWJzM3V4c2F2Z21xOQ==",
        "https://www.youtube.com/@matryxtechnologyofficial",
        "https://github.com/matryx-technology",
        "https://clutch.co/profile/matryx-technology",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://www.matryxtechnology.com/#founder",
      name: "Nashit Ansari",
      jobTitle: "Founder & Lead Engineer",
      worksFor: {
        "@id": "https://www.matryxtechnology.com/#organization",
      },
      homeLocation: {
        "@type": "Place",
        name: "Mumbai, India",
      },
      url: "https://www.matryxtechnology.com/about",
      sameAs: [
        "https://x.com/Nashit_Matryx",
        "https://www.linkedin.com/in/ansari-mohd-nashit-mohd-naseem-82217a372",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.matryxtechnology.com/#website",
      name: "Matryx Technology",
      url: "https://www.matryxtechnology.com",
      publisher: {
        "@id": "https://www.matryxtechnology.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <div className="relative z-10 bg-white">
          {children}
        </div>
        <Footer />
        <Analytics />
        <GoogleAnalyticsTracker />
      </body>
    </html>
  );
}
