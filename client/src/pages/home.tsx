import { Button } from "@/components/ui/button";
import { Shield, Smartphone, Share2, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border h-16">
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between gap-4">
        <a 
          href="#" 
          className="text-xl font-semibold tracking-tight"
          data-testid="link-logo"
        >
          MedVaultUSA
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection("features")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-features"
          >
            Features
          </button>
          <button 
            onClick={() => scrollToSection("how-it-works")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-how-it-works"
          >
            How It Works
          </button>
          <button 
            onClick={() => scrollToSection("about")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-about"
          >
            About
          </button>
        </div>

        <div className="hidden md:block">
          <Button 
            onClick={() => scrollToSection("cta")}
            data-testid="button-get-started-nav"
          >
            Get Started
          </Button>
        </div>

        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border py-4 px-6">
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
              data-testid="link-features-mobile"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection("how-it-works")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
              data-testid="link-how-it-works-mobile"
            >
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left"
              data-testid="link-about-mobile"
            >
              About
            </button>
            <Button 
              onClick={() => scrollToSection("cta")}
              className="w-full"
              data-testid="button-get-started-mobile"
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-16 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-32 text-center">
        <h1 
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6 text-white"
          data-testid="text-hero-headline"
        >
          Your Medical Records.
          <br />
          <span className="text-white/70">Anywhere. Anytime.</span>
        </h1>
        
        <p 
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          data-testid="text-hero-subheadline"
        >
          Secure access to your complete health history when it matters most. 
          Share critical information with any doctor, anywhere in the world.
        </p>
        
        <Button 
          size="lg" 
          onClick={() => scrollToSection("cta")}
          data-testid="button-hero-cta"
        >
          Get Early Access
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
}

function ProblemSolutionSection() {
  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                The Problem
              </span>
            </div>
            <h2 
              className="text-2xl md:text-3xl font-semibold tracking-tight"
              data-testid="text-problem-headline"
            >
              Critical information, inaccessible when needed most
            </h2>
            <p 
              className="text-muted-foreground leading-relaxed"
              data-testid="text-problem-description"
            >
              When you travel or seek care away from home, your medical records stay behind. 
              Doctors make decisions without complete information—allergies, medications, 
              past procedures—putting your health at risk. Delayed or incorrect treatments 
              can have serious consequences.
            </p>
          </div>

          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                The Solution
              </span>
            </div>
            <h2 
              className="text-2xl md:text-3xl font-semibold tracking-tight"
              data-testid="text-solution-headline"
            >
              Your complete health profile, always at hand
            </h2>
            <p 
              className="text-muted-foreground leading-relaxed"
              data-testid="text-solution-description"
            >
              MedVaultUSA puts your entire medical history in your pocket. Instantly share 
              verified health records with any healthcare provider. No faxes, no phone calls, 
              no waiting—just secure, immediate access to the information doctors need to 
              treat you safely.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Smartphone,
      title: "Instant Access",
      description: "Your complete medical history available on your phone, anytime you need it. Access records even without internet connection.",
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Military-grade encryption protects your sensitive health data. You control who sees your information and when.",
    },
    {
      icon: Share2,
      title: "Universal Sharing",
      description: "Share records with any doctor worldwide in seconds. Compatible with healthcare systems globally.",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl font-semibold tracking-tight mb-4"
            data-testid="text-features-headline"
          >
            Built for real life
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to take control of your health information
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center space-y-4 group"
              data-testid={`card-feature-${index}`}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-foreground text-background mb-2">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 
                className="text-lg font-semibold tracking-tight"
                data-testid={`text-feature-title-${index}`}
              >
                {feature.title}
              </h3>
              <p 
                className="text-muted-foreground text-sm leading-relaxed"
                data-testid={`text-feature-description-${index}`}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Store",
      description: "Upload and organize all your medical records, prescriptions, and health documents in one secure place.",
    },
    {
      number: "02",
      title: "Access",
      description: "View your complete health history anytime from your phone. Works offline when you need it most.",
    },
    {
      number: "03",
      title: "Share",
      description: "Instantly share relevant records with healthcare providers through secure, time-limited access links.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-card scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl font-semibold tracking-tight mb-4"
            data-testid="text-how-it-works-headline"
          >
            Simple by design
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Getting started takes minutes, not hours
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative space-y-4"
              data-testid={`card-step-${index}`}
            >
              <div 
                className="text-5xl font-bold text-muted-foreground/30"
                data-testid={`text-step-number-${index}`}
              >
                {step.number}
              </div>
              <h3 
                className="text-xl font-semibold tracking-tight"
                data-testid={`text-step-title-${index}`}
              >
                {step.title}
              </h3>
              <p 
                className="text-muted-foreground text-sm leading-relaxed"
                data-testid={`text-step-description-${index}`}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 scroll-mt-16">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-6 block">
          Our Story
        </span>
        
        <h2 
          className="text-3xl md:text-4xl font-semibold tracking-tight mb-8"
          data-testid="text-about-headline"
        >
          Founded on firsthand experience
        </h2>
        
        <div className="space-y-6 text-left">
          <p 
            className="text-muted-foreground leading-relaxed"
            data-testid="text-about-description-1"
          >
            MedVaultUSA was founded by <span className="text-foreground font-medium">Charlotte Wardell</span> after 
            years of working in the medical industry. Throughout her career, she witnessed 
            firsthand how detrimental incomplete medical information can be to patient health.
          </p>
          
          <p 
            className="text-muted-foreground leading-relaxed"
            data-testid="text-about-description-2"
          >
            Time and again, she saw patients arrive at hospitals or clinics without access 
            to their medical history. Allergies went unknown. Previous treatments were 
            forgotten. Critical details were lost in transit between healthcare providers. 
            The result: delayed diagnoses, redundant tests, and sometimes dangerous 
            treatment decisions.
          </p>
          
          <blockquote 
            className="border-l-2 border-foreground pl-6 py-2 my-8 italic text-lg"
            data-testid="text-about-quote"
          >
            "I watched too many patients struggle because their doctors simply didn't 
            have the information they needed. I knew there had to be a better way."
          </blockquote>
          
          <p 
            className="text-muted-foreground leading-relaxed"
            data-testid="text-about-description-3"
          >
            That conviction led to MedVaultUSA—a solution that puts patients in control 
            of their own health data. Today, Charlotte and her team are building the 
            tools that ensure no one ever has to face a medical situation without 
            access to their complete health history.
          </p>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground font-medium">
            Charlotte Wardell
          </p>
          <p className="text-xs text-muted-foreground">
            Founder & CEO, MedVaultUSA
          </p>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="cta" className="py-24 md:py-32 bg-foreground text-background scroll-mt-16">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 
          className="text-3xl md:text-4xl font-semibold tracking-tight mb-6"
          data-testid="text-cta-headline"
        >
          Take control of your health information
        </h2>
        
        <p 
          className="text-background/70 mb-10 max-w-xl mx-auto leading-relaxed"
          data-testid="text-cta-description"
        >
          Join thousands of people who trust MedVaultUSA to keep their medical 
          records safe, accessible, and ready to share when it matters most.
        </p>
        
        <Button 
          size="lg" 
          variant="secondary"
          className="bg-background text-foreground"
          data-testid="button-cta-join"
        >
          Get Early Access
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8 flex-wrap justify-center">
            <a 
              href="#about" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-about"
            >
              About
            </a>
            <a 
              href="#" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-privacy"
            >
              Privacy
            </a>
            <a 
              href="#" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-terms"
            >
              Terms
            </a>
            <a 
              href="#" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-contact"
            >
              Contact
            </a>
          </div>
          
          <p 
            className="text-sm text-muted-foreground"
            data-testid="text-footer-copyright"
          >
            © {new Date().getFullYear()} MedVaultUSA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
