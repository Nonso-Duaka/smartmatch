'use client';

import { motion } from 'framer-motion';
import {
  Activity,
  Calendar,
  ShieldCheck
} from 'lucide-react';

export default function BenefitsSection() {
  return (
    <section className="py-28 lg:py-36 bg-gray-50" id="interface">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">the app</p>
            <h2 className="text-4xl lg:text-6xl font-bold font-display tracking-tight text-gray-900">
              designed for clarity. <br /> built for trust.
            </h2>
            <p className="text-lg text-gray-500 font-light leading-relaxed">
              An interface that makes managing complex health data feel effortless.
              Crucial information at a glance, with the tools you need to take action.
            </p>
          </motion.div>
        </div>

        {/* App Mockup + Features */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16">

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-[290px] h-[620px] flex-shrink-0"
          >
            <div className="relative w-full h-full bg-black rounded-[2.8rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-xl z-50" />

              {/* Screen */}
              <div className="w-full h-full relative bg-white overflow-hidden rounded-[2.2rem]">
                <img
                  src="/images/app-welcome-screen.png"
                  alt="SmartMatch Welcome Screen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Feature Points */}
          <div className="space-y-10 max-w-md">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex gap-4"
            >
              <div className="mt-0.5 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0 text-white">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1.5 font-display">Health Readiness Score</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  A real-time metric aggregating your bio-data to match you with the right preventive care and trials instantly.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex gap-4"
            >
              <div className="mt-0.5 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0 text-white">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1.5 font-display">Smart Scheduling</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Book appointments with culturally competent specialists directly through the interface. No calls needed.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="flex gap-4"
            >
              <div className="mt-0.5 w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0 text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1.5 font-display">Verified Trust</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Every provider and trial is vetted for community standards and safety, giving you peace of mind.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
