import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Layers, 
  Scale, 
  Ticket, 
  Lock, 
  Building2, 
  Merge, 
  Landmark,
  ArrowRight
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Layers,
    title: "Preferential Issues",
    description: "We help companies raise capital through preferential allotment of shares to strategic investors, promoters, institutions, and high-net-worth individuals.",
    tagline: "Strengthening capital with precision, speed, and strategic value.",
    details: ["Pricing Strategy", "Valuation Justification", "Regulatory Compliance", "End-to-end Support"],
  },
  {
    icon: Scale,
    title: "Rights Issues",
    description: "We structure and manage rights issues to help companies raise funds while preserving shareholder value.",
    tagline: "Capital growth without dilution of control — empowering existing shareholders.",
    details: ["Offer Design", "Pricing Strategy", "Investor Communication", "Transaction Execution"],
  },
  {
    icon: Ticket,
    title: "Warrants",
    description: "We guide organizations in issuing convertible warrants that attract strategic investors and promoters.",
    tagline: "Flexible capital infusion linked to future growth potential.",
    details: ["Premium Valuations", "Conversion Terms", "Regulatory Compliance", "Investor Targeting"],
  },
  {
    icon: Lock,
    title: "Private Placement",
    description: "Equirise Advisors advises companies on private placement of equity and debt instruments to institutional and accredited investors.",
    tagline: "Raising capital discreetly, efficiently, and at the right valuation.",
    details: ["Valuation", "Investor Selection", "Deal Structuring", "Final Execution"],
  },
  {
    icon: Building2,
    title: "Company Structuring",
    description: "Strategic consulting for corporate structuring, restructuring and governance frameworks to strengthen financial efficiency.",
    tagline: "Building a structure that supports growth, governance and market value.",
    details: ["Promoter Planning", "Holding Company Design", "ESOP Structuring", "Compliance Alignment"],
  },
  {
    icon: Merge,
    title: "Mergers & Acquisitions",
    description: "Our M&A services help businesses identify strategic partners, acquire target companies, or merge for competitive advantage.",
    tagline: "Creating value through strategic consolidation, synergy and growth.",
    details: ["Valuation Assessment", "Deal Negotiation", "Due Diligence", "Seamless Execution"],
  },
  {
    icon: Landmark,
    title: "Debt Syndication",
    description: "We assist companies in raising debt through domestic institutions, NBFCs, banks, private lenders and structured finance channels.",
    tagline: "Accessing the right capital, at the right cost, with the right structure.",
    details: ["Optimal Costing", "Cash Flow Compatibility", "Repayment Structuring", "Lender Alignment"],
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const IconComponent = service.icon;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60, rotateX: 10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group relative glass-card rounded-3xl p-8 hover-lift overflow-hidden"
    >
      {/* Hover Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Icon */}
      <div className="relative mb-6">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:shadow-glow transition-all duration-500">
          <IconComponent className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {service.description}
        </p>
        <p className="text-primary font-medium text-sm italic mb-6">
          "{service.tagline}"
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {service.details.map((detail, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <span className="text-xs text-muted-foreground">{detail}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button className="flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          Learn More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Border Glow */}
      <div className="absolute inset-0 rounded-3xl border border-primary/0 group-hover:border-primary/20 transition-colors duration-500" />
    </div>
  );
};

const ServicesSection = () => {
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="section-padding bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 -left-32 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            EquiRise Services & Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive financial advisory services designed to strengthen your capital, 
            optimize structure, and accelerate growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Featured Service - Full Width */}
        <div className="mt-8">
          <ServiceCard service={services[6]} index={6} />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
