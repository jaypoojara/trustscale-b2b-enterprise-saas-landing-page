import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogoMarquee from "@/components/LogoMarquee";
import FeaturesSection from "@/components/FeaturesSection";
import ROICalculator from "@/components/ROICalculator";
import CaseStudies from "@/components/CaseStudies";
import SecurityCompliance from "@/components/SecurityCompliance";
import IntegrationGrid from "@/components/IntegrationGrid";
import PricingTable from "@/components/PricingTable";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <LogoMarquee />
        <FeaturesSection />
        <ROICalculator />
        <CaseStudies />
        <SecurityCompliance />
        <IntegrationGrid />
        <PricingTable />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
