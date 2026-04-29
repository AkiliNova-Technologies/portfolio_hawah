import { Navbar } from "@/components/shared/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SignatureValueSection } from "@/components/sections/SignatureValueSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/shared/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8F4EE] text-[#1A1A1A] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SignatureValueSection />
      <ServicesSection />
      <ApproachSection />
      <ImpactSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}