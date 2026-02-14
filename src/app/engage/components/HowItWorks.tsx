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

      const shouldBeSticky = sectionTop <= 0 && sectionTop > -sectionHeight + viewportHeight;
      setIsSticky(shouldBeSticky);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="relative bg-black" style={{ minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-screen">

          <div className={`lg:sticky lg:top-0 lg:h-screen flex items-center justify-center lg:justify-start ${isSticky ? 'lg:z-10' : ''}`}>
            <div className="space-y-6 max-w-lg px-4 lg:px-0">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                How It Works
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Find procedures, share feedback, and keep everything up to date—all in one place
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="space-y-8 py-24">
              {[
                {
                  step: "01",
                  title: "Find What You Need",
                  description: "Sign in and browse procedures by department. See how each one is doing and how it’s changed over time.",
                  details: [
                    "Secure sign-in",
                    "Browse by department",
                    "Health and revision visibility",
                    "View documents in-app"
                  ]
                },
                {
                  step: "02",
                  title: "Contribute & Update",
                  description: "Add comments, react to others’ feedback, and tag colleagues. Upload new or revised procedures so the whole team stays current.",
                  details: [
                    "Comments and reactions",
                    "Tag colleagues",
                    "Upload and version documents",
                    "Recognition for contributions"
                  ]
                },
                {
                  step: "03",
                  title: "Oversight & Notifications",
                  description: "Leaders get a clear view of procedure health and engagement. Admins manage access and structure; stakeholders are notified when things change.",
                  details: [
                    "Overview and metrics",
                    "Admin controls",
                    "Department and user management",
                    "Automatic notifications"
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
                            <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
