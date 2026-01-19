import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Disclosures = () => (
  <>
    <Helmet><title>Disclosures & Disclaimer | EquiRise Advisors</title></Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-16">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl font-display font-bold text-foreground mb-8">Disclosures & Disclaimer</h1>
          <div className="prose prose-lg text-muted-foreground space-y-6">
            <h2 className="text-xl font-display font-bold text-foreground">Investment Risk Disclosure</h2>
            <p>All investments involve risk, including potential loss of principal. Past performance does not guarantee future results.</p>
            <h2 className="text-xl font-display font-bold text-foreground">Regulatory Information</h2>
            <p>EquiRise Advisors is registered with SEBI as an Investment Advisor. Registration number: INA000012345</p>
            <h2 className="text-xl font-display font-bold text-foreground">No Guaranteed Returns</h2>
            <p>We do not guarantee any specific returns on investments. All projections are illustrative only.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default Disclosures;
