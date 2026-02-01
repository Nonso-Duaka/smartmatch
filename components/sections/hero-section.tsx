'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-white"
    >
      {/* Background Image - Doctor */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Healthcare background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/40" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between py-16 md:py-24 gap-12">

        {/* Spacer for layout balance */}
        <div className="flex-1" />

        {/* Right Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:block w-full max-w-[300px] lg:max-w-[340px] relative"
        >
          <div className="relative aspect-[9/18] rounded-[2.5rem] border-[8px] border-gray-800 bg-black overflow-hidden shadow-2xl">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20" />

            {/* Screen Content */}
            <div className="relative w-full h-full bg-white flex flex-col items-center justify-center">
              <div className="w-28 h-28 relative bg-black rounded-full flex items-center justify-center overflow-hidden mb-6">
                <Image
                  src="/images/logo.jpeg"
                  alt="App Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-4xl font-bold text-black font-display">SM</div>
            </div>

            {/* Glare effect */}
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/20 to-transparent pointer-events-none z-10" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
