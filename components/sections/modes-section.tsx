'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Activity, Heart, UserPlus, Database, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ModesSection() {
    const [activeMode, setActiveMode] = useState<'patient' | 'provider'>('patient');

    const modes = {
        patient: {
            label: 'For Patients',
            title: 'Take control of your health journey.',
            description: 'Everything you need to find the right care, right now.',
            features: [
                {
                    icon: Search,
                    title: 'Smart Matching',
                    desc: 'AI-driven specialist verification and matching.'
                },
                {
                    icon: Activity,
                    title: 'Care Tracking',
                    desc: 'Monitor your vitals and appointments in one place.'
                },
                {
                    icon: Heart,
                    title: 'Community Support',
                    desc: 'Connect with others sharing similar health journeys.'
                }
            ]
        },
        provider: {
            label: 'For Providers',
            title: 'Streamline your practice and outreach.',
            description: 'Connect with the right patients and manage trials efficiently.',
            features: [
                {
                    icon: UserPlus,
                    title: 'Patient Acquisition',
                    desc: 'Smart matching with pre-qualified patients.'
                },
                {
                    icon: Database,
                    title: 'Trial Management',
                    desc: 'Organize and recruit for clinical trials seamlessly.'
                },
                {
                    icon: Shield,
                    title: 'Verified Data',
                    desc: 'Access verified patient histories and improved outcomes.'
                }
            ]
        }
    };

    return (
        <section className="py-32 bg-secondary/30 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-primary rounded-full blur-3xl" />
                <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 tracking-tighter">
                        two modes, one mission.
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Whether you're seeking care or providing it, SmartMatch adapts to your needs.
                    </p>

                    {/* Toggle */}
                    <div className="mt-12 inline-flex items-center p-1 bg-white rounded-full border shadow-sm">
                        <button
                            onClick={() => setActiveMode('patient')}
                            className={`px-8 py-3 rounded-full text-base font-medium transition-all duration-300 ${activeMode === 'patient'
                                    ? 'bg-black text-white shadow-md'
                                    : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            Patient Mode
                        </button>
                        <button
                            onClick={() => setActiveMode('provider')}
                            className={`px-8 py-3 rounded-full text-base font-medium transition-all duration-300 ${activeMode === 'provider'
                                    ? 'bg-black text-white shadow-md'
                                    : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            Provider Mode
                        </button>
                    </div>
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeMode}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="grid lg:grid-cols-2 gap-16 items-center"
                    >
                        {/* Left Content */}
                        <div className="space-y-10">
                            <div>
                                <h3 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
                                    {modes[activeMode].title}
                                </h3>
                                <p className="text-xl text-muted-foreground leading-relaxed">
                                    {modes[activeMode].description}
                                </p>
                            </div>

                            <div className="space-y-8">
                                {modes[activeMode].features.map((feature, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 + 0.3 }}
                                        className="flex items-start space-x-4"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-white border flex items-center justify-center shrink-0">
                                            <feature.icon className="w-5 h-5 text-black" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-foreground">{feature.title}</h4>
                                            <p className="text-muted-foreground">{feature.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <Button size="lg" className="rounded-full px-8 h-12 text-base group" asChild>
                                <a href="#learn-more">
                                    Learn more about {modes[activeMode].label}
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </a>
                            </Button>
                        </div>

                        {/* Right Visual (Abstract Card) */}
                        <div className="relative">
                            <div className="aspect-square rounded-3xl bg-white border shadow-2xl p-8 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-50" />

                                {/* Abstract UI Elements */}
                                {activeMode === 'patient' ? (
                                    <div className="relative h-full flex flex-col justify-between">
                                        <div className="space-y-4">
                                            <div className="h-4 w-1/3 bg-black/10 rounded-full animate-pulse" />
                                            <div className="h-8 w-2/3 bg-black rounded-lg" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="h-32 bg-blue-500/10 rounded-2xl border border-blue-500/20 p-4">
                                                <div className="w-8 h-8 rounded-full bg-blue-500 mb-2" />
                                            </div>
                                            <div className="h-32 bg-pink-500/10 rounded-2xl border border-pink-500/20 p-4">
                                                <div className="w-8 h-8 rounded-full bg-pink-500 mb-2" />
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="relative h-full flex flex-col justify-between">
                                        <div className="space-y-4">
                                            <div className="h-4 w-1/3 bg-black/10 rounded-full animate-pulse" />
                                            <div className="h-8 w-2/3 bg-black rounded-lg" />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-16 bg-white rounded-xl border shadow-sm p-4 flex items-center space-x-3">
                                                <div className="w-10 h-10 rounded-full bg-gray-100" />
                                                <div className="space-y-2 flex-1">
                                                    <div className="h-2 w-1/2 bg-gray-200 rounded" />
                                                </div>
                                            </div>
                                            <div className="h-16 bg-white rounded-xl border shadow-sm p-4 flex items-center space-x-3">
                                                <div className="w-10 h-10 rounded-full bg-gray-100" />
                                                <div className="space-y-2 flex-1">
                                                    <div className="h-2 w-1/2 bg-gray-200 rounded" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
