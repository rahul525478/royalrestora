'use client';

import Link from 'next/link';
import { Facebook, Youtube, Phone, MapPin, Clock, ArrowUp, Globe } from 'lucide-react';
import { RESTAURANT_INFO } from '@/data/menu';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-section-d border-t border-indigo-500/20 pt-16 pb-12 relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-violet w-[440px] h-[440px] -top-32 right-0 animate-glow-pulse" />
      <div className="orb-indigo w-[360px] h-[360px] bottom-0 left-0 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      {/* Shimmer top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] shimmer-border z-10" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo via-brand-violet to-brand-rose p-[2px]">
                <div className="w-full h-full bg-brand-dark rounded-full flex items-center justify-center font-serif text-lg font-bold text-white">
                  R
                </div>
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-white">{RESTAURANT_INFO.name}</div>
                <div className="font-bengali text-xs text-brand-gold font-semibold">{RESTAURANT_INFO.bengaliName}</div>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Kotulpur's premier multi-cuisine family restaurant located at Hotel Abhishek. Dedicated to rich authentic flavors, elegant ambience, and memorable dining experiences.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <Link
                href={RESTAURANT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-brand-azure hover:bg-brand-indigo hover:text-white transition-all"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href={RESTAURANT_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-brand-rose hover:bg-brand-rose hover:text-white transition-all"
                aria-label="YouTube Channel"
              >
                <Youtube className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="w-9 h-9 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all"
                aria-label="Call Restaurant"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-brand-indigo">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['Home', 'About', 'Menu', 'Why Us', 'Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-brand-azure transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cuisines */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-brand-indigo">
              Cuisines
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Mughlai Biryani</li>
              <li>Handi Curries</li>
              <li>Fried Rice</li>
              <li>Hakka Chowmein</li>
              <li>Alfredo Pasta</li>
            </ul>
          </div>

          {/* Business Hours & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-brand-indigo">
              Opening Hours & Info
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-brand-gold" />
                <span>{RESTAURANT_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-brand-rose" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-white font-semibold">
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Globe className="w-4 h-4 text-brand-azure" />
                <a href={`https://${RESTAURANT_INFO.website}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {RESTAURANT_INFO.website}
                </a>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-400 pt-1">
                <MapPin className="w-4 h-4 text-brand-azure shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 <strong>The Royal Restora (দ্যা রয়াল রেস্তোরা)</strong>. All Rights Reserved. At Hotel Abhishek.
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo to-brand-rose flex items-center justify-center text-white shadow-glow hover:scale-110 transition-transform"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
