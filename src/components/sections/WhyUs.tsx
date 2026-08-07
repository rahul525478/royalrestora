'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  Sparkle,
  Leaf,
  Globe2,
  DollarSign,
  Zap,
  HeartHandshake,
  Users,
  Armchair,
  Heart
} from 'lucide-react';

const pillars = [
  { icon: Sparkle,       title: 'Premium Ambience',      desc: 'Decorated false ceilings, mood lighting, and beach sunset murals.', color: 'indigo' },
  { icon: Leaf,          title: '100% Fresh Food',        desc: 'Hand-picked local vegetables, fresh meats, and authentic whole spices daily.', color: 'violet' },
  { icon: Globe2,        title: 'Multi-Cuisine Menu',     desc: 'Mughlai Dum Biryanis, Indian curries, Chinese wok, and Italian Alfredo pastas.', color: 'indigo' },
  { icon: DollarSign,    title: 'Affordable Pricing',     desc: 'Luxury dining experience and generous family portions at fair prices.', color: 'rose' },
  { icon: Zap,           title: 'Quick Service',          desc: 'Piping hot food delivered fresh from woks and tandoors directly to your table.', color: 'violet' },
  { icon: HeartHandshake,title: 'Courteous Staff',        desc: 'Attentive, respectful, and polite service ensuring you feel treated like royalty.', color: 'indigo' },
  { icon: Users,         title: 'Family Friendly',        desc: 'Peaceful, safe, air-conditioned environment suitable for all generations.', color: 'rose' },
  { icon: Armchair,      title: 'VIP Plush Seating',      desc: 'Exclusive VIP leather sofa lounge available for family parties and gatherings.', color: 'violet' },
  { icon: Heart,         title: 'Memorable Hospitality',  desc: 'Building lifelong guest relationships through consistent taste and genuine care.', color: 'indigo' },
];

const iconBoxClass: Record<string, string> = {
  indigo: 'icon-box-indigo text-brand-azure',
  violet: 'icon-box-violet text-violet-400',
  rose:   'icon-box-rose text-brand-rose',
};

export default function WhyUs() {
  return (
    <section id="why-us" className="py-28 bg-section-b relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-violet w-[420px] h-[420px] -top-20 right-0 animate-glow-pulse" />
      <div className="orb-indigo w-[380px] h-[380px] bottom-10 -left-20 animate-glow-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <Sparkles className="w-4 h-4" />
            The Royal Advantage
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-gradient-aura">The Royal Restora</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Every detail of your dining experience is curated with passion, perfection, and genuine warmth.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className="glass-card-glow rounded-2xl p-8 flex flex-col group relative overflow-hidden"
              >
                {/* Corner glow accent */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-indigo-500/10 via-violet-500/8 to-rose-500/8 rounded-bl-full pointer-events-none group-hover:scale-150 group-hover:opacity-70 transition-all duration-500 opacity-50" />

                {/* Icon box */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${iconBoxClass[pillar.color]}`}>
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="font-serif text-xl font-bold text-white mb-2 group-hover:text-brand-azure transition-colors duration-300">
                  {pillar.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {pillar.desc}
                </p>

                {/* Bottom shimmer line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-indigo/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
