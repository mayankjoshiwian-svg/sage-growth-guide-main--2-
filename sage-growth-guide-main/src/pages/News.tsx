import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Calendar, Clock, ArrowRight, TrendingUp, BookOpen, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const featuredArticle = {
  category: "Market Analysis",
  title: "Q4 2024: Market Outlook and Investment Strategies for the New Year",
  excerpt: "As we approach the final quarter, discover key trends shaping the market and strategic moves to position your portfolio for success in 2025.",
  date: "December 15, 2024",
  readTime: "8 min read",
  image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop",
};

const articles = [
  {
    category: "Investment Guide",
    title: "Understanding Rights Issues: A Complete Guide for Investors",
    excerpt: "Learn how rights issues work and how they can benefit your investment portfolio.",
    date: "December 12, 2024",
    readTime: "6 min read",
    icon: BookOpen,
  },
  {
    category: "Market Insights",
    title: "Top 5 Sectors to Watch in 2025",
    excerpt: "Our analysts identify the most promising sectors for growth in the coming year.",
    date: "December 10, 2024",
    readTime: "5 min read",
    icon: TrendingUp,
  },
  {
    category: "Strategy",
    title: "Building a Recession-Proof Portfolio",
    excerpt: "Strategies to protect your investments during economic uncertainty.",
    date: "December 8, 2024",
    readTime: "7 min read",
    icon: Lightbulb,
  },
  {
    category: "Education",
    title: "Preferential Allotment vs Private Placement: Key Differences",
    excerpt: "A detailed comparison of two popular capital-raising mechanisms.",
    date: "December 5, 2024",
    readTime: "4 min read",
    icon: BookOpen,
  },
  {
    category: "Market Update",
    title: "RBI Policy Impact: What It Means for Your Investments",
    excerpt: "Breaking down the latest RBI decisions and their market implications.",
    date: "December 3, 2024",
    readTime: "5 min read",
    icon: TrendingUp,
  },
  {
    category: "Advisory",
    title: "When to Rebalance Your Portfolio: A Complete Guide",
    excerpt: "Learn the signs that indicate it's time to review your investment allocation.",
    date: "December 1, 2024",
    readTime: "6 min read",
    icon: Lightbulb,
  },
];

const News = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const articlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      gsap.fromTo(
        articlesRef.current?.querySelectorAll(".article-card") || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: articlesRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Helmet>
        <title>News & Insights | EquiRise Advisors</title>
        <meta
          name="description"
          content="Stay informed with the latest market analysis, investment strategies, and financial insights from EquiRise Advisors."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24">
          {/* Hero */}
          <section className="section-padding bg-secondary/30">
            <div className="container-custom">
              <div ref={heroRef} className="text-center mb-16">
                <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                  News & Insights
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
                  Market Intelligence
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Expert analysis, market trends, and investment strategies to keep you 
                  informed and ahead of the curve.
                </p>
              </div>

              {/* Featured Article */}
              <div className="glass-card rounded-3xl overflow-hidden hover-lift cursor-pointer group">
                <div className="grid lg:grid-cols-2">
                  <div className="aspect-video lg:aspect-auto relative overflow-hidden">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent lg:bg-gradient-to-r" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      Featured
                    </span>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <span className="text-primary text-sm font-semibold mb-3">
                      {featuredArticle.category}
                    </span>
                    <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {featuredArticle.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featuredArticle.readTime}
                      </span>
                    </div>
                    <Button variant="hero" className="w-fit group/btn">
                      Read Article
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Articles Grid */}
          <section className="section-padding bg-background">
            <div className="container-custom">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                  Latest Articles
                </h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">All</Button>
                  <Button variant="ghost" size="sm">Analysis</Button>
                  <Button variant="ghost" size="sm">Guides</Button>
                  <Button variant="ghost" size="sm">Strategy</Button>
                </div>
              </div>

              <div ref={articlesRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => {
                  const IconComponent = article.icon;
                  return (
                    <article
                      key={article.title}
                      className="article-card glass-card rounded-2xl p-6 hover-lift cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-primary text-sm font-semibold">
                          {article.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {article.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {article.readTime}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Articles
                </Button>
              </div>
            </div>
          </section>

          {/* Newsletter CTA */}
          <section className="py-20" style={{ background: "var(--gradient-hero)" }}>
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-background mb-4">
                  Stay Ahead of the Market
                </h2>
                <p className="text-background/70 mb-8">
                  Subscribe to our newsletter for weekly market insights, investment tips, 
                  and exclusive analysis delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 h-12 px-4 rounded-xl bg-background/10 border border-background/20 text-background placeholder:text-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button variant="hero" size="default">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default News;
