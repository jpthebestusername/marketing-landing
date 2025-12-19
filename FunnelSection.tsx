/**
 * Funnel Section - Swiss Modernism Design
 * 
 * Design Philosophy: Visual process representation with precision
 * - Central funnel illustration with step-by-step breakdown
 * - Asymmetric layout with image + text grid
 * - Clean lines and geometric shapes
 * - Progressive disclosure of process steps
 */

import { ArrowRight, BarChart, Lightbulb, Rocket, Target } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ProcessStepProps {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function ProcessStep({ number, icon, title, description, delay }: ProcessStepProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`flex gap-6 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
      }`}
    >
      {/* Number + Icon */}
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center relative">
          {icon}
          <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <span className="font-mono text-xs font-bold text-primary-foreground">{number}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 pb-8 border-b border-border last:border-b-0">
        <h3 className="font-display text-xl font-bold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function FunnelSection() {
  const [imageVisible, setImageVisible] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="relative py-24 md:py-32 bg-card/50">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-4 py-2 rounded-sm border border-primary/30 bg-primary/10 mb-6">
            <span className="text-sm font-medium text-primary">Our Process</span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
            Data-Driven Marketing Funnel
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Our proven 4-step process transforms your marketing from guesswork to 
            growth engine. Every decision backed by data, every campaign optimized for results.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Process Steps */}
          <div className="space-y-6">
            <ProcessStep
              number="1"
              icon={<Target className="w-7 h-7 text-primary" />}
              title="Analyze & Strategize"
              description="We dive deep into your business, audience, and competitors. Using advanced analytics, we identify opportunities and create a custom data-driven strategy."
              delay={0}
            />

            <ProcessStep
              number="2"
              icon={<Lightbulb className="w-7 h-7 text-primary" />}
              title="Design & Implement"
              description="Our team designs high-converting campaigns across channels. From landing pages to ad creatives, everything is built for maximum impact."
              delay={100}
            />

            <ProcessStep
              number="3"
              icon={<BarChart className="w-7 h-7 text-primary" />}
              title="Test & Optimize"
              description="Continuous A/B testing and performance monitoring ensure your campaigns improve over time. We optimize based on real data, not assumptions."
              delay={200}
            />

            <ProcessStep
              number="4"
              icon={<Rocket className="w-7 h-7 text-primary" />}
              title="Scale & Grow"
              description="Once we've proven what works, we scale successful campaigns to maximize your ROI. Predictable growth, measurable results."
              delay={300}
            />
          </div>

          {/* Right Column - Funnel Illustration */}
          <div
            ref={imageRef}
            className={`relative transition-all duration-700 delay-200 ${
              imageVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
            
            {/* Funnel Image */}
            <div className="relative z-10 bg-background/50 backdrop-blur-sm border border-border rounded-sm p-8">
              <img
                src="/images/funnel-illustration.png"
                alt="Marketing funnel process visualization"
                className="w-full h-auto"
              />
            </div>

            {/* Floating Metric */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-sm p-6 shadow-xl hidden md:block">
              <div className="flex items-center gap-3">
                <ArrowRight className="w-8 h-8 text-secondary" />
                <div>
                  <div className="font-mono text-2xl font-bold text-secondary">+230%</div>
                  <div className="text-xs text-muted-foreground">Conversion Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to transform your marketing with data?
          </p>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            Get Your Free Strategy Call
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
