"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-[90%] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/milogocropped.png"
                alt="Meaningful Innovations Logo"
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <div className="hidden sm:flex flex-col">
                <span className="text-white font-bold text-xs leading-tight">meaningful</span>
                <span className="text-white font-bold text-xs leading-tight">innovations</span>
              </div>
            </Link>
            <span className="text-gray-400 text-lg">/</span>
            <Link href="/engage" className="flex flex-col sm:flex-row sm:items-baseline gap-0 sm:gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">Engage</span>
              <span className="text-xs font-medium text-blue-300/90 hidden sm:block leading-tight">
                <span className="block">Procedure Health</span>
                <span className="block">At Glance</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-white font-bold hover:text-white transition-colors">
              FEATURES
            </Link>
            <Link href="#how-it-works" className="text-white font-bold hover:text-white transition-colors">
              HOW IT WORKS
            </Link>

            <Link href="#contact" className="text-white font-bold hover:text-white transition-colors">
              CONTACT
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="#contact"
              className="px-6 py-2 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
