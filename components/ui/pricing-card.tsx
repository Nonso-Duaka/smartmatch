'use client';

import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  delay?: number;
}

export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  badge,
  delay = 0
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="h-full"
    >
      <Card
        className={`h-full relative rounded-2xl overflow-hidden transition-shadow duration-300 ${
          highlighted
            ? 'border-gray-900 border-2 shadow-xl scale-[1.03]'
            : 'border-gray-200 bg-white hover:shadow-lg'
        }`}
      >
        {badge && (
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-4 py-1 border-0">
            {badge}
          </Badge>
        )}

        <CardHeader className="text-center pb-6 pt-8">
          <h3 className="text-xl font-bold mb-2 font-display">{name}</h3>
          <div className="mb-2">
            <span className="text-4xl font-bold">{price}</span>
            {period && <span className="text-gray-500 ml-1 text-sm">{period}</span>}
          </div>
          <p className="text-gray-500 text-sm">{description}</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Features List */}
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start">
                <Check className="w-4 h-4 text-gray-400 mr-2.5 flex-shrink-0 mt-0.5" />
                <span className="text-gray-600 text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Button
            className="w-full rounded-xl bg-gray-900 hover:bg-gray-800 text-white"
            size="lg"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
