'use client';

import React from 'react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const VideoSection = () => {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32  relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-500/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight ${montserrat.className}`}>
            Solving Universities' 
            <span className="block bg-gradient-to-r from-blue-400 to-blue-900 bg-clip-text text-transparent leading-tight">
              Major Challenges with <span className="text-blue-400 border-b-4 border-blue-400 hover:text-purple-500 hover:border-purple-500 transition-all duration-300">AI</span>
            </span>
          </h2>
          <p className={`text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-normal ${montserrat.className}`}>
            Discover how we're transforming higher education through innovative AI solutions
          </p>
        </div>

        {/* Video Section */}
        <div className="max-w-6xl mx-auto">
          <div className="relative group">
            {/* Video Container with Enhanced Styling */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-800 group-hover:border-white/50 transition-all duration-500" style={{
              boxShadow: '0 0 15px rgba(255, 255, 255, 0.4), 0 0 30px rgba(255, 255, 255, 0.25), 0 0 60px rgba(255, 255, 255, 0.15), 0 0 100px rgba(255, 255, 255, 0.08), 0 0 140px rgba(255, 255, 255, 0.03)'
            }}>
              {/* Halo Effect Overlay */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
                background: 'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(255, 255, 255, 0.05) 70%, rgba(255, 255, 255, 0.12) 85%, rgba(255, 255, 255, 0.25) 95%, rgba(255, 255, 255, 0.4) 100%)',
                boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.15), inset 0 0 40px rgba(255, 255, 255, 0.08), inset 0 0 80px rgba(255, 255, 255, 0.03)'
              }}></div>
              
              {/* YouTube Video */}
              <iframe
                className="w-full h-full relative z-10"
                src="https://www.youtube.com/embed/fSfVqRvVbDg?modestbranding=1&rel=0&showinfo=0&controls=1&autoplay=0&mute=0&enablejsapi=1&vq=hd720"
                title="Meaningful Innovations Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            {/* Decorative Elements */}
            {/* <div className="absolute -top-4 -left-4 w-8 h-8 bg-green-500/20 rounded-full blur-sm"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-green-500/10 rounded-full blur-md"></div> */}
          </div>
          
          {/* Call to Action */}
          {/* <div className="text-center mt-8 md:mt-12">
            <p className={`text-lg sm:text-xl text-gray-400 mb-6 ${montserrat.className}`}>
              Find out what motivates us
            </p>
            <div className="flex items-center justify-center space-x-2 text-green-400">
              <span className="text-2xl">➔</span>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
