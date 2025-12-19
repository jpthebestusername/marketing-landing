/**
 * CTA Section - Swiss Modernism Design
 * 
 * Design Philosophy: High-contrast, action-oriented design
 * - Dynamic gradient background with energy
 * - Large, prominent form for lead capture
 * - Electric cyan primary CTA button
 * - Trust signals and urgency elements
 */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Calendar, CheckCircle2, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function CTASection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Request received! We'll contact you within 24 hours.", {
        description: "Check your email for confirmation.",
      });
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Dynamic Background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "url('/images/cta-background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Copy */}
          <div>
            <div className="inline-block px-4 py-2 rounded-sm border border-primary/30 bg-primary/10 mb-6">
              <span className="text-sm font-medium text-primary">Free Strategy Call</span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
              Ready to <span className="text-primary">10x</span> Your Leads?
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Book a free 30-minute strategy call with our team. We'll analyze your 
              current marketing, identify opportunities, and show you exactly how we 
              can help you grow.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {[
                "Custom growth strategy for your business",
                "Competitive analysis and market insights",
                "ROI projections and timeline",
                "No obligation, no pressure—just value",
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">30-min call</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Video or phone</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">100% free</span>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-lg" />

            <div className="relative bg-card border-2 border-primary/30 rounded-sm p-8 shadow-2xl">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                Get Your Free Strategy Call
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-foreground mb-2 block">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-foreground mb-2 block">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="company" className="text-foreground mb-2 block">
                    Company Name
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-foreground mb-2 block">
                    Tell us about your goals
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What are your main marketing challenges?"
                    rows={4}
                    className="bg-background border-border focus:border-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-6 text-base shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40"
                >
                  {isSubmitting ? "Submitting..." : "Book My Free Strategy Call"}
                  {!isSubmitting && <ArrowRight className="ml-2 w-5 h-5" />}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  We respect your privacy. Your information is 100% secure and will never be shared.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 pt-12 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-mono text-3xl md:text-4xl font-bold text-primary mb-2">24h</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
            <div>
              <div className="font-mono text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Calls Completed</div>
            </div>
            <div>
              <div className="font-mono text-3xl md:text-4xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-sm text-muted-foreground">Call Rating</div>
            </div>
            <div>
              <div className="font-mono text-3xl md:text-4xl font-bold text-primary mb-2">85%</div>
              <div className="text-sm text-muted-foreground">Conversion Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
