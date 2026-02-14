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
            aria-label="Engage - Procedure Health At Glance"
          >
            <div className="relative w-full flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 z-10">
              <span className="text-[4rem] sm:text-[6rem] lg:text-[10rem] font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent tracking-tight leading-none pb-[0.15em]">
                Engage
              </span>
              <div className="subtext-reveal text-[1rem] sm:text-[1.4rem] lg:text-[1.8rem] w-fit text-center sm:text-left font-medium text-blue-300/80 leading-tight pb-[0.15em]">
                <span className="block">Procedure Health</span>
                <span className="block">At Glance</span>
              </div>
            </div>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center bg-gradient-to-r from-gray-950 via-blue-900 to-gray-950 w-full h-auto lg:h-[30%] pb-8 px-0 pt-8 sm:px-6 lg:px-[5%] rounded-md transition-colors duration-1000 ease-in-out gap-6 lg:gap-8">
          <div className="space-y-4 text-center lg:text-left lg:max-w-xl xl:max-w-2xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
              Organizational Procedures, Made Simple
            </h2>
            <div className="space-y-2 text-white/80">
              <p className="text-lg sm:text-xl lg:text-2xl">One place to find, improve, and manage your organization&apos;s procedures—with visibility, feedback, and control for teams and leaders.</p>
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
        .subtext-reveal {
          opacity: 0;
          transform: translateX(-20px);
          animation: subtextReveal 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.8s forwards;
        }
        @keyframes subtextReveal {
          0% {
            opacity: 0;
            transform: translateX(-20px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
