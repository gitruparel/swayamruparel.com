import type { Metadata } from "next";
import AboutContent from "../../components/AboutContent";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "About — Swayam Ruparel",
  description:
    "About Swayam Ruparel — curiosity, problem-solving, hobbies, and experiences beyond academics.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-white min-h-screen flex flex-col">
      <div className="flex-1">
        <AboutContent />
      </div>
      <Footer />
    </div>
  );
}
