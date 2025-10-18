"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-16 bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between items-center space-y-8 md:space-y-0">
        <div className="relative w-full flex items-center justify-center gap-4 z-10">
              {/* SARA - always visible */}
              <span className="text-[5rem] font-bold bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent tracking-tight">
                SARA
              </span>
              {/* Subtext - animated */}
              <div className="subtext text-[1.8rem] w-fit text-left font-medium text-green-300/80 leading-tight relative">
                <div>Simple Automated</div>
                <div>Reporting Assistant</div>
              </div>
              
            </div>
          <div className="text-center text-[2rem] font-medium text-gray-400">
            <p>Ask . Analyze . Visualize</p>
          </div>
          
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500">© 2025 Meaningful Innovations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

