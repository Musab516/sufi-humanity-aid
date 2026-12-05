
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DonateHero from "@/components/sections/DonateHero";
import DonateCausesSection from "@/components/sections/DonateCausesSection";

export default function DonatePage() {
  return (
    <main>
      <Navbar />
      <DonateHero />
      <DonateCausesSection />
      <Footer />
    </main>
  );
}
