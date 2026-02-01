'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AppShowcase() {
  const screenshots = [
    {
      src: '/images/app_screenshots/iPhone 14 & 15 Pro Max - 2.png',
      title: 'Welcome Screen',
      description: 'Easy onboarding and profile setup'
    },
    {
      src: '/images/app_screenshots/iPhone 14 & 15 Pro Max - 17.png',
      title: 'Profile Management',
      description: 'Manage your medical profile and information'
    },
    {
      src: '/images/app_screenshots/iPhone 14 & 15 Pro Max - 20.png',
      title: 'Medical Information',
      description: 'Track your health data securely'
    },
    {
      src: '/images/app_screenshots/iPhone 14 & 15 Pro Max - 19.png',
      title: 'Connect with Specialists',
      description: 'Find and connect with healthcare providers'
    }
  ];

  return (
    <section id="showcase" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mb-24"
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-black mb-6 leading-tight">
            your health journey, simplified.
          </h2>
          <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
            experience the smartMatch app with our key features.
          </p>
        </motion.div>

        {/* Screenshots Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {screenshots.map((screenshot, index) => (
            <motion.div
              key={screenshot.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <div className="relative w-full aspect-[9/16] mb-4 rounded-2xl overflow-hidden bg-gray-100">
                <Image
                  src={screenshot.src}
                  alt={screenshot.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {screenshot.title}
              </h3>
              <p className="text-muted-foreground">
                {screenshot.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

