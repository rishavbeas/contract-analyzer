import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProp from "@/components/ValueProp";
import Features from "@/components/Features";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import LeadCapture from "@/components/LeadCapture";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Process />
      <ValueProp />
      <Features />
      <Pricing />
      <FAQ />
      <LeadCapture />
      <Footer />
      <WhatsAppIcon />
    </main>
  );
}
