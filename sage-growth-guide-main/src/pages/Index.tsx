import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StockTickerSection from "@/components/sections/StockTickerSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import AboutSection from "@/components/sections/AboutSection";
import MissionSection from "@/components/sections/MissionSection";
import ContactSection from "@/components/sections/ContactSection";
import TrustMetricsSection from "@/components/sections/TrustMetricsSection";
import MembershipSection from "@/components/sections/MembershipSection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>EquiRise Advisors | Strategic Investment & Wealth Creation</title>
        <meta
          name="description"
          content="EquiRise Advisors is your trusted partner in strategic wealth creation. We combine market intelligence with disciplined investment strategies to help you build lasting prosperity."
        />
        <meta name="keywords" content="investment advisory, wealth management, stock market, portfolio management, financial planning, equity investment" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <StockTickerSection />
          <TrustMetricsSection />
          <ServicesSection />
          <WhyUsSection />
          <MembershipSection />
          <AboutSection />
          <MissionSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
