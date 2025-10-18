import { Metadata } from 'next';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Transition from './components/Transition';
import HowItWorks from './components/HowItWorks';
import Demo from './components/Demo';
// import Pricing from './components/Pricing';
import Footer from './components/Footer';
import Transition2 from './components/Transition2';
import Contact from './components/Contact';

export const metadata: Metadata = {
  title: 'SARA - Simple Automated Reporting Assistant',
  description: 'Transform natural language into actionable insights. Ask questions, get answers, visualize data instantly.',
  keywords: 'data analytics, natural language queries, AI assistant, business intelligence, data visualization, automated reporting',
  openGraph: {
    title: 'SARA - Simple Automated Reporting Assistant',
    description: 'Transform natural language into actionable insights. Ask questions, get answers, visualize data instantly.',
    type: 'website',
    siteName: 'SARA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SARA - Simple Automated Reporting Assistant',
    description: 'Transform natural language into actionable insights.',
  },
};

export default function SaraPage() {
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
