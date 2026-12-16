import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { OnionProductsSection } from "@/components/home/OnionProductsSection";
import { MaharashtraSourcingSection } from "@/components/home/MaharashtraSourcingSection";
import { QualityPackingSection } from "@/components/home/QualityPackingSection";
import { ExportMarketsSection } from "@/components/home/ExportMarketsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-light">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <OnionProductsSection />
        <MaharashtraSourcingSection />
        <QualityPackingSection />
        <ExportMarketsSection />
        <AboutSection />
        <EnquirySection />
      </main>
      <Footer />
    </div>
  );
}
