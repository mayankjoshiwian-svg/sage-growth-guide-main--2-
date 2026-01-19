import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Target, Brain, Clock, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Brain,
    title: "Intelligence",
    description: "Data-driven decisions backed by rigorous market analysis",
  },
  {
    icon: Target,
    title: "Discipline",
    description: "Consistent execution of proven investment frameworks",
  },
  {
    icon: Clock,
    title: "Long-term Value",
    description: "Focus on sustainable wealth creation over quick gains",
  },
];

const MissionSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
        .fromTo(
          contentRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          pillarsRef.current?.children || [],
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15 },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="mission" ref={sectionRef} className="section-padding bg-secondary/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Mission Statement */}
          <div>
            <div ref={titleRef}>
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                Our Mission
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
                To Build Wealth Through{" "}
                <span className="gradient-text">Discipline, Intelligence</span>{" "}
                & Long-Term Value
              </h2>
            </div>

            <div ref={contentRef} className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                At Equirise Advisors, our mission is to elevate the way investors build wealth 
                by replacing speculation with research, emotion with clarity, and short-term 
                thinking with strategic discipline.
              </p>
              <p>
                We are committed to guiding individuals toward smarter investment choices that 
                strengthen portfolios today and compound value for tomorrow. We strive to simplify 
                complex markets through transparent advisory, rigorous analysis, and a structured 
                approach to equity investing.
              </p>
              <p className="text-foreground font-medium">
                Our purpose is not just to manage money, but to cultivate informed investors 
                who grow their capital responsibly and sustainably.
              </p>
              <p>
                By aligning every recommendation with data, risk awareness, and client-specific 
                goals, we aim to deliver advisory that is trustworthy, consistent, and built 
                to withstand market cycles.
              </p>
            </div>

            {/* Checkmarks */}
            <div className="mt-8 space-y-3">
              {["Research-backed decisions", "Risk-aligned strategies", "Consistent performance"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Pillars */}
          <div ref={pillarsRef} className="space-y-6">
            {pillars.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group glass-card rounded-3xl p-8 hover-lift"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:shadow-glow transition-all duration-500">
                      <IconComponent className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-muted-foreground">{pillar.description}</p>
                    </div>
                  </div>

                  {/* Progress Bar Decoration */}
                  <div className="mt-6 h-1 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full group-hover:w-full transition-all duration-700"
                      style={{ width: `${(index + 1) * 33}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
