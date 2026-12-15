import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Matryx Technology",
      url: "https://matryxtechnology.com",
      logo: "https://matryxtechnology.com/icon.png",
      founder: {
        "@type": "Person",
        name: "Nashit Ansari",
      },
      sameAs: [
        "https://www.instagram.com/matryx_technology?igsh=MWJzM3V4c2F2Z21xOQ==",
      ],
    },
    {
      "@type": "WebSite",
      name: "Matryx Technology",
      url: "https://matryxtechnology.com",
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
      </body>
    </html>
  );
}
