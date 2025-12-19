/**
 * Header Component - Swiss Modernism Design
 * 
 * Design Philosophy: Precision, clarity, minimal decoration
 * - Thin border separator for visual hierarchy
 * - Electric cyan CTA button for high contrast
 * - Clean typography with Space Grotesk
 */

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="font-display text-2xl font-bold tracking-tight">
            <span className="text-primary">Data</span>
            <span className="text-foreground">Drive</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("results")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Testimonials
            </button>
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("cta")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Get Free Strategy Call
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="container py-6 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("results")}
              className="text-left text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-left text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-left text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Testimonials
            </button>
            <Button
              onClick={() => scrollToSection("cta")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium w-full mt-2"
            >
              Get Free Strategy Call
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
