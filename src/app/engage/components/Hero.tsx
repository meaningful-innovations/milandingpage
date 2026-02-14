"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black"></div>
      <div className="absolute inset-0 "></div>

      <div className="relative z-10 w-full bg-black/50   sm:px-6 lg:px-0 h-screen flex flex-col justify-between">
        <div className="flex-1 w-full lg:w-fit flex items-center justify-center lg:px-[10%] px-4">
          <h1
            className="flex items-center justify-center min-h-[4rem] py-2 sm:min-h-[6rem] lg:min-h-[8rem] group relative"
            aria-label="Engage - See the health of your procedures"
          >
            <div className="relative w-full flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 z-10">
              <span className="text-[4rem] sm:text-[6rem] lg:text-[10rem] font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent tracking-tight leading-none pb-[0.15em]">
                Engage
              </span>
              {/* <div className="subtext text-[1rem] sm:text-[1.4rem] lg:text-[1.8rem] w-fit text-center sm:text-left font-medium text-blue-300/80 leading-tight relative flex items-center">
                <div>See the Engage</div>
              </div> */}
            </div>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center bg-gradient-to-r from-gray-950 via-blue-900 to-gray-950 w-full h-auto lg:h-[30%] pb-8 px-0 pt-8 sm:px-6 lg:px-[5%] rounded-md transition-colors duration-1000 ease-in-out gap-6 lg:gap-8">
          <div className="space-y-4 text-center lg:text-left lg:max-w-xl xl:max-w-2xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
              Procedure Health at a Glance
            </h2>
            <div className="space-y-2 text-white/80">
              <p className="text-lg sm:text-xl lg:text-2xl">Leadership sees what they couldn&apos;t before. Staff feedback in one place—colour-coded across departments.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <div className="text-center lg:text-right">
              <Link
                href="#demo"
                className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-black/80 border-2 border-white hover:border-blue-500 hover:bg-blue-600 text-white hover:text-white font-semibold rounded-lg transition-colors text-base sm:text-lg shadow-lg hover:shadow-xl"
              >
                Watch Demo
              </Link>
            </div>
            <div className="text-center lg:text-right">
              <Link
                href="#contact"
                className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 hover:bg-black text-white hover:border-white border-2 border-blue-500 font-semibold rounded-lg transition-colors text-base sm:text-lg shadow-lg hover:shadow-xl"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .subtext {
          display: inline-block;
          width: 0;
          white-space: nowrap;
          overflow: hidden;
          animation: autoReveal 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1s forwards;
          vertical-align: top;
          min-width: 0;
          opacity: 0;
          transform: translateX(-20px);
        }

        @keyframes autoReveal {
          0% {
            width: 0;
            opacity: 0;
            transform: translateX(-20px);
          }
          30% {
            opacity: 0.8;
            transform: translateX(-5px);
          }
          60% {
            opacity: 1;
            transform: translateX(0);
          }
          100% {
            width: 12rem;
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes autoRevealSm {
          0% {
            width: 0;
            opacity: 0;
            transform: translateX(-20px);
          }
          30% {
            opacity: 0.8;
            transform: translateX(-5px);
          }
          60% {
            opacity: 1;
            transform: translateX(0);
          }
          100% {
            width: 16rem;
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes autoRevealLg {
          0% {
            width: 0;
            opacity: 0;
            transform: translateX(-20px);
          }
          30% {
            opacity: 0.8;
            transform: translateX(-5px);
          }
          60% {
            opacity: 1;
            transform: translateX(0);
          }
          100% {
            width: 20rem;
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (min-width: 640px) {
          .subtext {
            animation: autoRevealSm 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1s forwards;
          }
        }

        @media (min-width: 1024px) {
          .subtext {
            animation: autoRevealLg 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1s forwards;
          }
        }
      `}</style>
    </section>
  );
}
