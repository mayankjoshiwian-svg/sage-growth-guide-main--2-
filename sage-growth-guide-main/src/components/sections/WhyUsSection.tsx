import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  TrendingUp, 
  Target, 
  Briefcase, 
  FileCheck, 
  UserCheck 
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: TrendingUp,
    title: "Maximum Returns",
    description: "We pursue maximum, sustainable returns through a rigorously engineered investment process that balances growth with risk management.",
    highlight: "28.5% avg. annual returns",
  },
  {
    icon: Target,
    title: "Tailored Portfolios",
    description: "Custom-built investment portfolios with active stock selection, disciplined diversification and strategic rebalancing designed to match your goals.",
    highlight: "100% customized strategies",
  },
  {
    icon: Briefcase,
    title: "Corporate Funding Expertise",
    description: "End-to-end guidance for startups and businesses on capital raising, equity structuring, valuations and growth planning.",
    highlight: "₹200Cr+ raised for clients",
  },
  {
    icon: FileCheck,
    title: "Transparent Fees & Reporting",
    description: "Clear, upfront pricing with detailed monthly and quarterly performance reports, giving you full visibility into returns and risks.",
    highlight: "Zero hidden charges",
  },
  {
    icon: UserCheck,
    title: "Personalized Advisory",
    description: "Dedicated one-to-one support where complex financial decisions are translated into simple, actionable insights tailored to your journey.",
    highlight: "24/7 dedicated support",
  },
];

const BenefitCard = ({ benefit, index }: { benefit: typeof benefits[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const IconComponent = benefit.icon;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: index % 2 === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: index * 0.15,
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
      className="group relative flex gap-6 p-6 rounded-2xl hover:bg-white/5 transition-all duration-300"
    >
      {/* Icon */}
      <div className="shrink-0">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:shadow-glow transition-all duration-500">
          <IconComponent className="w-8 h-8 text-white transition-colors duration-300" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {benefit.title}
        </h3>
        <p className="text-white/70 text-sm leading-relaxed mb-3">
          {benefit.description}
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          {benefit.highlight}
        </div>
      </div>
    </div>
  );
};

const WhyUsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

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

      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="section-padding relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header - Centered */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Why EquiRise
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            We combine decades of market expertise with cutting-edge analytics to deliver 
            investment strategies that consistently outperform expectations.
          </p>
        </div>

        {/* Stats Grid - Centered */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="glass-dark rounded-2xl p-6 text-center">
            <p className="text-4xl font-display font-bold text-white mb-2">500+</p>
            <p className="text-sm text-white/60">Happy Clients</p>
          </div>
          <div className="glass-dark rounded-2xl p-6 text-center">
            <p className="text-4xl font-display font-bold text-white mb-2">96%</p>
            <p className="text-sm text-white/60">Success Rate</p>
          </div>
          <div className="glass-dark rounded-2xl p-6 text-center">
            <p className="text-4xl font-display font-bold text-white mb-2">15+</p>
            <p className="text-sm text-white/60">Years Experience</p>
          </div>
          <div className="glass-dark rounded-2xl p-6 text-center">
            <p className="text-4xl font-display font-bold text-primary mb-2">24/7</p>
            <p className="text-sm text-white/60">Support Available</p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="glass-dark rounded-2xl overflow-hidden">
              <BenefitCard benefit={benefit} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
