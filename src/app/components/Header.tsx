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
      className={`fixed top-0 left-0 right-0 w-screen z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${montserrat.className}`}
    >
      <div className={`backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'bg-gray-900/80 border-b border-gray-800' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title - Centered on mobile */}
            <Link href="/" className="flex items-center space-x-3 md:space-x-3 mx-auto md:mx-0">
              <div className="flex items-center space-x-3 md:space-x-3 mx-auto md:mx-0">
                <Image
                  src="/milogocropped.png"
                  alt="Meaningful Innovations Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <div className="hidden md:flex flex-col">
                  <span className="text-white font-bold text-sm leading-tight">meaningful</span>
                  <span className="text-white font-bold text-sm leading-tight">innovations</span>
                </div>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#services-section" className="text-gray-300 hover:text-white transition-colors duration-200">
                Docbot
              </a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">
                About
              </a>
              {/* <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                Contact
              </a> */}
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}