/**
 * Testimonials Section - Swiss Modernism Design
 * 
 * Design Philosophy: Trust through precision and social proof
 * - Clean testimonial cards with geometric borders
 * - Client logos in grid layout
 * - Minimal pattern background for subtle texture
 * - Monospaced metrics for credibility
 */

import { Quote, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  delay: number;
}

function TestimonialCard({ quote, author, role, company, metric, metricLabel, delay }: TestimonialCardProps) {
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
      className={`relative bg-card border border-border rounded-sm p-8 transition-all duration-700 hover:border-primary/50 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Quote Icon */}
      <div className="w-10 h-10 rounded-sm bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
        <Quote className="w-5 h-5 text-primary" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground leading-relaxed mb-6 text-lg">
        "{quote}"
      </p>

      {/* Author Info */}
      <div className="flex items-end justify-between pt-6 border-t border-border">
        <div>
          <div className="font-display font-semibold text-foreground">{author}</div>
          <div className="text-sm text-muted-foreground">{role}</div>
          <div className="text-sm text-muted-foreground">{company}</div>
        </div>

        {/* Metric */}
        <div className="text-right">
          <div className="font-mono text-2xl font-bold text-primary">{metric}</div>
          <div className="text-xs text-muted-foreground">{metricLabel}</div>
        </div>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/20 rounded-tr-sm" />
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/images/testimonial-pattern.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-4 py-2 rounded-sm border border-secondary/30 bg-secondary/10 mb-6">
            <span className="text-sm font-medium text-secondary">Client Success</span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
            Trusted by Growing Businesses
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Don't just take our word for it. See what our clients say about the 
            results we've delivered for their businesses.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          <TestimonialCard
            quote="DataDrive transformed our lead generation. We went from 20 leads per month to over 150 in just 4 months. The ROI is incredible."
            author="Sarah Mitchell"
            role="Marketing Director"
            company="TechStart Inc."
            metric="+650%"
            metricLabel="Lead Growth"
            delay={0}
          />

          <TestimonialCard
            quote="Finally, a marketing agency that speaks our language: data. Every decision is backed by analytics, and the results speak for themselves."
            author="James Rodriguez"
            role="CEO"
            company="GrowthLab"
            metric="8x ROI"
            metricLabel="Return Rate"
            delay={100}
          />

          <TestimonialCard
            quote="The team's expertise in conversion optimization doubled our sales. They don't just drive traffic—they drive qualified leads that convert."
            author="Emily Chen"
            role="Founder"
            company="LocalBiz Pro"
            metric="+210%"
            metricLabel="Sales Increase"
            delay={200}
          />
        </div>

        {/* Client Logos Section */}
        <div className="pt-12 border-t border-border">
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
            Trusted by 120+ Growing Businesses
          </p>
          
          {/* Logo Grid - Placeholder */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-16 border border-border rounded-sm flex items-center justify-center bg-card/50"
              >
                <span className="font-display text-lg font-bold text-muted-foreground">
                  Client {i}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-mono text-4xl font-bold text-foreground mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div>
            <div className="font-mono text-4xl font-bold text-foreground mb-2">4.9/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div>
            <div className="font-mono text-4xl font-bold text-foreground mb-2">120+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
          <div>
            <div className="font-mono text-4xl font-bold text-foreground mb-2">95%</div>
            <div className="text-sm text-muted-foreground">Retention Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
