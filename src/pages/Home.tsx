import { useEffect, lazy, Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Highlights from "@/components/sections/Highlights";
import PremiumAmenities from "@/components/sections/PremiumAmenities";
import Experience from "@/components/sections/Experience";
import Clubhouse from "@/components/sections/Clubhouse";
import MasterLayout from "@/components/sections/MasterLayout";
import Offer from "@/components/sections/Offer";
import WhyChoose from "@/components/sections/WhyChoose";
import InvestmentBenefits from "@/components/sections/InvestmentBenefits";
import Gallery from "@/components/sections/Gallery";
import Location from "@/components/sections/Location";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import BottomStickyCTA from "@/components/layout/BottomStickyCTA";

// These float above the page and are never needed for the very first paint
// (the popup only opens after a delay/scroll/exit-intent, and the
// recommendation card fades in after mount). Code-splitting them keeps the
// initial JS bundle smaller and speeds up first load.
const LaunchOfferPopup = lazy(() => import("@/components/layout/LaunchOfferPopup"));
const RecommendedCard = lazy(() => import("@/components/layout/RecommendedCard"));

export default function Home() {
  // Force dark mode on root for this project
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="flex flex-col min-h-[100dvh] w-full overflow-x-hidden relative selection:bg-primary selection:text-black bg-background text-foreground pb-20 md:pb-16">
      <Navbar />
      
      <main className="flex-1 w-full">
        <Hero />
        <WhyChoose />
        <Highlights />
        <PremiumAmenities />
        <Experience />
        <Clubhouse />
        <MasterLayout />
        <Offer />
        <InvestmentBenefits />
        <Gallery />
        <Location />
        <Testimonials />
        <Stats />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
      <Suspense fallback={null}>
        <RecommendedCard />
        <BottomStickyCTA />
        <LaunchOfferPopup />
      </Suspense>
    </div>
  );
}
