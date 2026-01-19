import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ChevronDown, Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = ["All", "Membership", "Investments", "Security & Privacy", "Advisory Process"];

const faqs = [
  {
    category: "Membership",
    question: "What membership plans do you offer?",
    answer: "We offer three membership tiers: Basic (ideal for beginners), Pro (our most popular plan with dedicated advisor), and Elite (comprehensive wealth management with 24/7 access). Each plan is designed to match different investment goals and portfolio sizes.",
  },
  {
    category: "Membership",
    question: "Can I upgrade or downgrade my plan?",
    answer: "Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will be applied at the start of your next billing cycle. Contact your advisor or use the dashboard to manage your subscription.",
  },
  {
    category: "Membership",
    question: "Is there a minimum investment requirement?",
    answer: "Our Basic plan has no minimum investment requirement. Pro members typically start with ₹10 lakhs, and Elite membership is designed for portfolios of ₹1 crore and above.",
  },
  {
    category: "Investments",
    question: "What types of investments do you recommend?",
    answer: "We primarily focus on equity investments including direct stocks, mutual funds, and ETFs. Our recommendations are based on thorough research, risk assessment, and alignment with your financial goals.",
  },
  {
    category: "Investments",
    question: "How do you select stocks for recommendation?",
    answer: "Our research team uses a combination of fundamental analysis, technical indicators, and market sentiment analysis. Each recommendation goes through a rigorous review process before reaching clients.",
  },
  {
    category: "Investments",
    question: "What is your historical performance?",
    answer: "Our model portfolios have delivered an average annual return of 28.5% over the past 5 years. However, past performance is not indicative of future results. We focus on risk-adjusted returns and capital preservation.",
  },
  {
    category: "Security & Privacy",
    question: "How is my personal data protected?",
    answer: "We use bank-grade encryption (256-bit SSL) for all data transmission and storage. Your personal and financial information is never shared with third parties without your explicit consent.",
  },
  {
    category: "Security & Privacy",
    question: "Is EquiRise Advisors regulated?",
    answer: "Yes, we are registered with SEBI (Securities and Exchange Board of India) as an Investment Advisor. We adhere to all regulatory requirements and maintain complete transparency in our operations.",
  },
  {
    category: "Security & Privacy",
    question: "How can I access my account information?",
    answer: "You can access your account through our secure client portal or mobile app. We also provide regular email reports and your dedicated advisor is always available for queries.",
  },
  {
    category: "Advisory Process",
    question: "How do I get started with EquiRise?",
    answer: "Simply schedule a free consultation through our website. During this call, we'll understand your financial goals, risk tolerance, and investment timeline. Based on this, we'll recommend a suitable membership plan.",
  },
  {
    category: "Advisory Process",
    question: "How often will I interact with my advisor?",
    answer: "Interaction frequency depends on your plan. Basic members receive monthly check-ins, Pro members get weekly updates and quarterly strategy calls, while Elite members have unlimited access to their dedicated advisor.",
  },
  {
    category: "Advisory Process",
    question: "Can I speak with an advisor before signing up?",
    answer: "Absolutely! We offer a free 30-minute consultation to all prospective clients. This helps us understand your needs and allows you to evaluate our services before making any commitment.",
  },
];

const FAQ = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | EquiRise Advisors</title>
        <meta name="description" content="Find answers to common questions about EquiRise Advisors' membership plans, investment advisory services, security, and more." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="pt-32 pb-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="container-custom text-center">
            <p className="text-primary-foreground/70 font-semibold text-sm uppercase tracking-wider mb-4">
              FAQ
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
              How Can We Help?
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto mb-8">
              Find answers to common questions about our services, membership plans, and investment process.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="section-padding">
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

            {/* FAQ Accordion */}
            <div className="max-w-3xl mx-auto space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="glass-card rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div>
                      <span className="text-xs text-primary font-medium uppercase tracking-wider">
                        {faq.category}
                      </span>
                      <h3 className="text-lg font-display font-semibold text-foreground mt-1">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? "max-h-96 pb-6" : "max-h-0"
                    }`}
                  >
                    <p className="px-6 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {filteredFaqs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No questions found matching your search.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="container-custom text-center">
            <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Our team is here to help. Reach out to us and we'll get back to you within 24 hours.
            </p>
            <Link to="/#contact">
              <Button variant="glass" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Contact Us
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

export default FAQ;
