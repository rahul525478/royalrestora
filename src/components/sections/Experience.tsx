'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, PartyPopper, Briefcase, Compass, Sparkles } from 'lucide-react';

const experiences = [
  {
    icon: Users,
    title: 'Family Gatherings',
    desc: 'Create cherished memories around generous platters in our cozy air-conditioned family dining area.',
    image: '/images/about-bg.webp',
    accent: 'from-indigo-500/20 to-violet-500/10',
  },
  {
    icon: PartyPopper,
    title: 'Birthday & Dinner Celebrations',
    desc: 'Exclusive VIP sofa lounge with custom lighting setups designed for private parties and milestones.',
    image: '/images/lounge-vip.webp',
    accent: 'from-violet-500/20 to-rose-500/10',
  },
  {
    icon: Briefcase,
    title: 'Business & Team Lunches',
    desc: 'Peaceful ambience and prompt service ideal for discussing ideas over gourmet multi-cuisine meals.',
    image: '/images/interior-corner.jpg',
    accent: 'from-cyan-500/15 to-indigo-500/10',
  },
  {
    icon: Compass,
    title: 'Travelers & Weekend Outings',
    desc: 'A welcoming culinary haven located conveniently at Hotel Abhishek for highway travelers and weekenders.',
    image: '/images/hero-bg.webp',
    accent: 'from-rose-500/15 to-purple-500/10',
  },
];

export default function Experience() {
  return (
    <section className="py-28 bg-section-c relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-indigo w-[420px] h-[420px] -top-20 -right-20 animate-glow-pulse" />
      <div className="orb-cyan   w-[380px] h-[380px] bottom-0 left-0 animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <Sparkles className="w-4 h-4" />
            Memorable Dining Moments
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Curated For Every <span className="text-gradient-aura">Occasion</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Whether celebrating a family milestone or enjoying a quick weekend lunch, The Royal Restora offers an atmosphere crafted for warmth and comfort.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="glass-card-glow rounded-2xl overflow-hidden flex flex-col group"
              >
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${exp.accent} via-transparent to-transparent`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1f]/80 via-transparent to-transparent" />

                  {/* Icon badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl icon-box-indigo text-brand-azure backdrop-blur-md flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-brand-azure transition-colors duration-300">
                    {exp.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {exp.desc}
                  </p>
                </div>

                {/* Bottom shimmer line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-indigo/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
