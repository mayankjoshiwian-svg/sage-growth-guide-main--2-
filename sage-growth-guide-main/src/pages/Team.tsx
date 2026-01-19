import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Linkedin, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: "Rajesh Kumar",
    designation: "Founder & CEO",
    experience: "20+ years",
    certifications: ["CFA", "CFP", "MBA Finance"],
    bio: "Former VP at Goldman Sachs with expertise in equity research and portfolio management.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Priya Sharma",
    designation: "Chief Investment Officer",
    experience: "18+ years",
    certifications: ["CFA", "FRM", "CA"],
    bio: "Led research teams at Morgan Stanley and ICICI Securities before joining EquiRise.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Amit Patel",
    designation: "Head of Research",
    experience: "15+ years",
    certifications: ["CFA", "MBA", "CMT"],
    bio: "Specializes in quantitative analysis and has developed proprietary stock screening models.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Sneha Reddy",
    designation: "Senior Portfolio Manager",
    experience: "12+ years",
    certifications: ["CFP", "CIIA", "MBA"],
    bio: "Expert in multi-asset portfolio construction with focus on risk-adjusted returns.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Vikram Singh",
    designation: "Director - Wealth Advisory",
    experience: "14+ years",
    certifications: ["CWM", "CFP", "MBA"],
    bio: "Specializes in HNI wealth management and estate planning strategies.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Meera Nair",
    designation: "Head of Client Relations",
    experience: "10+ years",
    certifications: ["MBA", "NISM Certified"],
    bio: "Ensures exceptional client experience and leads our dedicated support team.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
  },
];

const Team = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        teamRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: teamRef.current,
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
        <title>Our Team | EquiRise Advisors</title>
        <meta name="description" content="Meet the experienced team of investment professionals at EquiRise Advisors. Our advisors bring decades of combined experience in wealth management." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-16" style={{ background: "var(--gradient-hero)" }}>
          <div ref={heroRef} className="container-custom text-center">
            <p className="text-primary-foreground/70 font-semibold text-sm uppercase tracking-wider mb-4">
              Our Team
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Meet Our Expert Advisors
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Our team combines decades of experience in investment banking, equity research, 
              and wealth management to deliver exceptional results for our clients.
            </p>
          </div>
        </section>

        {/* Team Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div ref={teamRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="group glass-card rounded-3xl overflow-hidden hover-lift"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-display font-bold text-white">{member.name}</h3>
                      <p className="text-white/80 text-sm">{member.designation}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {member.experience}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {member.bio}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {member.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="px-2 py-1 rounded bg-secondary text-foreground text-xs font-medium"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                      <a
                        href="#"
                        className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        href="#"
                        className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="container-custom text-center">
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
              Ready to Work With Our Experts?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Schedule a consultation with one of our advisors to discuss your investment goals.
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

export default Team;
