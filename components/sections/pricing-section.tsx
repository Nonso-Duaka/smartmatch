'use client';

import { motion } from 'framer-motion';
import { PricingCard } from '@/components/ui/pricing-card';

export default function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '$0.00',
      description: 'Perfect for getting started',
      features: [
        'Basic profile access',
        'View up to 5 specialists',
        'Browse clinical trials',
        'Basic lab test requests',
        'Community support'
      ]
    },
    {
      name: 'Premium',
      price: '$4.99',
      period: '/ month',
      description: 'Everything you need for complete care',
      features: [
        'Unlimited specialist matches',
        'Priority trial matching',
        'Advanced lab analytics',
        'Priority customer support',
        'Monthly health reports',
        'Early access to new features'
      ],
      highlighted: true,
      badge: 'Most Popular'
    },
    {
      name: 'Family Plan',
      price: '10% off',
      period: 'per member',
      description: 'Perfect for families',
      features: [
        'All Premium features',
        'Up to 5 family members',
        'Shared medical history (optional)',
        'Family health dashboard',
        'Dedicated family support',
        'Family health insights'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-28 lg:py-36 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16 space-y-5"
        >
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 font-display tracking-tight">
            choose your plan.
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 font-light">
            flexible pricing for individuals and families.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} delay={index * 0.1} />
          ))}
        </div>

        {/* Payment Methods Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-gray-500 text-sm"
        >
          <p>We accept Card, Healthcare Integration, and Health Insurance</p>
        </motion.div>
      </div>
    </section>
  );
}
