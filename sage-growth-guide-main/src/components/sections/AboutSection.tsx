import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Eye, Lightbulb, LineChart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const values = [
  { icon: Shield, label: "Capital Protection" },
  { icon: Eye, label: "Long-term Vision" },
  { icon: Lightbulb, label: "Data-driven Insights" },
  { icon: LineChart, label: "Sustainable Growth" },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        valuesRef.current?.children || [],
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: valuesRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-1/4 left-0 w-1/3 h-96 bg-gradient-to-r from-primary/5 to-transparent" />
        <div className="absolute bottom-1/4 right-0 w-1/3 h-96 bg-gradient-to-l from-accent/5 to-transparent" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto">
          <div ref={contentRef} className="text-center">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              A Strategic Partner in{" "}
              <span className="gradient-text">Wealth Creation</span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Equirise Advisors is committed to building wealth with precision, discipline, 
                and a long-term perspective. We specialize in equity-driven investment advisory, 
                offering strategies rooted in market intelligence, data-backed research, and 
                risk-aligned decision-making.
              </p>
              <p>
                Our philosophy is simple yet powerful — <span className="text-foreground font-medium">protect capital, 
                pursue sustainable growth, and compound value over time</span>. Rather than chasing 
                market noise, we focus on identifying reliable opportunities that strengthen 
                portfolios and elevate returns without compromising stability.
              </p>
              <p>
                With a measured approach to investing and a deep understanding of market behavior, 
                Equirise Advisors delivers advisory that is both growth-focused and resilient. 
                We strive to be more than financial consultants — we aim to be a strategic partner 
                who helps you navigate volatility, deploy capital confidently, and build a legacy 
                through smart, structured investing.
              </p>
            </div>

            {/* Core Values */}
            <div ref={valuesRef} className="flex flex-wrap justify-center gap-4 mt-12">
              {values.map((value) => {
                const IconComponent = value.icon;
                return (
                  <div
                    key={value.label}
                    className="flex items-center gap-3 px-5 py-3 rounded-full bg-primary/10 border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300"
                  >
                    <IconComponent className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">{value.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
