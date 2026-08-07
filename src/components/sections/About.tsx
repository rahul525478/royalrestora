'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Heart, UtensilsCrossed } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Specialty Dishes', value: '50+' },
    { label: 'Fresh Ingredients', value: '100%' },
    { label: 'Customer Rating', value: '4.8★' },
    { label: 'Happy Families', value: '10,000+' },
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden bg-section-a">

      {/* Ambient orbs */}
      <div className="orb-indigo w-[500px] h-[500px] -top-32 -left-40 animate-glow-pulse" />
      <div className="orb-violet w-[400px] h-[400px] bottom-0 right-0 animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Top fade */}
      <div className="section-fade-top" />
      {/* Bottom fade */}
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Images Presentation */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            {/* Glow ring behind main image */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-600/20 via-violet-600/10 to-rose-600/10 blur-2xl scale-105 pointer-events-none" />

            <div className="relative h-[440px] sm:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-indigo-500/25">
              <Image
                src="/images/about-bg.webp"
                alt="The Royal Restora Interior Sunset Mural Dining — Premium Family Restaurant Kotulpur"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/10 to-transparent" />
              {/* Subtle corner shimmer */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Overlapping Secondary Image */}
            <div className="absolute -bottom-8 -right-6 sm:-right-8 w-3/5 h-60 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-2xl hidden sm:block">
              <Image
                src="/images/interior-corner.jpg"
                alt="Cozy Dining Table Booth — The Royal Restora"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent" />
            </div>

            {/* Floating Award Badge */}
            <div className="absolute top-6 left-6 glass-card-elevated p-4 rounded-2xl border border-brand-gold/30 shadow-2xl flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold to-amber-600 flex items-center justify-center text-brand-dark font-bold shadow-lg">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif font-bold text-white text-lg">#1 Choice</div>
                <div className="text-xs text-brand-goldLight uppercase tracking-wider">in Kotulpur</div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure">
              <UtensilsCrossed className="w-4 h-4" />
              Our Culinary Story
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              A Legacy of Taste, Comfort & <span className="text-gradient-aura">Warm Hospitality</span>
            </h2>

            <p className="font-bengali text-brand-goldLight text-lg sm:text-xl font-semibold">
              স্বাদ ও আতিথেয়তার এক অনন্য মেলবন্ধন — আপনার পরিবারের জন্য কোতুলপুরের সবচেয়ে পছন্দের রেস্তোরা।
            </p>

            <p className="text-slate-300 leading-relaxed">
              Located in Kotulpur, West Bengal, <strong>The Royal Restora (দ্যা রয়াল রেস্তোরা)</strong> was established to provide food enthusiasts and families with an opulent dining atmosphere paired with world-class multi-cuisine delicacies at honest, pocket-friendly prices.
            </p>

            <p className="text-slate-300 leading-relaxed">
              From slow-cooked aromatic Dum Biryani and tender Mughlai Kormas to freshly wok-flipped Hakka noodles and silky Alfredo pastas, every meal is prepared by senior chefs using hand-picked spices and farm-fresh ingredients.
            </p>

            {/* Features Checklist */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                'Warm & Courteous Staff',
                '100% Hygienic Kitchen',
                'Air Conditioned Comfort',
                'Multi-Cuisine Expertise',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-brand-rose shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Counter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 glass-card-elevated rounded-3xl p-8 border border-indigo-500/25 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative overflow-hidden"
        >
          {/* Shimmer top border */}
          <div className="absolute top-0 left-0 right-0 h-[1px] shimmer-border" />
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-gradient-aura">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
