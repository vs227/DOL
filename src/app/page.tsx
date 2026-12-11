import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { EditorialIntroSection } from "@/components/home/EditorialIntroSection";
import { SpicePortfolioSection } from "@/components/home/SpicePortfolioSection";
import { FlagshipTurmericSection } from "@/components/home/FlagshipTurmericSection";
import { IndiaOriginMapSection } from "@/components/home/IndiaOriginMapSection";
import { QualityAssuranceSection } from "@/components/home/QualityAssuranceSection";
import { SupplyChainJourneySection } from "@/components/home/SupplyChainJourneySection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { PackagingSection } from "@/components/home/PackagingSection";
import { GlobalTradeSection } from "@/components/home/GlobalTradeSection";
import { RfqConversionSection } from "@/components/home/RfqConversionSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <EditorialIntroSection />
        <SpicePortfolioSection />
        <FlagshipTurmericSection />
        <IndiaOriginMapSection />
        <QualityAssuranceSection />
        <SupplyChainJourneySection />
        <IndustriesSection />
        <PackagingSection />
        <GlobalTradeSection />
        <RfqConversionSection />
      </main>
      <Footer />
    </div>
  );
}
