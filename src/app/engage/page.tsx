import { Metadata } from 'next';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Transition from './components/Transition';
import HowItWorks from './components/HowItWorks';
import Demo from './components/Demo';
import Footer from './components/Footer';
import Transition2 from './components/Transition2';
import Contact from './components/Contact';

export const metadata: Metadata = {
  title: 'Engage - SFU Procedures Application',
  description: 'One place to find, improve, and manage organizational procedures—with visibility, feedback, and control for teams and leaders.',
  keywords: 'procedure management, organizational procedures, higher education, procedure feedback, department procedures, SFU, Meaningful Innovations',
  openGraph: {
    title: 'Engage - SFU Procedures Application',
    description: 'Find, improve, and manage procedures with visibility and feedback for teams and leaders.',
    type: 'website',
    siteName: 'Engage',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engage - SFU Procedures Application',
    description: 'Organizational procedure visibility and feedback for teams and leaders.',
  },
};

export default function EngagePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Transition />
        <HowItWorks />
        <Demo />
        <Transition2 />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
