'use client';

import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const team = [
    {
        name: 'Nonso Duaka',
        role: 'CEO',
        image: '/images/nonso-profile.jpg',
        linkedin: 'https://www.linkedin.com/in/nonso-duaka-3117b8316/',
    },
    {
        name: 'Favour Aina',
        role: 'COO',
        image: '/images/favour-profile.jpg',
        linkedin: 'https://www.linkedin.com/in/favour-aina-1abj/',
    },
    {
        name: 'Samuel Torto',
        role: 'CFO',
        image: '/images/sam-profile.jpg',
        linkedin: 'https://www.linkedin.com/in/samuel-torto-a4b19027a/',
    },
    {
        name: 'Mussie Samuel',
        role: 'CTO',
        image: '/images/mussie-profile.jpg',
        linkedin: 'https://www.linkedin.com/in/mssamuel01/',
    },
];

export default function TeamSection() {
    return (
        <section id="team" className="py-28 lg:py-36 bg-white">
            <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-4"
                    >
                        <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">about us</p>
                        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 font-display lowercase tracking-tight">
                            meet the team
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg font-light">
                            built by innovators, for communities. we're a team of passionate builders
                            bringing together experience from diverse backgrounds to reimagine healthcare access.
                        </p>
                    </motion.div>
                </div>

                {/* Team Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="group"
                        >
                            {/* Image Card */}
                            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-gray-100 cursor-pointer">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                                />

                                {/* Full Card Link */}
                                <Link
                                    href={member.linkedin}
                                    target="_blank"
                                    className="absolute inset-0 z-10"
                                    aria-label={`View ${member.name}'s LinkedIn`}
                                />

                                {/* LinkedIn Badge */}
                                <div className="absolute top-3 right-3 z-20 pointer-events-none">
                                    <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                                        <Linkedin className="w-4 h-4 text-[#0077b5]" />
                                    </div>
                                </div>

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            </div>

                            {/* Text Info */}
                            <div className="text-center">
                                <h4 className="text-lg font-bold text-gray-900 mb-0.5 font-display">
                                    {member.name}
                                </h4>
                                <p className="text-gray-500 font-medium text-sm uppercase tracking-wide">
                                    {member.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
