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
import SoulSection from "@/components/sections/SoulSection";
import BrandMarquee from "@/components/sections/BrandMarquee";
import VisionSection from "@/components/sections/VisionSection";
import SpaceGivesBackSection from "@/components/sections/SpaceGivesBackSection";
import NoteSection from "@/components/sections/NoteSection";


export default function Home() {
  return (
    <main>
      {/* <Navbar /> */}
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
     <SoulSection />
     <ValuesSection />
     <BrandMarquee />
     <VisionSection />
     <SpaceGivesBackSection />
     <NoteSection />
     {/* <Footer /> */}
    </main>
  );
}
