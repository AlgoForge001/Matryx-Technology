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
    url: "https://www.matryxtechnology.com",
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
