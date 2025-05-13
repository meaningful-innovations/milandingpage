"use client"

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Montserrat } from 'next/font/google'
import Image from 'next/image'

const montserrat = Montserrat({
  weight: ['400', '700'],
  subsets: ['latin'],
})

type Props = {}

export default function Header(props: Props) {
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const servicesSection = document.getElementById('services-section')
      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect()
        setIsVisible(rect.top <= 0)
      }
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${montserrat.className}`}
    >
      <div className={`w-full backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'bg-gray-900/80 border-b border-gray-800' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Image
                src="/milogocropped.png"
                alt="Meaningful Innovations Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm leading-tight">meaningful</span>
                <span className="text-white font-bold text-sm leading-tight">innovations</span>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#services-section" className="text-gray-300 hover:text-white transition-colors duration-200">
                docBot
              </a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">
                About
              </a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                Contact
              </a>
            </nav>

            {/* <div className="flex items-center space-x-4">
              <button className="text-gray-300 hover:text-white transition-colors duration-200">
                Sign In
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition-colors duration-200">
                Get Started
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </header>
  )
}