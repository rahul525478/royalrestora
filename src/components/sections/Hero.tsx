'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Crown, Star, Tag, Users, Utensils, BookOpen, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Hero Background Image */}
      <Image
        src="/images/hero-bg.webp"
        alt="The Royal Restora Main Hall Dining Ambience"
        fill
        priority
        className="object-cover object-center scale-105 animate-pulse duration-[10000ms]"
      />

      {/* Gradient Overlay Inspired by Palette */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/85 to-brand-dark/95 z-0" />
      <div className="absolute inset-0 bg-radial-gradient from-indigo-900/20 via-brand-dark/70 to-brand-dark/90 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Crown Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 backdrop-blur-md text-xs font-semibold tracking-widest text-brand-goldLight uppercase mb-6"
        >
          <Crown className="w-4 h-4 text-brand-gold" />
          Kotulpur's Premier Multi-Cuisine Dining Destination
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight text-white mb-4"
        >
          Where Culinary Craft Meets{' '}
          <span className="text-gradient-aura">Royal Hospitality</span>
        </motion.h1>

        {/* Bengali Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-bengali text-lg sm:text-2xl text-brand-goldLight font-semibold mb-6 tracking-wide"
        >
          দ্যা রয়াল রেস্তোরা — কোতুলপুরের সেরা ও অভিজাত ফ্যামিলি ডাইনিং অভিজ্ঞতা
        </motion.p>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8"
        >
          Immerse yourself in a luxury dining journey featuring authentic Dum Biryanis, rich Mughlai Kormas, Italian pastas, and Asian stir-fries—crafted with passion in an elegant air-conditioned ambience for unforgettable family moments.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <Link
            href="#reservation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-rose text-white shadow-glow hover:scale-105 transition-all duration-300"
          >
            <Utensils className="w-5 h-5" />
            Reserve a Table
          </Link>

          <Link
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-indigo-500/30 backdrop-blur-md hover:border-brand-indigo transition-all duration-300"
          >
            <BookOpen className="w-5 h-5 text-brand-azure" />
            View Menu
          </Link>
        </motion.div>

        {/* Floating Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 text-left border border-indigo-500/20 hover:border-brand-indigo/50 transition-all">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-brand-gold">
              <Star className="w-5 h-5 fill-brand-gold" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">4.8 Rating</div>
              <div className="text-xs text-slate-400">500+ Verified Guests</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 text-left border border-indigo-500/20 hover:border-brand-indigo/50 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-brand-rose">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Affordable Luxury</div>
              <div className="text-xs text-slate-400">Gourmet at Fair Prices</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 text-left border border-indigo-500/20 hover:border-brand-indigo/50 transition-all col-span-2 md:col-span-1">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-brand-azure">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Family Friendly</div>
              <div className="text-xs text-slate-400">Cozy & AC Seating</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <Link href="#about" aria-label="Scroll Down">
          <ChevronDown className="w-6 h-6 text-brand-indigo" />
        </Link>
      </div>
    </section>
  );
}
