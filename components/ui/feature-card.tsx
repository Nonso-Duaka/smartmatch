'use client';

import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  imageSrc?: string;
  delay?: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  imageSrc,
  delay = 0
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full hover:shadow-xl transition-shadow duration-300">
        <CardContent className="p-6 space-y-4">
          {/* Icon */}
          <div className="w-16 h-16 bg-gradient-to-br from-[#E91E63] to-[#2196F3] rounded-2xl flex items-center justify-center">
            <Icon className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-gray-900">{title}</h3>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">{description}</p>

          {/* Optional Screenshot */}
          {imageSrc && (
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

