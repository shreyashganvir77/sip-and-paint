"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Included from "@/components/Included";
import WorkshopPass from "@/components/WorkshopPass";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import LastWorkshop from "@/components/LastWorkshop";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import PaintDivider from "@/components/PaintDivider";
import ScrollProgress from "@/components/ScrollProgress";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import AlmostThereModal from "@/components/AlmostThereModal";
import { ReserveProvider } from "@/components/ReserveProvider";

export default function Home() {
  return (
    <ReserveProvider>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <AlmostThereModal />

      <main className="overflow-x-hidden bg-[#FFF8F4] pb-24 text-[#2E2E2E] md:pb-0">
        <Navbar />
        <Hero />
        <PaintDivider />
        <Included />
        <PaintDivider />
        <WorkshopPass />
        <PaintDivider />
        <About />
        <PaintDivider />
        <LastWorkshop />
        <PaintDivider />
        <Testimonials />
        <PaintDivider />
        <FAQ />
        <Booking />
        <Footer />
        <StickyCta />
      </main>
    </ReserveProvider>
  );
}
