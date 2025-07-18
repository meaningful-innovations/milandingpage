import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import Header from "./components/Header";
import AboutSection from "./components/AboutSection";
import DocBotAbout from "./components/DocBotAbout";
import Footer from "./components/Footer";
import ContactSection from "./components/ContactSection";
import VideoSection from "./components/VideoSection";

export default function Home() {
  return (
    <div className="min-h-[100vh] w-full flex flex-col items-center justify-center">
      <Header />
      <HeroSection />
      {/* <VideoSection /> */}
      <ServicesSection />
      <DocBotAbout />
      <AboutSection />
      {/* <ContactSection /> */}
      <Footer />
    </div>
  );
}
