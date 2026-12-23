import HeroSection from "../components/HeroSection";
import ApproachSection from "../components/ApproachSection";
import ServicesSection from "../components/ServicesSection";
import CommitmentsSection from "../components/CommitmentsSection";
import IndustriesSection from "../components/IndustriesSection";
import ProcessSection from "../components/ProcessSection";
import FounderSection from "../components/FounderSection";
import TestimonialsSection from "../components/TestimonialsSection";
import InsightsSection from "../components/InsightsSection";
import FaqSection from "../components/FaqSection";
import BottomCtaSection from "../components/BottomCtaSection";

export default function Home() {
  return (
    <div className="bg-[#F8FAFC] text-[#0E2442] font-sans">
      <HeroSection />
      <ApproachSection />
      <ServicesSection />
      <CommitmentsSection />
      <IndustriesSection />
      <ProcessSection />
      <FounderSection />
      <TestimonialsSection />
      <InsightsSection />
      <FaqSection />
      <BottomCtaSection />
    </div>
  );
}
