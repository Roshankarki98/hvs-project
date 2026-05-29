"use client";

import { Footer } from "./layout/Footer";
import { Navbar } from "./layout/Navbar";
import { AboutSection } from "./sections/AboutSection";
import { BrickManufacturingSection } from "./sections/BrickManufacturingSection";
import { CapabilitiesSection } from "./sections/CapabilitiesSection";
import { CareersSection } from "./sections/CareersSection";
import { CompletedProjectsSection } from "./sections/CompletedProjectsSection";
import { ContactSection } from "./sections/ContactSection";
import { EngineeringSection } from "./sections/EngineeringSection";
import { ExecutionSection } from "./sections/ExecutionSection";
import { HeroSection } from "./sections/HeroSection";
import { HistorySection } from "./sections/HistorySection";
import { InfrastructureSection } from "./sections/InfrastructureSection";
import { NewsSection } from "./sections/NewsSection";
import { OngoingProjectsSection } from "./sections/OngoingProjectsSection";
import { OxygenPlantSection } from "./sections/OxygenPlantSection";
import { RegionalImpactSection } from "./sections/RegionalImpactSection";
import { StatsSection } from "./sections/StatsSection";
import { PageLoader } from "./ui/PageLoader";
import { ScrollProgress } from "./ui/ScrollProgress";

export function HomePage() {
  return (
    <div className="relative bg-[#040506] text-zinc-100">
      <PageLoader />
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[30%] left-[20%] h-[600px] w-[600px] rounded-full bg-orange-600/[0.04] blur-[150px]" />
        <div className="absolute top-[40%] -right-[10%] h-[500px] w-[500px] rounded-full bg-amber-500/[0.03] blur-[130px]" />
      </div>

      <ScrollProgress />
      <Navbar />
      <main className="relative z-[1]">
        <HeroSection />
        <AboutSection />
        <HistorySection />
        <StatsSection />
        <CapabilitiesSection />
        <EngineeringSection />
        <ExecutionSection />
        <OngoingProjectsSection />
        <CompletedProjectsSection />
        <InfrastructureSection />
        <RegionalImpactSection />
        <OxygenPlantSection />
        <BrickManufacturingSection />
        <NewsSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
