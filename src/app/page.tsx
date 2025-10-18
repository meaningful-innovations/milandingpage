import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import Header from "./components/Header";
import AboutSection from "./components/AboutSection";
import ProductsAbout from "./components/ProductsAbout";
import Footer from "./components/Footer";
import ContactSection from "./components/ContactSection";
import VideoSection from "./components/VideoSection";

export default function Home() {
  return (
    <div className="min-h-[100vh] w-full flex flex-col items-center justify-center">
      <Header />
      <HeroSection />
      <VideoSection />
      {/* <ServicesSection /> */}
      <ProductsAbout />
      <AboutSection />
      {/* <ContactSection /> */}
      <Footer />
    </div>
  );
}
