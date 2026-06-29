import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import CTAButton from "@/components/CTAbutton";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      <div style={{ display: "flex", flexDirection: "column", gap: "120px", marginTop: "60px" }}>

        <div id="price" className="fade-up">
          <Pricing />
        </div>

        <div id="process" className="fade-up">
          <Process />
        </div>

        <div id="faq" className="fade-up">
          <FAQ />
        </div>

      </div>

      <Footer />
      <CTAButton />
    </div>
  );
}