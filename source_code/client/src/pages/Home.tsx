/**
 * Home Page - Swiss Modernism with Data Visualization
 * 
 * Design Philosophy: Precision, clarity, data-driven aesthetics
 * - Asymmetric layouts with intentional whitespace
 * - Electric cyan (#00D9FF) and coral (#FF6B6B) accents
 * - Space Grotesk display font, Inter body, JetBrains Mono for metrics
 * - Scroll-triggered animations with cubic-bezier easing
 * 
 * Component Structure:
 * - Header: Fixed navigation with CTA
 * - Hero: 60/40 asymmetric split with data visualization
 * - ResultsSection: Animated metrics and proof points
 * - FunnelSection: Visual process breakdown
 * - TestimonialsSection: Social proof and client logos
 * - CTASection: Lead capture form with trust signals
 * - Footer: Clean information architecture
 */

import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FunnelSection from "@/components/FunnelSection";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <ResultsSection />
        <FunnelSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
