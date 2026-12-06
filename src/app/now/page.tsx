import type { Metadata } from "next";
import NowContent from "../../components/NowContent";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Now — Swayam Ruparel",
  description:
    "What Swayam Ruparel is currently building, handling, planning, reading, and watching right now.",
};

export default function NowPage() {
  return (
    <div className="w-full bg-white min-h-screen flex flex-col">
      <div className="flex-1">
        <NowContent />
      </div>
      <Footer />
    </div>
  );
}
