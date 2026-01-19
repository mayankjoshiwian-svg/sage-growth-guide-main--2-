import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, TrendingUp, Award, Target } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface MetricProps {
  icon: React.ComponentType<{ className?: string }>;
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const metrics: MetricProps[] = [
  { icon: Users, value: 500, suffix: "+", label: "Clients Served" },
  { icon: TrendingUp, value: 200, suffix: "Cr+", prefix: "₹", label: "Assets Under Management" },
  { icon: Award, value: 15, suffix: "+", label: "Years of Experience" },
  { icon: Target, value: 96, suffix: "%", label: "Client Success Rate" },
];

const AnimatedCounter = ({ value, suffix, prefix = "", duration = 2 }: { value: number; suffix: string; prefix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: counterRef.current,
      start: "top 85%",
      onEnter: () => {
        if (!hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(value * easeOut));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          animate();
        }
      },
    });

    return () => trigger.kill();
  }, [value, duration]);

  return (
    <span ref={counterRef} className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">
      {prefix}{count}{suffix}
    </span>
  );
};

const TrustMetricsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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
    <section ref={sectionRef} className="py-16 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground mb-2">
            Trusted by Investors Across India
          </h2>
          <p className="text-primary-foreground/70 text-sm">
            Historical performance indicators (illustrative)
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => {
            const IconComponent = metric.icon;
            return (
              <div
                key={metric.label}
                className="glass-dark rounded-2xl p-6 text-center group hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-all duration-300">
                  <IconComponent className="w-7 h-7 text-primary-foreground" />
                </div>
                <AnimatedCounter value={metric.value} suffix={metric.suffix} prefix={metric.prefix} />
                <p className="text-primary-foreground/70 text-sm mt-2">{metric.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustMetricsSection;
