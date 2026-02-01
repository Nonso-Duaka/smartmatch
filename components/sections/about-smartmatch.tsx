'use client';

import { motion } from 'framer-motion';
import {
    Search,
    Users,
    Activity,
    Database,
    ShieldCheck,
    HeartHandshake
} from 'lucide-react';

export default function AboutSection() {
    const features = [
        {
            icon: Users,
            title: "Clinical Trial Recruitment",
            description: "A B2B infrastructure layer for sponsors, CROs, and hospitals to reach diverse, high-quality participants efficiently."
        },
        {
            icon: Search,
            title: "Provider Discovery",
            description: "Culturally competent discovery database allows users to filter by specialty, cultural alignment, and location."
        },
        {
            icon: Activity,
            title: "Preventive Health",
            description: "Mail-in testing kits for at-home screening, early health monitoring, and long-term proactive engagement."
        },
        {
            icon: Database,
            title: "Real-Time Alerts",
            description: "Instant notifications for clinical trial opportunities based on user demographics, health interests, and geography."
        },
        {
            icon: HeartHandshake,
            title: "Community Trust",
            description: "Addressing medical mistrust through community-embedded outreach, local partnerships, and transparency."
        },
        {
            icon: ShieldCheck,
            title: "Engagement Analytics",
            description: "Comprehensive tools for tracking recruitment performance, diversity metrics, and retention real-time."
        }
    ];

    return (
        <section className="py-28 lg:py-36 bg-gray-50" id="about">
            <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
                {/* Header */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-4">our mission</p>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-display text-gray-900">
                            healthcare shouldn't feel fragmented.
                        </h2>
                    </motion.div>
                </div>

                {/* Feature Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.06, duration: 0.4 }}
                            className="group p-7 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center mb-5">
                                <feature.icon className="w-5 h-5 text-white" />
                            </div>

                            <h3 className="text-lg font-bold mb-2 font-display tracking-tight text-gray-900">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Market Context - Dark Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center bg-gray-900 text-white rounded-3xl p-10 md:p-16"
                >
                    <div className="space-y-6">
                        <h3 className="text-3xl md:text-4xl font-bold font-display tracking-tight">Solving the $47 Trillion Problem.</h3>
                        <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light">
                            Chronic diseases remain a leading cause of death, yet clinical trial participation remains uneven.
                            SmartMatch bridges the gap between underserved communities and life-saving research,
                            solving the critical challenges of low trust, poor cultural competence, and inadequate outreach.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-3">
                            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-semibold tracking-wide flex items-center">
                                <span className="w-2 h-2 rounded-full bg-[#2196F3] mr-2" />
                                DIVERSE RECRUITMENT
                            </span>
                            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-semibold tracking-wide flex items-center">
                                <span className="w-2 h-2 rounded-full bg-[#E91E63] mr-2" />
                                HEALTH EQUITY
                            </span>
                        </div>
                    </div>

                    <div className="relative h-64 lg:h-full min-h-[280px] rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
                        <div className="text-center p-8">
                            <div className="text-6xl md:text-7xl font-bold mb-3 font-display text-[#2196F3]">1.5 - 2x</div>
                            <p className="text-gray-400 text-base md:text-lg font-medium">Higher burden of chronic disease <br /> in underserved communities</p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
