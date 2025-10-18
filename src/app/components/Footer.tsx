'use client';

import { Montserrat } from 'next/font/google';
import Image from 'next/image';
import { GeistMono } from 'geist/font/mono';
import { useState } from 'react';


const montserrat = Montserrat({
  weight: ['400', '700'],
  subsets: ['latin'],
});

const founders = [
  {
    name: "Glen Brauer",
    role: "Co-Founder & CEO",
    bio: "Higher-ed AI innovator and Business Analyst at SFU",
    image: "/glen.jpg",
    linkedin: "https://www.linkedin.com/in/glen-brauer"
  },
  {
    name: "Josh Randall",
    role: "Co-Founder & COO",
    bio: "Data Analytics Professional and Data Leader",
    image: "/josh.jpg",
    linkedin: "https://www.linkedin.com/in/josh-randall-ca"
  },
  {
    name: "Amit Bhattacharya",
    role: "Co-Founder & CTO",
    bio: "Software Developer and AI Enthusiast",
    image: "/amit_headshot.jpg",
    linkedin: "https://www.linkedin.com/in/amit-bhattacharya-551aa6202"
  }
];

const footerLinks = {
  product: [
    { name: "Features", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "API", href: "#" }
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "#" }
  ],
  legal: [
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Security", href: "#" }
  ]
};

export default function Footer() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  return (
    <footer className={`w-full bg-gray-900/50 backdrop-blur-sm border-t border-gray-800 ${montserrat.className}`}>
      {/* Founders Section */}
      <div className="w-full md:w-[80%] mx-auto py-16 px-4 md:px-10 border-t border-gray-800">
        <div className="text-center md:text-start mb-16">
          <h2 className="text-3xl md:text-[3rem] font-bold mb-4 text-white">
            Meet Our <span className="underline decoration-blue-100 decoration-2 underline-offset-8">Team</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto md:mx-0">
            The passionate minds behind Meaningful Innovations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {founders.map((founder, index) => (
            <a 
              key={index} 
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800 hover:border-blue-500 transition-colors duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-2 md:mb-5">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    width={120}
                    height={120}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl md:text-[1.75rem] font-bold text-white mb-1">{founder.name}</h3>
                <p className="text-blue-400 text-sm md:text-[1.2rem] mb-2">{founder.role}</p>
                <p className="text-gray-400 text-sm md:text-[1.2rem]">{founder.bio}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Mission Statement */}
      <div className="w-full md:w-[80%] mx-auto py-12 px-4 md:px-10 border-t border-gray-800">
        <div className="text-center max-w-3xl mx-auto">
          <p className={`text-base md:text-lg text-white font-light ${GeistMono.className}`}>
            "Empowering organizations with intelligent AI solutions that transform how people interact with information."
          </p>
        </div>
      </div>

      {/* Footer Links */}
      <div className="w-full md:w-[80%] mx-auto py-12 px-4 md:px-10 border-t border-gray-800">
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div> */}

        {/* Copyright and Privacy Policy */}
        <div className="mt-12 pt-8 border-t-0 border-gray-800 text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Meaningful Innovations. All rights reserved.
            </p>
            <a
              href="/privacy"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      
    </footer>
  );
} 