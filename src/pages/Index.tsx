import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BadgesSection from "@/components/BadgesSection";
import PricingSection from "@/components/PricingSection";
import BookingSection from "@/components/BookingSection";
import TracksSection from "@/components/TracksSection";
import VehiclesSection from "@/components/VehiclesSection";
import SafetySection from "@/components/SafetySection";
import ActionSection from "@/components/ActionSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <main className="bg-background min-h-screen">
    <Navbar />
    <HeroSection />
    <BadgesSection />
    <PricingSection />
    <TracksSection />
    <VehiclesSection />
    <SafetySection />
    <ActionSection />
    <CTASection />
    <BookingSection />
    <Footer />
  </main>
);

export default Index;
