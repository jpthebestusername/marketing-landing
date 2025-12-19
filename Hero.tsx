/**
 * Hero Section - Swiss Modernism Design
 * 
 * Design Philosophy: Asymmetric 60/40 split, data visualization as hero
 * - Left: Bold typography with extreme scale contrast
 * - Right: Animated data visualization image
 * - Electric cyan CTA with shadow depth
 * - Monospaced numbers for precision
 */

import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - 60% (3 cols) */}
          <div className={`lg:col-span-3 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-primary/30 bg-primary/10 mb-6">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Data-Driven Marketing Agency</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-foreground">
              Get More Leads with{" "}
              <span className="text-primary">Data-Driven</span> Marketing
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              We help small businesses transform their marketing with precision analytics, 
              proven strategies, and measurable results. No guesswork. Just growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("cta")}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-8 py-6 text-base shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40 hover:scale-105"
              >
                Get Free Strategy Call
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={() => scrollToSection("results")}
                size="lg"
                variant="outline"
                className="border-border hover:bg-card font-medium px-8 py-6 text-base"
              >
                See Our Results
              </Button>
            </div>

            {/* Social Proof Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
              <div>
                <div className="font-mono text-3xl md:text-4xl font-bold text-primary mb-1">230%</div>
                <div className="text-sm text-muted-foreground">Avg. Lead Increase</div>
              </div>
              <div>
                <div className="font-mono text-3xl md:text-4xl font-bold text-secondary mb-1">5x</div>
                <div className="text-sm text-muted-foreground">ROI Multiplier</div>
              </div>
              <div>
                <div className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-1">120+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Right Column - 40% (2 cols) - Data Visualization */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              
              {/* Main Image */}
              <img
                src="/images/hero-data-visualization.png"
                alt="Data-driven marketing visualization"
                className="relative z-10 w-full h-auto rounded-sm shadow-2xl"
              />

              {/* Floating Metric Cards */}
              <div className="absolute -left-4 top-1/4 bg-card border border-border rounded-sm p-4 shadow-lg animate-float hidden md:block">
                <div className="font-mono text-2xl font-bold text-primary">+230%</div>
                <div className="text-xs text-muted-foreground">Leads Growth</div>
              </div>

              <div className="absolute -right-4 bottom-1/4 bg-card border border-border rounded-sm p-4 shadow-lg animate-float-delayed hidden md:block">
                <div className="font-mono text-2xl font-bold text-secondary">5x ROI</div>
                <div className="text-xs text-muted-foreground">Return Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
}
