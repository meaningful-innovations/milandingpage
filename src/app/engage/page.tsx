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
  title: 'Engage - See the Health of Your Procedures',
  description: 'Web-based app for higher ed and complex institutions: see "the Engage"—procedure health at a glance. Crowd-sourced ratings and feedback, colour-coded views across departments, saved views for meetings. Process visualization meets employee voice.',
  keywords: 'procedure health, process visualization, higher education, CIO, operational efficiency, crowd feedback, procedure feedback, department workflows, engagement points, Meaningful Innovations',
  openGraph: {
    title: 'Engage - See the Health of Your Procedures',
    description: 'See the Engage: procedure health at a glance. Crowd-sourced feedback, colour-coded views, built for higher ed.',
    type: 'website',
    siteName: 'Engage',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engage - See the Health of Your Procedures',
    description: 'Procedure health at a glance. Process visualization + crowd feedback for higher ed.',
  },
};

export default function EngagePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <Hero />
        {/* <Features /> */}
        {/* <Transition /> */}
        {/* <HowItWorks /> */}
        <Demo />
        {/* <Transition2 /> */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
