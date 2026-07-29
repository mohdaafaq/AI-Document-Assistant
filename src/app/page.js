import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import AISection from "@/components/home/AISection";
import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";
import Footer from "@/components/layout/Footer";
import AIDemo from "@/components/home/AIDemo";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
export default function Home() {
  return (
    <main className="bg-zinc-950 text-white overflow-x-hidden">
      <Navbar />

      <Hero />

      <Features />

      <HowItWorks />

      <AIDemo />

      <Stats />

      <Testimonials />

      <Pricing />

      <FAQ />

      <CTA />

      <Footer />
    </main>
  );
}
