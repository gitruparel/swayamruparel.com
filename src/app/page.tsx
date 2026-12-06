import Hero from "../components/Hero";
import TechStackRibbon from "../components/TechStackRibbon";
import TestReadyShowcase from "../components/TestReadyShowcase";
import PrivateCloudShowcase from "../components/PrivateCloudShowcase";
import OtherProjectsCarousel from "../components/OtherProjectsCarousel";
import ExperiencesSection from "../components/ExperiencesSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="w-full bg-white min-h-screen">
      <Hero />
      <TechStackRibbon />
      <TestReadyShowcase />
      <PrivateCloudShowcase />
      <OtherProjectsCarousel />
      <ExperiencesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
