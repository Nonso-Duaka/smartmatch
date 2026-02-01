'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section
      id="download"
      className="py-28 lg:py-36 bg-gray-900"
    >
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-8"
        >
          <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase">get started</p>
          <h2 className="text-4xl lg:text-6xl font-bold text-white font-display tracking-tight leading-tight">
            your next healthcare journey starts here.
          </h2>
          <p className="text-lg lg:text-xl text-gray-400 leading-relaxed font-light">
            join thousands of early users shaping the future of healthcare access.
            <br />
            <span className="text-white font-medium">be among the first to experience smartMatch.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-6 text-lg rounded-full font-medium transition-all hover:scale-105"
              asChild
            >
              <Link href="#features" className="flex items-center gap-2">
                Join the waitlist
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full font-medium transition-all"
              asChild
            >
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
