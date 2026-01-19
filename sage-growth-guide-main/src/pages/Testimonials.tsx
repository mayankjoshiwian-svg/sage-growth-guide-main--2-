import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Anand M.",
    location: "Mumbai",
    rating: 5,
    text: "EquiRise has transformed how I approach investing. Their research-backed recommendations have consistently delivered excellent returns. The personalized attention from my advisor is exceptional.",
    plan: "Elite Member",
    since: "2021",
  },
  {
    name: "Priya S.",
    location: "Bangalore",
    rating: 5,
    text: "After trying multiple advisory services, I finally found one that truly understands my goals. The transparency in fees and the quality of research reports are unmatched.",
    plan: "Pro Member",
    since: "2022",
  },
  {
    name: "Rahul K.",
    location: "Delhi",
    rating: 5,
    text: "The team at EquiRise helped me navigate the volatile markets of 2023 with confidence. Their risk management approach protected my portfolio during uncertain times.",
    plan: "Pro Member",
    since: "2022",
  },
  {
    name: "Sunita R.",
    location: "Chennai",
    rating: 5,
    text: "As a first-time investor, I was hesitant about entering the stock market. The Basic plan gave me the perfect introduction with easy-to-understand insights.",
    plan: "Basic Member",
    since: "2023",
  },
  {
    name: "Vikram T.",
    location: "Pune",
    rating: 5,
    text: "The quarterly strategy calls with my advisor are incredibly valuable. We discuss not just investments but comprehensive wealth planning. Highly recommended!",
    plan: "Elite Member",
    since: "2020",
  },
  {
    name: "Meera J.",
    location: "Hyderabad",
    rating: 4,
    text: "Great service and professional team. The mobile app makes tracking my portfolio easy. Would love to see more educational content for beginners.",
    plan: "Pro Member",
    since: "2023",
  },
  {
    name: "Arjun P.",
    location: "Ahmedabad",
    rating: 5,
    text: "EquiRise's focus on capital preservation first has helped me build wealth steadily. No get-rich-quick schemes, just solid, disciplined investing.",
    plan: "Elite Member",
    since: "2021",
  },
  {
    name: "Kavitha N.",
    location: "Kolkata",
    rating: 5,
    text: "The team helped me restructure my portfolio during the pandemic. Their calm, data-driven approach during market panic was reassuring.",
    plan: "Pro Member",
    since: "2020",
  },
  {
    name: "Deepak S.",
    location: "Jaipur",
    rating: 5,
    text: "Transparent, professional, and results-oriented. The regular performance reports keep me informed without overwhelming me with jargon.",
    plan: "Basic Member",
    since: "2023",
  },
];

const stats = [
  { value: "4.8/5", label: "Average Rating" },
  { value: "500+", label: "Happy Clients" },
  { value: "95%", label: "Client Retention" },
  { value: "96%", label: "Would Recommend" },
];

const Testimonials = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        gridRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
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
        <title>Client Testimonials | EquiRise Advisors</title>
        <meta name="description" content="Read what our clients say about their experience with EquiRise Advisors. Real stories from real investors about their wealth creation journey." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-16" style={{ background: "var(--gradient-hero)" }}>
          <div ref={heroRef} className="container-custom text-center">
            <p className="text-primary-foreground/70 font-semibold text-sm uppercase tracking-wider mb-4">
              Testimonials
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              What Our Clients Say
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-12">
              Real stories from investors who have trusted us with their wealth creation journey. 
              Discover how we've helped them achieve their financial goals.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-dark rounded-2xl p-6 text-center">
                  <p className="text-3xl font-display font-bold text-primary-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="glass-card rounded-3xl p-6 hover-lift"
                >
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />
                  
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < testimonial.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="font-display font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-primary font-medium">{testimonial.plan}</p>
                      <p className="text-xs text-muted-foreground">Since {testimonial.since}</p>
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
              Join Our Growing Community
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Start your investment journey today and become part of our success stories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth?mode=register">
                <Button variant="glass" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/#contact">
                <Button variant="glass" size="lg" className="bg-transparent border-white/20 text-white hover:bg-white/10">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Testimonials;
