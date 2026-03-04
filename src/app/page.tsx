import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProofStrip from "@/components/SocialProofStrip";
import ProductShowcase from "@/components/ProductShowcase";
import OfferSection from "@/components/OfferSection";
import Testimonials from "@/components/Testimonials";
import HowToOrder from "@/components/HowToOrder";
import CatalogPreview from "@/components/CatalogPreview";
import About from "@/components/About";
import PromoBanner from "@/components/PromoBanner";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnnouncementBar from "@/components/AnnouncementBar";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <SocialProofStrip />
        <ProductShowcase />
        <OfferSection />
        <Testimonials />
        <HowToOrder />
        <CatalogPreview />
        <About />
        <PromoBanner />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
