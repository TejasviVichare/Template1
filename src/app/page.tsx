import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import FeatureSection from "@/components/sections/FeatureSection";
import { features } from "@/data/features";
import ServicesSection from "@/components/sections/ServicesSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layout/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <IntroSection />
      {features.map((feature) => (
      <FeatureSection
        key={feature.id}
        title={feature.title}
        subtitle={feature.subtitle}
        buttonText={feature.buttonText}
        buttonHref={feature.buttonHref}
        image={feature.image}
        imageAlt={feature.imageAlt}
        imagePosition={feature.imagePosition}
        background={feature.background}
        textColor={feature.textColor}
        accentColor={feature.accentColor}
      />
     ))}
      <ServicesSection />
     <CTASection />
     <Footer />
    </main>
  );
}
