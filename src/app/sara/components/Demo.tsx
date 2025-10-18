"use client";

import { useEffect, useRef } from 'react';

export default function Demo() {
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
    <section className="py-24 bg-gray-950" id="demo">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              See SARA in Action
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Watch how easy it is to get insights from your data
            </p>
          </div>

          {/* Video Demo */}
          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-2xl bg-black">
              <video 
                ref={videoRef}
                id="saraVideo"
                className="absolute inset-0 h-full w-full object-cover" 
                playsInline 
                preload="metadata" 
                poster="/poster (1).png"
              >
                <source src="/sara-teaser.mp4" type="video/mp4" />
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

          {/* Interactive Demo */}
         
        </div>
      </div>
    </section>
  );
}

