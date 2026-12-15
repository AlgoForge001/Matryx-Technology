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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-white">
        <Navbar />
        <div className="relative z-10 bg-white">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
