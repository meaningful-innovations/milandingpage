'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isIdle, setIsIdle] = useState(true);
  const [centerPosition, setCenterPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let idleTimer: NodeJS.Timeout;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
      setIsIdle(false);
      
      // Clear existing timer and set new one
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setIsIdle(true);
      }, 3000);
    };

    // Get center position of the viewport
    const updateCenterPosition = () => {
      setCenterPosition({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      });
    };

    // Initial center position
    updateCenterPosition();

    // Update center position on resize
    window.addEventListener('resize', updateCenterPosition);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', updateCenterPosition);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div className="relative w-full h-[100vh] overflow-hidden bg-black">
      {/* Animated background gradient */}
      <motion.div 
        className="absolute inset-0"
        animate={{
          background: `radial-gradient(800px circle at ${isIdle ? centerPosition.x : mousePosition.x}px ${isIdle ? centerPosition.y : mousePosition.y}px, rgba(2, 251, 255, 0.475), transparent 50%)`
        }}
        transition={{ type: "spring", stiffness: 50, damping: 15 }}
      />

      {/* Content container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center flex flex-col items-center"
        >
          {/* Logo */}
          <motion.div 
            className="relative mb-8 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            <Image 
              src="/milogocropped.png" 
              alt="Meaningful Innovations" 
              width={120} 
              height={120}
              className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]"
            />
          </motion.div>

          <motion.h1 
            className={`text-3xl md:text-5xl font-bold mb-4 ${montserrat.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            meaningful
          </motion.h1>
          <motion.h1 
            className={`text-3xl md:text-5xl font-bold mb-8 ${montserrat.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            innovations
          </motion.h1>
          <motion.p 
            className={`text-base md:text-lg text-gray-400 max-w-2xl mx-auto ${montserrat.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Pioneering AI solutions and research <br />
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ 
            opacity: 1, 
            y: 0,
          }}
          transition={{ 
            duration: 1,
            delay: 1,
          }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-white/30 rounded-full p-1"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
          >
            <motion.div 
              className="w-1.5 h-3 bg-white rounded-full mx-auto"
              animate={{ 
                y: [0, 12, 0],
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Animated gradient orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-48 h-48 md:w-56 md:h-56 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: isIdle ? [0, 0, 0] : [0, 30, 0],
          y: isIdle ? [-200, -200, -200] : [0, 0, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute top-1/3 right-1/4 w-48 h-48 md:w-56 md:h-56 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: isIdle ? [0, 0, 0] : [0, -30, 0],
          y: isIdle ? [-200, -200, -200] : [0, 50, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-1/3 w-48 h-48 md:w-56 md:h-56 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: isIdle ? [0, 0, 0] : [0, 30, 0],
          y: isIdle ? [-200, -200, -200] : [0, 30, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />
    </div>
  );
};

export default HeroSection; 