import Menu from "@/components/Menu";
import HeroSection from "@/components/HeroSection";
import CollectionSection from "@/components/CollectionSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Menu />
      <div className="pt-[5.5rem]">
        <HeroSection />
        <CollectionSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
