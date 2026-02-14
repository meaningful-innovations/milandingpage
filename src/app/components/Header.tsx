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
      const productsSection = document.getElementById('products-about')
      if (productsSection) {
        const rect = productsSection.getBoundingClientRect()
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
            {/* Logo and Title - Left side */}
            <Link href="/" className="flex items-center space-x-3">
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
            </Link>
            
            {/* Desktop Navigation - Center */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#products-about" className="px-4 py-2 text-white hover:text-white transition-all duration-200 rounded-lg font-bold">
                PRODUCTS
              </a>
              <a href="#about" className="px-4 py-2  text-white hover:text-white transition-all duration-200 rounded-lg font-bold">
                ABOUT US
              </a>
            </nav>
            
            {/* Product CTAs - Right side */}
            <div className="flex items-center gap-3">
              <Link 
                href="/engage" 
                className="flex items-center space-x-2 px-4 py-2 bg-black border-2 border-blue-600 hover:border-blue-500 hover:bg-gray-900 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <span className="text-sm">Visit</span>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">Engage</span>
              </Link>
              <Link 
                href="/sara" 
                className="flex items-center space-x-2 px-4 py-2 bg-black border-2 border-green-600 hover:border-green-500 hover:bg-gray-900 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <span className="text-sm">Visit</span>
                <span className="text-lg font-bold bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent">SARA</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}