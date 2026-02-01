'use client';

import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface BenefitItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  reverse?: boolean;
}

export function BenefitItem({
  icon: Icon,
  title,
  description,
  delay = 0,
  reverse = false
}: BenefitItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: reverse ? 50 : -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 mb-16`}
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        <div className="w-24 h-24 bg-gradient-to-br from-[#E91E63] to-[#2196F3] rounded-3xl flex items-center justify-center">
          <Icon className="w-12 h-12 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 text-center md:text-left">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

