"use client";

export default function Transition2() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-gray-950 to-black overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:50px_50px] opacity-30"></div>

      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-500/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="space-y-8">
          <div className="min-h-[120px] flex items-center justify-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight relative">
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent ">
                Born from Higher Ed
              </span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              CIOs and VPs are focused on efficiency like never before. Engage came from listening at conferences: leadership needs to see procedure health; staff need a way to be heard. Built for higher ed and complex institutions—strong governance, measurable impact, Canadian-grown.
            </p>
          </div>

          <div className="pt-8">
            <div className="inline-flex items-center space-x-2 text-blue-400 text-lg font-medium">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}
