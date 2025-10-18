'use client';

import React, { useEffect, useRef } from 'react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const VideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const overlay = overlayRef.current;
    
    if (!video || !overlay) return;

    // Hide default controls until play for a cleaner poster state
    video.controls = false;

    const startPlayback = () => {
      if (overlay) overlay.style.display = 'none';
      if (video) {
        video.controls = true;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => { 
            /* autoplay blocked; controls are visible */ 
          });
        }
      }
    };

    const handleOverlayClick = () => startPlayback();
    const handleOverlayKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') { 
        e.preventDefault(); 
        startPlayback(); 
      }
    };
    const handleVideoPlay = () => {
      if (overlay) overlay.style.display = 'none';
      if (video) video.controls = true;
    };

    overlay.addEventListener('click', handleOverlayClick);
    overlay.addEventListener('keydown', handleOverlayKeydown);
    video.addEventListener('play', handleVideoPlay);

    return () => {
      overlay.removeEventListener('click', handleOverlayClick);
      overlay.removeEventListener('keydown', handleOverlayKeydown);
      video.removeEventListener('play', handleVideoPlay);
    };
  }, []);

  return (
    <div className="w-full min-h-screen py-8 md:py-12 lg:py-20 flex justify-center items-center bg-black">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:flex lg:flex-row gap-8 md:gap-12 items-start">
          {/* Purpose Paragraph */}
          <div className="space-y-4 md:space-y-6 pt-0 pb-10 ">
            <p className={`text-lg sm:text-xl md:text-[3rem] text-start font-bold text-white ${montserrat.className}`}>
              Solving Universities' <span className="">Major Challenges with AI</span>
            </p>
            <p className={`text-lg sm:text-xl md:text-2xl text-end text-gray-400 ${montserrat.className}`}>
              Find out what motivates us ➔
            </p>
          </div>

          {/* Video Container */}
          <div className="flex flex-row w-full lg:flex-row gap-6 justify-center items-center">
            {/* Local Video */}
            <div className="relative w-full sm:w-[50vw] aspect-video rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-black">
              <video 
                ref={videoRef}
                id="miVideo"
                className="absolute inset-0 h-full w-full object-cover" 
                playsInline 
                preload="metadata"
                poster="/miposter.jpg"
              >
                <source src="/mi.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Big play button overlay */}
              <button 
                ref={overlayRef}
                id="playOverlay" 
                aria-label="Play video" 
                className="absolute inset-0 grid place-items-center focus:outline-none"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="text-gray-800 translate-x-0.5">
                    <path d="M8 5v14l11-7z"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
