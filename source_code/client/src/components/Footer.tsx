/**
 * Footer Component - Swiss Modernism Design
 * 
 * Design Philosophy: Clean, organized information architecture
 * - Thin divider lines for separation
 * - Grid-based layout for clarity
 * - Minimal decoration, maximum function
 */

import { Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-card/30">
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="font-display text-2xl font-bold mb-4">
              <span className="text-primary">Data</span>
              <span className="text-foreground">Drive</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Data-driven marketing agency helping small businesses get more leads 
              with precision analytics and proven strategies.
            </p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-sm border border-border hover:border-primary bg-background flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-sm border border-border hover:border-primary bg-background flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </a>
              <a
                href="mailto:hello@datadrive.com"
                className="w-10 h-10 rounded-sm border border-border hover:border-primary bg-background flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg font-bold text-foreground mb-4">Services</h3>
            <ul className="space-y-3">
              {[
                "Lead Generation",
                "Conversion Optimization",
                "Marketing Analytics",
                "Campaign Management",
                "A/B Testing",
                "SEO & SEM",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-lg font-bold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {[
                "About Us",
                "Case Studies",
                "Blog",
                "Careers",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-bold text-foreground mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href="mailto:hello@datadrive.com" className="hover:text-primary transition-colors">
                  hello@datadrive.com
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="hover:text-primary transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="pt-4">
                <p className="text-sm">
                  123 Marketing Street<br />
                  San Francisco, CA 94105<br />
                  United States
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} DataDrive. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Line */}
      <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
    </footer>
  );
}
