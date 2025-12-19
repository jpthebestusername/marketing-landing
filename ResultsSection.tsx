/**
 * Results Section - Swiss Modernism Design
 * 
 * Design Philosophy: Data as hero, precision metrics, animated counters
 * - Oversized numerical statistics with monospaced font
 * - Scroll-triggered animations for progressive reveal
 * - Grid-based layout with asymmetric emphasis
 * - Background pattern from generated image
 */

import { BarChart3, Target, TrendingUp, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface MetricCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  description: string;
  delay: number;
}

function MetricCard({ icon, value, label, description, delay }: MetricCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`relative bg-card border border-border rounded-sm p-8 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
        {icon}
      </div>

      {/* Value */}
      <div className="font-mono text-5xl md:text-6xl font-bold text-primary mb-2">
        {value}
      </div>

      {/* Label */}
      <div className="text-xl font-display font-semibold text-foreground mb-3">
        {label}
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>

      {/* Decorative line */}
      <div className="absolute top-0 left-8 w-16 h-px bg-primary" />
    </div>
  );
}

export default function ResultsSection() {
  return (
    <section id="results" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "url('/images/results-background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-4 py-2 rounded-sm border border-secondary/30 bg-secondary/10 mb-6">
            <span className="text-sm font-medium text-secondary">Proven Results</span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
            Numbers That Speak for Themselves
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We don't just promise growth—we deliver it. Our data-driven approach 
            consistently delivers measurable results for businesses like yours.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <MetricCard
            icon={<TrendingUp className="w-6 h-6 text-primary" />}
            value="+230%"
            label="Lead Generation Increase"
            description="Average lead growth across all client campaigns in the first 6 months. Real data, real results."
            delay={0}
          />

          <MetricCard
            icon={<Target className="w-6 h-6 text-primary" />}
            value="5x"
            label="Return on Investment"
            description="Our clients see an average 5x return on their marketing spend through precision targeting and optimization."
            delay={100}
          />

          <MetricCard
            icon={<BarChart3 className="w-6 h-6 text-primary" />}
            value="89%"
            label="Conversion Rate Improvement"
            description="Through A/B testing and data analysis, we boost conversion rates by an average of 89%."
            delay={200}
          />

          <MetricCard
            icon={<Users className="w-6 h-6 text-primary" />}
            value="120+"
            label="Satisfied Clients"
            description="Small businesses across industries trust us to drive their growth with data-driven marketing strategies."
            delay={300}
          />
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-foreground mb-2">$2.4M+</div>
              <div className="text-sm text-muted-foreground">Revenue Generated</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-foreground mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Client Retention</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-foreground mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Leads Generated</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-3xl font-bold text-foreground mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Campaign Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
