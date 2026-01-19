import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  LineChart, 
  Shield, 
  Users, 
  Target, 
  Eye,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import TrustMetricsSection from "@/components/sections/TrustMetricsSection";

gsap.registerPlugin(ScrollTrigger);

const philosophyPoints = [
  {
    icon: Brain,
    title: "Data-Driven Decision Making",
    description: "Every investment recommendation is backed by rigorous research, quantitative analysis, and market intelligence. We don't rely on gut feelings – we trust data.",
  },
  {
    icon: Eye,
    title: "Transparency & Compliance",
    description: "Clear, upfront pricing with no hidden charges. Detailed performance reports give you full visibility into your portfolio's returns, risks, and fees.",
  },
  {
    icon: Users,
    title: "Client-First Approach",
    description: "Your goals are our priority. We take the time to understand your unique financial situation, risk tolerance, and aspirations before crafting personalized strategies.",
  },
  {
    icon: Shield,
    title: "Capital Protection",
    description: "We believe in protecting your wealth first. Our risk management frameworks ensure your capital is safeguarded while pursuing sustainable growth.",
  },
];

const differentiators = [
  "Research-backed investment decisions",
  "Personalized portfolio strategies",
  "Active risk management",
  "Regular performance reporting",
  "Dedicated relationship managers",
  "24/7 client support",
  "Zero hidden fees",
  "Regulatory compliance",
];

const WhyUs = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        philosophyRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: philosophyRef.current,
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
        <title>Why Choose Us | EquiRise Advisors</title>
        <meta name="description" content="Discover why investors trust EquiRise Advisors for their wealth management needs. Learn about our philosophy, transparency, and client-first approach." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-16" style={{ background: "var(--gradient-hero)" }}>
          <div ref={heroRef} className="container-custom text-center">
            <p className="text-primary-foreground/70 font-semibold text-sm uppercase tracking-wider mb-4">
              Why Choose Us
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Your Trusted Partner in Wealth Creation
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              We combine decades of market expertise with cutting-edge analytics to deliver 
              investment strategies that consistently outperform expectations.
            </p>
          </div>
        </section>

        {/* Trust Metrics */}
        <TrustMetricsSection />

        {/* Our Philosophy */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-16">
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                Our Philosophy
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Principles That Guide Our Approach
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our investment philosophy is built on four fundamental pillars that ensure 
                consistent, risk-adjusted returns for our clients.
              </p>
            </div>

            <div ref={philosophyRef} className="grid md:grid-cols-2 gap-8">
              {philosophyPoints.map((point) => {
                const IconComponent = point.icon;
                return (
                  <div
                    key={point.title}
                    className="group glass-card rounded-3xl p-8 hover-lift"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-glow transition-all duration-500">
                      <IconComponent className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* What Sets Us Apart */}
        <section className="section-padding bg-secondary/30">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                  What Sets Us Apart
                </p>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                  Excellence in Every Aspect
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  At EquiRise Advisors, we don't just manage money – we build lasting relationships 
                  based on trust, transparency, and results. Our commitment to excellence is reflected 
                  in everything we do.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {differentiators.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 rounded-2xl bg-primary/10">
                    <p className="text-4xl font-display font-bold text-foreground mb-2">500+</p>
                    <p className="text-sm text-muted-foreground">Happy Clients</p>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-primary/10">
                    <p className="text-4xl font-display font-bold text-foreground mb-2">96%</p>
                    <p className="text-sm text-muted-foreground">Success Rate</p>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-primary/10">
                    <p className="text-4xl font-display font-bold text-foreground mb-2">15+</p>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-primary/10">
                    <p className="text-4xl font-display font-bold text-primary mb-2">24/7</p>
                    <p className="text-sm text-muted-foreground">Support Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="container-custom text-center">
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
              Ready to Experience the Difference?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Join hundreds of satisfied investors who have trusted us with their wealth creation journey.
            </p>
            <Link to="/#contact">
              <Button variant="glass" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Get Started Today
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

export default WhyUs;
