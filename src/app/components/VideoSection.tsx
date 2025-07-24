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
        <div className="grid grid-cols-1 lg:flex lg:flex-col gap-8 md:gap-12 items-center">
          {/* Purpose Paragraph */}
          <div className="space-y-4 md:space-y-6 pt-20 pb-10 border-b-2 border-gray-800">
            {/* <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white ${montserrat.className}`}>
              Our <span className="text-primary border-b-2 border-primary ">Purpose</span>
            </h2> */}
            <p className={`text-lg sm:text-xl md:text-4xl text-center font-bold text-white ${montserrat.className}`}>
              Solving Universities' <span className="border-b-2">Major Challenges with AI</span>
            </p>
            <p className={`text-lg sm:text-xl md:text-2xl text-center text-gray-400 ${montserrat.className}`}>
              Find out what motivates us
            </p>
          </div>

          {/* Video and Summary Container */}
          <div className="flex flex-row w-full lg:flex-row gap-6 justify-center items-center">
            {/* YouTube Video */}
            <div className="relative w-full sm:w-[50vw] aspect-video rounded-xl overflow-hidden shadow-2xl">
              <iframe
                className="mx-auto w-full h-full"
                src="https://www.youtube.com/embed/fSfVqRvVbDg?modestbranding=1&rel=0&showinfo=0&controls=1&autoplay=0&mute=0&enablejsapi=1"
                title="Meaningful Innovations Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Video Summary
            <div className="w-full lg:w-80 bg-black/80 backdrop-blur-sm p-6 rounded-xl">
              <h3 className={`text-lg font-bold text-white mb-4 ${montserrat.className}`}>Video Summary</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• Universities face challenges with information accessibility</li>
                <li>• AI-powered solutions for document management</li>
                <li>• Streamlining administrative processes</li>
                <li>• Making institutional knowledge easily searchable</li>
                <li>• Improving student and staff experience</li>
              </ul>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
