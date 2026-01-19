import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Market Analysis", "Investment Tips", "Wealth Planning", "Industry News"];

const blogPosts = [
  {
    id: 1,
    title: "5 Key Indicators for Stock Selection in 2024",
    excerpt: "Learn the essential metrics our research team uses to identify high-potential stocks in the current market environment.",
    category: "Investment Tips",
    date: "January 15, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop",
    featured: true,
  },
  {
    id: 2,
    title: "Understanding Market Volatility: A Guide for Long-term Investors",
    excerpt: "How to stay calm and make rational decisions during periods of market turbulence.",
    category: "Market Analysis",
    date: "January 12, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    id: 3,
    title: "Tax-Efficient Investing Strategies for High Earners",
    excerpt: "Maximize your after-tax returns with these proven strategies for tax optimization.",
    category: "Wealth Planning",
    date: "January 10, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    id: 4,
    title: "RBI Policy Impact on Equity Markets: What to Expect",
    excerpt: "Analysis of recent monetary policy decisions and their implications for stock investors.",
    category: "Industry News",
    date: "January 8, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    id: 5,
    title: "Building a Diversified Portfolio: Beyond Stocks",
    excerpt: "Why multi-asset allocation is crucial for long-term wealth preservation and growth.",
    category: "Investment Tips",
    date: "January 5, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    featured: false,
  },
  {
    id: 6,
    title: "Q4 2023 Market Review: Lessons for 2024",
    excerpt: "A comprehensive analysis of market performance and key takeaways for the new year.",
    category: "Market Analysis",
    date: "January 2, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    featured: false,
  },
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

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
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <Helmet>
        <title>Blog & Insights | EquiRise Advisors</title>
        <meta name="description" content="Stay informed with the latest market analysis, investment tips, and wealth planning insights from EquiRise Advisors." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-16" style={{ background: "var(--gradient-hero)" }}>
          <div ref={heroRef} className="container-custom text-center">
            <p className="text-primary-foreground/70 font-semibold text-sm uppercase tracking-wider mb-4">
              Blog & Insights
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              Market Insights & Investment Tips
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
              Stay informed with the latest market analysis, investment strategies, 
              and wealth planning insights from our expert team.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-xl bg-white"
              />
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && selectedCategory === "All" && !searchQuery && (
          <section className="py-12">
            <div className="container-custom">
              <div className="glass-card rounded-3xl overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  <div className="h-64 lg:h-auto">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 w-fit">
                      Featured
                    </span>
                    <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {featuredPost.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    <Button variant="hero" className="w-fit group">
                      Read Article
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Blog Grid */}
        <section className="section-padding pt-8">
          <div className="container-custom">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Posts Grid */}
            <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <article
                  key={post.id}
                  className="group glass-card rounded-3xl overflow-hidden hover-lift"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-primary font-medium uppercase tracking-wider">
                      {post.category}
                    </span>
                    <h3 className="text-lg font-display font-bold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary p-0 hover:bg-transparent group/btn">
                        Read
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {regularPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No articles found matching your criteria.</p>
              </div>
            )}

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="container-custom text-center">
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Get weekly market insights and investment tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-12 rounded-xl bg-white flex-1"
              />
              <Button variant="glass" className="h-12 bg-white/10 border-white/20 text-white hover:bg-white/20">
                Subscribe
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Blog;
