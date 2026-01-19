import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Privacy = () => (
  <>
    <Helmet><title>Privacy Policy | EquiRise Advisors</title></Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-16">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-display font-bold text-foreground mb-8">Privacy Policy</h1>
          <div className="prose prose-lg text-muted-foreground space-y-6">
            <p>Last updated: January 2024</p>
            <h2 className="text-xl font-display font-bold text-foreground">1. Information We Collect</h2>
            <p>We collect personal information you provide directly, including name, email, phone number, and financial information necessary for our advisory services.</p>
            <h2 className="text-xl font-display font-bold text-foreground">2. How We Use Your Information</h2>
            <p>Your information is used to provide investment advisory services, communicate with you, and improve our services.</p>
            <h2 className="text-xl font-display font-bold text-foreground">3. Data Security</h2>
            <p>We implement bank-grade encryption (256-bit SSL) and follow industry best practices to protect your data.</p>
            <h2 className="text-xl font-display font-bold text-foreground">4. Contact Us</h2>
            <p>For privacy concerns, contact us at privacy@equiriseadvisors.com</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default Privacy;
