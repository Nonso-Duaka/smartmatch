# SmartMatch Landing Page - Implementation Guide

## Step-by-Step Build Order

This guide walks you through building the SmartMatch landing page in the optimal order, from foundation to final polish.

---

## Phase 1: Setup & Foundation (30 mins)

### 1.1 Install Dependencies
```bash
# Install animation library
npm install framer-motion

# Install additional Shadcn components
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add badge

# If using forms with Supabase
npm install @supabase/supabase-js
```

### 1.2 Organize Assets
```bash
# Create directories
mkdir -p public/images/app-screenshots
mkdir -p public/images/hero
mkdir -p public/images/logo

# Copy your uploaded images
# Move Frame_2.png → public/images/hero/landing-hero.png
# Move Rectangle_4059.png → public/images/hero/hero-background.jpg
# Move iPhone screenshots → public/images/app-screenshots/
```

### 1.3 Update Global Styles
**File: `app/globals.css`**

Add custom CSS variables for SmartMatch brand:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* SmartMatch Brand Colors */
    --puzzle-pink: 233 30 99; /* #E91E63 */
    --puzzle-blue: 33 150 243; /* #2196F3 */
    --smart-black: 0 0 0;
    --smart-white: 255 255 255;
    --healthcare-blue: 179 229 252; /* #B3E5FC */
    --neutral-gray: 224 224 224;
    --dark-navy: 26 35 126; /* #1A237E */

    /* Default theme */
    --background: 179 229 252; /* Light blue */
    --foreground: 0 0 0;
    --card: 255 255 255;
    --card-foreground: 0 0 0;
    --primary: 233 30 99; /* Pink */
    --primary-foreground: 255 255 255;
    --secondary: 33 150 243; /* Blue */
    --secondary-foreground: 255 255 255;
  }
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Custom animations */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
```

### 1.4 Create Animation Utilities
**File: `lib/animations.ts`**

```typescript
// Framer Motion animation variants
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 }
};

export const slideInFromLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5 }
};

export const slideInFromRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5 }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4 }
};
```

---

## Phase 2: Navigation (45 mins)

### 2.1 Create Navbar Component
**File: `components/navigation/navbar.tsx`**

```typescript
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MobileMenu } from './mobile-menu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                {/* Add your SM logo here */}
                <span className="text-white font-bold text-lg">SM</span>
              </div>
              <span className="text-xl font-bold">SMART MATCH</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="#download">Get Started</Link>
              </Button>
              <Button
                className="bg-blue-400 hover:bg-blue-500 text-white"
                asChild
              >
                <Link href="#download">Download Now</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
```

### 2.2 Create Mobile Menu
**File: `components/navigation/mobile-menu.tsx`**

```typescript
'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { href: string; label: string }[];
}

export function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 shadow-2xl md:hidden"
          >
            <div className="p-6">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Links */}
              <nav className="mt-16 space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="block text-xl font-medium text-gray-800 hover:text-pink-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* CTA Buttons */}
              <div className="mt-12 space-y-4">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="#download" onClick={onClose}>
                    Get Started
                  </Link>
                </Button>
                <Button
                  className="w-full bg-blue-400 hover:bg-blue-500 text-white"
                  asChild
                >
                  <Link href="#download" onClick={onClose}>
                    Download Now
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

---

## Phase 3: Hero Section (1 hour)

### 3.1 Create Hero Section Component
**File: `components/sections/hero-section.tsx`**

```typescript
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { fadeInUp, fadeIn } from '@/lib/animations';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-[#B3E5FC] to-white overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-background.jpg"
          alt="Healthcare professional"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#B3E5FC]/90 to-white/80" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="space-y-8"
          >
            {/* Logo */}
            <motion.div
              variants={fadeIn}
              className="flex items-center space-x-3"
            >
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">SM</span>
              </div>
              <div>
                {/* Pink and Blue puzzle pieces could go here */}
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl lg:text-7xl font-bold text-black"
            >
              smartMatch
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeInUp}
              className="text-xl lg:text-2xl text-gray-800 font-medium max-w-xl"
            >
              Bridging Health Gaps for Sustainable Healthcare Access
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-full"
                asChild
              >
                <Link href="#features">Get Started</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-[#B3E5FC] hover:bg-[#81D4FA] border-none text-black px-8 py-6 text-lg rounded-full"
                asChild
              >
                <Link href="#download">Download Now</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm animate-float">
              <Image
                src="/images/app-screenshots/welcome-screen.png"
                alt="SmartMatch App"
                width={400}
                height={800}
                className="drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
```

---

## Phase 4: Features Section (1.5 hours)

### 4.1 Create Feature Card Component
**File: `components/ui/feature-card.tsx`**

```typescript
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
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-blue-500 rounded-2xl flex items-center justify-center">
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
```

### 4.2 Create Features Section
**File: `components/sections/features-section.tsx`**

```typescript
'use client';

import { Users, FlaskConical, Droplet } from 'lucide-react';
import { FeatureCard } from '@/components/ui/feature-card';

export default function FeaturesSection() {
  const features = [
    {
      icon: Users,
      title: 'Match with Specialists',
      description:
        'Connect with healthcare specialists in your area based on your unique medical profile, including blood type, genotype, and phenotype.',
      imageSrc: '/images/app-screenshots/connect-screen.png'
    },
    {
      icon: FlaskConical,
      title: 'Access Clinical Trials',
      description:
        'Find and match with clinical trials that fit your medical profile. Contribute to medical research while accessing cutting-edge treatments.',
      imageSrc: '/images/app-screenshots/trials-screen.png'
    },
    {
      icon: Droplet,
      title: 'Request Lab Tests',
      description:
        'Easily request and track lab tests from your profile. Stay on top of your health with comprehensive testing options.',
      imageSrc: '/images/app-screenshots/labs-screen.png'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How SmartMatch Works
          </h2>
          <p className="text-xl text-gray-600">
            Three powerful features to transform your healthcare experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## Phase 5: Pricing Section (1 hour)

### 5.1 Create Pricing Card
**File: `components/ui/pricing-card.tsx`**

```typescript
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
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="h-full"
    >
      <Card
        className={`h-full relative ${
          highlighted
            ? 'border-pink-500 border-2 shadow-2xl scale-105'
            : 'border-gray-200'
        }`}
      >
        {badge && (
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-blue-500 text-white">
            {badge}
          </Badge>
        )}

        <CardHeader className="text-center pb-8 pt-8">
          <h3 className="text-2xl font-bold mb-2">{name}</h3>
          <div className="mb-2">
            <span className="text-5xl font-bold">{price}</span>
            {period && <span className="text-gray-600 ml-2">{period}</span>}
          </div>
          <p className="text-gray-600">{description}</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Features List */}
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Button
            className={`w-full ${
              highlighted
                ? 'bg-gradient-to-r from-pink-500 to-blue-500 hover:opacity-90'
                : 'bg-black hover:bg-gray-800'
            } text-white`}
            size="lg"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
```

### 5.2 Create Pricing Section
**File: `components/sections/pricing-section.tsx`**

```typescript
'use client';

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
    <section id="pricing" className="py-24 bg-gradient-to-br from-[#B3E5FC] to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600">
            Flexible pricing for individuals and families
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} delay={index * 0.1} />
          ))}
        </div>

        {/* Payment Methods Note */}
        <div className="mt-12 text-center text-gray-600">
          <p>We accept Card, Healthcare Integration, and Health Insurance</p>
        </div>
      </div>
    </section>
  );
}
```

---

## Phase 6: Footer (30 mins)

### 6.1 Create Footer Component
**File: `components/footer/footer.tsx`**

```typescript
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const footerLinks = {
    product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Download', href: '#download' }
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'Blog', href: '#' }
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'HIPAA Compliance', href: '#' }
    ],
    support: [
      { label: 'Help Center', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Contact Support', href: '#contact' }
    ]
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-lg">SM</span>
              </div>
              <span className="text-xl font-bold">SmartMatch</span>
            </div>
            <p className="text-gray-400 text-sm">
              Bridging health gaps for sustainable healthcare access
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2024 SmartMatch. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

---

## Phase 7: Main Page Assembly (30 mins)

### 7.1 Update Main Page
**File: `app/page.tsx`**

```typescript
import Navbar from '@/components/navigation/navbar';
import HeroSection from '@/components/sections/hero-section';
import FeaturesSection from '@/components/sections/features-section';
import PricingSection from '@/components/sections/pricing-section';
import Footer from '@/components/footer/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      {/* Add more sections as you build them */}
      <Footer />
    </main>
  );
}
```

### 7.2 Update Layout Metadata
**File: `app/layout.tsx`**

```typescript
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'SmartMatch - Bridging Health Gaps for Sustainable Healthcare Access',
  description:
    'Connect with healthcare specialists, access clinical trials, and request lab tests based on your unique medical profile.',
  keywords: [
    'healthcare',
    'medical specialists',
    'clinical trials',
    'lab tests',
    'health matching'
  ],
  authors: [{ name: 'SmartMatch' }],
  openGraph: {
    title: 'SmartMatch - Healthcare Access Made Easy',
    description:
      'Connect with specialists, trials, and labs based on your medical profile',
    type: 'website',
    images: ['/images/og-image.png']
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
```

---

## Phase 8: Testing & Optimization (1 hour)

### Checklist:

- [ ] Test all navigation links
- [ ] Verify mobile menu functionality
- [ ] Test responsive design on different screen sizes
- [ ] Check image optimization (all images should use Next.js Image)
- [ ] Test smooth scrolling
- [ ] Verify all CTAs work
- [ ] Check accessibility (keyboard navigation, screen readers)
- [ ] Test page load performance
- [ ] Verify animations work smoothly
- [ ] Check color contrast ratios
- [ ] Test on different browsers
- [ ] Validate HTML
- [ ] Check console for errors

---

## Next Steps (Optional Enhancements)

1. **App Showcase Section** - Carousel of app screenshots
2. **Benefits Section** - Detailed benefits with icons
3. **Testimonials Section** - User reviews
4. **CTA Section** - Final conversion section
5. **Contact Form** - Supabase integration
6. **Newsletter** - Email subscription
7. **Analytics** - Add tracking
8. **SEO** - Sitemap, robots.txt, structured data

---

## Deployment

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Deploy to Vercel
vercel

# Or push to GitHub and connect Vercel
git add .
git commit -m "Initial SmartMatch landing page"
git push origin main
```

---

## Pro Tips

1. **Use the actual screenshots**: Replace placeholder paths with your actual screenshot files
2. **Optimize images**: Use WebP format and proper sizing
3. **Test on real devices**: Mobile behavior can differ from desktop browser resizing
4. **Monitor performance**: Use Lighthouse to maintain 90+ scores
5. **Iterate based on data**: Add analytics and optimize based on user behavior