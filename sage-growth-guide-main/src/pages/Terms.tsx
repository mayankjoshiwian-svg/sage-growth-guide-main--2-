import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Terms = () => (
  <>
    <Helmet><title>Terms of Use | EquiRise Advisors</title></Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-16">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-display font-bold text-foreground mb-8">Terms of Use</h1>
          <div className="prose prose-lg text-muted-foreground space-y-6">
            <p>Last updated: January 2024</p>
            <h2 className="text-xl font-display font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>By accessing our services, you agree to these terms and our privacy policy.</p>
            <h2 className="text-xl font-display font-bold text-foreground">2. Investment Disclaimer</h2>
            <p>Investment advisory services carry inherent risks. Past performance is not indicative of future results.</p>
            <h2 className="text-xl font-display font-bold text-foreground">3. User Responsibilities</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default Terms;
