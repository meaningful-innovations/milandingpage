'use client';

import React from 'react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const VideoSection = () => {
  return (
    <div className="w-full min-h-screen py-8 md:py-12 lg:py-20 flex justify-center items-center bg-black">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Purpose Paragraph */}
          <div className="space-y-4 md:space-y-6 text-start">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white ${montserrat.className}`}>
              Our <span className="text-primary border-b-2 border-primary ">Purpose</span>
            </h2>
            <p className={`text-lg sm:text-xl md:text-2xl text-gray-400 ${montserrat.className}`}>
              Solving Universities' Major Challenges with AI
            </p>
          </div>

          {/* YouTube Video */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl mx-auto max-w-[90vw] md:max-w-[80vw] lg:max-w-full">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/67sxIv2VX_c"
              title="Meaningful Innovations Introduction"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
