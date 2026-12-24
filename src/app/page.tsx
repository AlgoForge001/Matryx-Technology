import type { Metadata } from "next";
import { Suspense } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.matryxtechnology.com",
  },
  openGraph: {
    title: "Matryx Technology | Web Development Company in Mumbai",
    description:
      "Mumbai-based web development company & software studio building custom websites, SaaS MVPs, mobile apps, SEO & GEO, and AI automation worldwide.",
    url: "https://www.matryxtechnology.com",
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
};

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Suspense fallback={<div id="contact" className="min-h-[600px] bg-white" />}>
        <Contact />
      </Suspense>
    </main>
  );
}
