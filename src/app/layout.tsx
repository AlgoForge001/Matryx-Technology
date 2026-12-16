import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matryxtechnology.com"),
  title: "Web, App & AI Development Studio | Matryx Technology",
  description:
    "Partner with Matryx Technology for custom websites, mobile apps, SaaS, SEO & GEO, and AI automation. Working with businesses worldwide. Get a free quote.",
  openGraph: {
    title: "Web, App & AI Development Studio | Matryx Technology",
    description:
      "Partner with Matryx Technology for custom websites, mobile apps, SaaS, SEO & GEO, and AI automation. Working with businesses worldwide. Get a free quote.",
    type: "website",
    siteName: "Matryx Technology",
    images: [
      {
        url: "/landing.png",
        width: 1200,
        height: 630,
        alt: "Matryx Technology — Web, App, SaaS & AI Automation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web, App & AI Development Studio | Matryx Technology",
    description:
      "Custom websites, SaaS MVPs, mobile apps, AI automation, and SEO & GEO services worldwide.",
    images: ["/landing.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://matryxtechnology.com/#organization",
      name: "Matryx Technology",
      url: "https://matryxtechnology.com",
      logo: {
        "@type": "ImageObject",
        url: "https://matryxtechnology.com/icon.png",
      },
      description:
        "Matryx Technology is an independent web, mobile app, SaaS, AI automation, and SEO & GEO studio founded in March 2026 by Nashit Ansari in Mumbai, India, serving startups, professionals, and businesses worldwide.",
      foundingDate: "2026-03",
      email: "matryxtechnology@gmail.com",
      telephone: "+91-9137857420",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: "Worldwide",
      founder: {
        "@id": "https://matryxtechnology.com/#founder",
      },
      knowsAbout: [
        "Custom Website Development",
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
      ],
    },
    {
      "@type": "Person",
      "@id": "https://matryxtechnology.com/#founder",
      name: "Nashit Ansari",
      jobTitle: "Founder & Lead Engineer",
      worksFor: {
        "@id": "https://matryxtechnology.com/#organization",
      },
      homeLocation: {
        "@type": "Place",
        name: "Mumbai, India",
      },
      url: "https://matryxtechnology.com/about",
    },
    {
      "@type": "WebSite",
      "@id": "https://matryxtechnology.com/#website",
      name: "Matryx Technology",
      url: "https://matryxtechnology.com",
      publisher: {
        "@id": "https://matryxtechnology.com/#organization",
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
      </body>
    </html>
  );
}
