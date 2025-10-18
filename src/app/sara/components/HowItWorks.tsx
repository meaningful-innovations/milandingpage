"use client";

import { useEffect, useRef, useState } from 'react';

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionRect = section.getBoundingClientRect();
      const sectionTop = sectionRect.top;
      const sectionHeight = sectionRect.height;
      const viewportHeight = window.innerHeight;
      
      // Check if we should make the left panel sticky
      const shouldBeSticky = sectionTop <= 0 && sectionTop > -sectionHeight + viewportHeight;
      setIsSticky(shouldBeSticky);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="relative bg-black" style={{ minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-screen">
          
          {/* Left Panel - Sticky */}
          <div className={`lg:sticky lg:top-0 lg:h-screen flex items-center justify-center lg:justify-start ${isSticky ? 'lg:z-10' : ''}`}>
            <div className="space-y-6 max-w-lg px-4 lg:px-0">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                How It Works
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Three simple steps to transform your data into insights
              </p>
            </div>
          </div>

          {/* Right Panel - Scrolling Content */}
          <div className="relative">
            <div className="space-y-8 py-24">
              {[
                {
                  step: "01",
                  title: "Ask Your Question",
                  description: "Simply type what you want to know about your data in natural language. No technical knowledge required.",
                  details: [
                    "Natural language input",
                    "Context-aware understanding",
                    "Multi-format support",
                    "Query suggestions"
                  ]
                },
                {
                  step: "02", 
                  title: "AI Processes",
                  description: "SARA analyzes your question and generates the appropriate queries and visualizations automatically.",
                  details: [
                    "Intelligent query generation",
                    "Data source optimization",
                    "Visualization selection",
                    "Performance tuning"
                  ]
                },
                {
                  step: "03",
                  title: "Get Insights",
                  description: "Receive instant answers with beautiful charts and actionable insights tailored to your needs.",
                  details: [
                    "Interactive visualizations",
                    "Exportable reports",
                    "Real-time updates",
                    "Shareable dashboards"
                  ]
                }
              ].map((step, index) => (
                <div key={index} className="bg-gray-900/30 p-12 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all duration-300 min-h-[400px] text-center">
                  <div className="flex flex-col h-full">
                    <div className="mb-8">
                      <div className="w-20 h-20 bg-white text-black rounded-full flex items-center justify-center mx-auto text-3xl font-bold mb-6">
                        {step.step}
                      </div>
                      <h3 className="text-3xl font-semibold text-white mb-4">{step.title}</h3>
                      <p className="text-gray-400 text-lg leading-relaxed max-w-sm mx-auto mb-6">{step.description}</p>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <ul className="space-y-3 text-left">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center space-x-3 text-gray-300">
                            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-base">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
