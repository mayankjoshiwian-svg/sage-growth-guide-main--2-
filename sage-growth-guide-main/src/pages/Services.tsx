import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  Layers, 
  Scale, 
  Ticket, 
  Lock, 
  Building2, 
  Merge, 
  Landmark,
  TrendingUp,
  Shield,
  Calculator,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description: "Strategic investment guidance powered by data-driven research and market intelligence to maximize your portfolio returns.",
    forWhom: "Individual investors, HNIs, and family offices seeking personalized investment strategies.",
    features: ["Portfolio Analysis", "Risk Assessment", "Market Research", "Regular Reviews"],
  },
  {
    icon: Layers,
    title: "Portfolio Management",
    description: "Active management of your investment portfolio with disciplined diversification and strategic rebalancing.",
    forWhom: "Investors looking for hands-off management of their equity portfolios.",
    features: ["Active Management", "Diversification", "Rebalancing", "Performance Tracking"],
  },
  {
    icon: Shield,
    title: "Wealth Planning",
    description: "Comprehensive wealth planning services including succession planning, estate management, and legacy building.",
    forWhom: "High net worth individuals and families planning for generational wealth transfer.",
    features: ["Estate Planning", "Succession Planning", "Tax Optimization", "Legacy Building"],
  },
  {
    icon: Calculator,
    title: "Risk Assessment",
    description: "Thorough evaluation of investment risks with strategies to protect and grow your capital in volatile markets.",
    forWhom: "Conservative investors and those approaching retirement seeking capital protection.",
    features: ["Risk Profiling", "Stress Testing", "Hedging Strategies", "Insurance Planning"],
  },
  {
    icon: Landmark,
    title: "Tax Optimization",
    description: "Strategic tax planning to minimize liability and maximize after-tax returns on your investments.",
    forWhom: "Investors seeking to optimize their tax efficiency and maximize net returns.",
    features: ["Tax Planning", "Capital Gains Management", "Tax-Efficient Investing", "Compliance"],
  },
  {
    icon: Scale,
    title: "Rights Issues",
    description: "Structure and manage rights issues to help companies raise funds while preserving shareholder value.",
    forWhom: "Listed companies looking to raise capital from existing shareholders.",
    features: ["Offer Design", "Pricing Strategy", "Investor Communication", "Execution"],
  },
  {
    icon: Ticket,
    title: "Warrants",
    description: "Guide organizations in issuing convertible warrants that attract strategic investors and promoters.",
    forWhom: "Companies seeking flexible capital infusion linked to future growth.",
    features: ["Premium Valuations", "Conversion Terms", "Regulatory Compliance", "Investor Targeting"],
  },
  {
    icon: Lock,
    title: "Private Placement",
    description: "Advisory on private placement of equity and debt instruments to institutional and accredited investors.",
    forWhom: "Companies seeking discrete capital raising at optimal valuations.",
    features: ["Valuation", "Investor Selection", "Deal Structuring", "Execution"],
  },
  {
    icon: Building2,
    title: "Company Structuring",
    description: "Strategic consulting for corporate structuring, restructuring, and governance frameworks.",
    forWhom: "Startups and established businesses optimizing their corporate structure.",
    features: ["Promoter Planning", "Holding Company Design", "ESOP Structuring", "Compliance"],
  },
  {
    icon: Merge,
    title: "Mergers & Acquisitions",
    description: "End-to-end M&A services to identify strategic partners, acquire targets, or merge for competitive advantage.",
    forWhom: "Companies seeking growth through strategic consolidation and acquisitions.",
    features: ["Valuation Assessment", "Deal Negotiation", "Due Diligence", "Integration"],
  },
];

const Services = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        cardsRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Helmet>
        <title>Our Services | EquiRise Advisors</title>
        <meta name="description" content="Explore our comprehensive range of investment advisory and wealth management services designed to help you achieve your financial goals." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-16" style={{ background: "var(--gradient-hero)" }}>
          <div ref={heroRef} className="container-custom text-center">
            <p className="text-primary-foreground/70 font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Investment Solutions for Every Goal
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Comprehensive financial advisory services designed to strengthen your capital, 
              optimize structure, and accelerate growth.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div ref={cardsRef} className="grid md:grid-cols-2 gap-8">
              {services.map((service) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.title}
                    className="group glass-card rounded-3xl p-8 hover-lift"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:shadow-glow transition-all duration-500">
                        <IconComponent className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <div className="p-3 rounded-xl bg-secondary/50 mb-4">
                          <p className="text-xs text-muted-foreground">
                            <span className="font-semibold text-foreground">For: </span>
                            {service.forWhom}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                              <span className="text-xs text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Link to="/#contact">
                          <Button variant="ghost" size="sm" className="group/btn p-0 text-primary hover:bg-transparent">
                            Enquire Now
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="container-custom text-center">
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Schedule a free consultation with our experts to discuss your investment goals.
            </p>
            <Link to="/#contact">
              <Button variant="glass" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Book a Consultation
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Services;
