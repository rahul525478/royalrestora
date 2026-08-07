'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Facebook, Youtube, Globe } from 'lucide-react';
import { RESTAURANT_INFO } from '@/data/menu';

export default function Location() {
  return (
    <section id="location" className="py-28 bg-section-location relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-cyan   w-[420px] h-[420px] -top-24 right-0 animate-glow-pulse" />
      <div className="orb-violet w-[360px] h-[360px] bottom-0 -left-20 animate-glow-pulse" style={{ animationDelay: '1.8s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <MapPin className="w-4 h-4" />
            Visit Us Today
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Location & <span className="text-gradient-aura">Contact Information</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Conveniently located at Hotel Abhishek, Kotulpur. We look forward to welcoming you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden border border-indigo-500/20 shadow-luxury flex flex-col justify-between"
          >
            <div className="relative h-80 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.654876412493!2d87.5914113!3d22.9845012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f83f2a893608fd%3A0x86b093375be26e7a!2sThe%20Royal%20Restora!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none filter contrast-105"
                allowFullScreen
                loading="lazy"
                title="The Royal Restora Google Map Location"
              />
            </div>

            <div className="p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-brand-azure shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-1">Restaurant Address</div>
                  <div className="text-sm text-slate-300">
                    {RESTAURANT_INFO.address}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-brand-rose shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1">Connect With Us</div>
                    <Link
                      href="#reservation"
                      className="text-sm font-semibold text-brand-goldLight hover:text-brand-gold transition-colors"
                    >
                      Reserve a Table
                    </Link>
                    <span className="text-xs text-slate-400 block mt-0.5">via WhatsApp instantly</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-1">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1">Official Website</div>
                    <a
                      href={`https://${RESTAURANT_INFO.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-brand-azure hover:underline"
                    >
                      {RESTAURANT_INFO.website}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-brand-azure shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-1">Opening Hours</div>
                  <div className="text-sm text-slate-300">
                    {RESTAURANT_INFO.hours}
                  </div>
                </div>
              </div>

              <Link
                href={RESTAURANT_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-rose text-white shadow-glow hover:scale-[1.02] transition-all"
              >
                <Navigation className="w-4 h-4" />
                Get Directions on Google Maps
              </Link>
            </div>
          </motion.div>

          {/* Social Media & Hospitality Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div className="glass-panel p-8 rounded-3xl border border-indigo-500/20 shadow-luxury space-y-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-brand-azure">
                Official Connect
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                Connect With Us
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Follow <strong>The Royal Restora</strong> on social media to explore behind-the-scenes cooking videos, chef specials, festive offers, and guest stories.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <Link
                  href={RESTAURANT_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-brand-indigo transition-all flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-white text-sm">Facebook</div>
                    <div className="text-xs text-slate-400">@theroyalrestora</div>
                  </div>
                </Link>

                <Link
                  href={RESTAURANT_INFO.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-brand-rose transition-all flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-white text-sm">YouTube</div>
                    <div className="text-xs text-slate-400">Royal Restora</div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Bengali Greeting Banner */}
            <div className="glass-panel-heavy p-8 rounded-3xl border border-brand-gold/30 text-center space-y-3">
              <div className="font-serif text-xl font-bold text-brand-gold">
                WELCOME TO HOTEL ABHISHEK
              </div>
              <h4 className="font-bengali text-xl font-bold text-brand-goldLight">
                আজই চলে আসুন দ্যা রয়াল রেস্তোরায়!
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm">
                আপনার ডাইনিং অভিজ্ঞতাকে আনন্দদায়ক করতে আমরা সর্বদা প্রস্তুত।
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
