'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarCheck, Phone, Navigation, Crown } from 'lucide-react';
import { RESTAURANT_INFO } from '@/data/menu';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-section-d">

      {/* Ambient orbs */}
      <div className="orb-violet w-[500px] h-[500px] -top-32 left-1/2 -translate-x-1/2 animate-glow-pulse" />
      <div className="orb-rose   w-[380px] h-[380px] bottom-0 left-0 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      <div className="orb-indigo w-[360px] h-[360px] bottom-0 right-0 animate-glow-pulse" style={{ animationDelay: '1s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-16 border border-indigo-500/30 shadow-2xl text-center glass-card-elevated"
        >
          {/* Background image overlay */}
          <Image
            src="/images/hero-bg.webp"
            alt="The Royal Restora Ambience Background"
            fill
            className="object-cover object-center opacity-10 scale-105"
          />

          {/* Layered gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#09101e]/90 via-[#09101e]/85 to-[#09101e]/90 z-0" />
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/25 via-purple-900/15 to-rose-900/25 z-0 pointer-events-none" />

          {/* Shimmer top border */}
          <div className="absolute top-0 left-0 right-0 h-[1px] shimmer-border z-10" />
          {/* Shimmer bottom border */}
          <div className="absolute bottom-0 left-0 right-0 h-[1px] shimmer-border z-10" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold uppercase tracking-widest text-brand-goldLight">
              <Crown className="w-4 h-4 text-brand-gold" />
              Unforgettable Culinary Experience
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              Ready to Taste <span className="text-gradient-aura">Royal Hospitality?</span>
            </h2>

            <p className="font-bengali text-brand-goldLight text-lg sm:text-xl font-semibold">
              আজই আপনার পরিবারের সাথে চলে আসুন দ্যা রয়াল রেস্তোরায়!
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Join us at Hotel Abhishek, Floor 1, Kotulpur for authentic Dum Biryanis, rich Handi Curries, Italian Alfredos, and freshly flipped Hakka noodles in a luxurious air-conditioned atmosphere.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#reservation"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-rose text-white shadow-glow hover:scale-105 transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                Reserve Table Now
              </Link>

              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider glass-card-premium text-white border border-indigo-500/30 hover:border-brand-indigo transition-all"
              >
                <Phone className="w-4 h-4 text-brand-gold" />
                Call {RESTAURANT_INFO.phoneDisplay}
              </a>

              <Link
                href={RESTAURANT_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider bg-indigo-500/10 text-brand-azure border border-indigo-500/30 hover:bg-brand-indigo hover:text-white transition-all"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
