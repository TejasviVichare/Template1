import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import FeatureSection from "@/components/sections/FeatureSection";
import { features } from "@/data/features";
import ServicesSection from "@/components/sections/ServicesSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layout/Footer";
import ValuesSection from "@/components/sections/ValuesSection";


export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <IntroSection />
 {features.map((feature, index) => (
        <FeatureSection
          key={index}
          {...feature}
        />
      ))}
      <ServicesSection />
     <CTASection />
     <ValuesSection />
     <Footer />
    </main>
  );
}
