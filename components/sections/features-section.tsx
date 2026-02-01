'use client';

import { motion } from 'framer-motion';
import { Activity, ClipboardList, Globe, Users, HeartPulse } from 'lucide-react';

export default function FeaturesSection() {
  return (
    <section id="features" className="py-28 lg:py-36 bg-white">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">

        {/* Header */}
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">community-first impact</p>
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight font-display">
              everything you need to access <br /> healthcare confidently.
            </h2>

            <p className="text-lg lg:text-xl text-gray-500 leading-relaxed max-w-3xl font-light">
              SmartMatch is the bridge between underserved communities and life-saving healthcare resources.
              <span className="text-gray-900 font-medium"> We don't just find patients; we build trust</span>, enabling research organizations to efficiently reach diverse, high-quality participants.
            </p>
          </motion.div>
        </div>

        {/* Feature Focus */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 text-white flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 font-display">Culturally Competent Discovery</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Filter healthcare professionals by specialty, cultural alignment, and gender. We prioritize comfort and trust, ensuring you find providers who understand your unique background.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 text-white flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 font-display">Inclusive Clinical Research</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Receive real-time alerts for trials based on demographics and health interests. We are committed to improving minority representation in medical innovation.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-900 text-white flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 font-display">Proactive Health Monitoring</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  From mail-in testing kits to telemedicine access, we bring preventive care directly to high-need communities, removing barriers to entry.
                </p>
              </div>
            </div>

          </motion.div>

          {/* Right: Clean Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative h-[520px] lg:h-[560px] w-full bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-center overflow-hidden"
          >
            {/* Central Node */}
            <div className="relative z-10 w-36 h-36 bg-gray-900 rounded-full flex items-center justify-center">
              <Globe className="w-16 h-16 text-white opacity-90" />

              {/* Orbiting Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                className="absolute inset-[-90px] border border-dashed border-gray-300 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                className="absolute inset-[-160px] border border-gray-200 rounded-full opacity-60"
              />

              {/* Connection Lines */}
              <div className="absolute top-1/2 left-1/2 w-[260px] h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent -translate-x-1/2 -translate-y-1/2 rotate-45" />
              <div className="absolute top-1/2 left-1/2 w-[260px] h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent -translate-x-1/2 -translate-y-1/2 -rotate-45" />

              {/* Floating Labels */}
              <div className="absolute -top-28 -right-8 px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 text-sm font-semibold flex items-center gap-2.5 animate-float text-gray-800">
                <Users className="w-4 h-4 text-gray-600" />
                <span>Culturally Aligned Care</span>
              </div>
              <div className="absolute -bottom-24 -left-8 px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 text-sm font-semibold flex items-center gap-2.5 animate-float text-gray-800" style={{ animationDelay: '2s' }}>
                <Activity className="w-4 h-4 text-gray-600" />
                <span>Diverse Research</span>
              </div>
              <div className="absolute top-8 -left-36 px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 text-sm font-semibold flex items-center gap-2.5 animate-float text-gray-800" style={{ animationDelay: '1s' }}>
                <ClipboardList className="w-4 h-4 text-gray-600" />
                <span>Preventive Screening</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
