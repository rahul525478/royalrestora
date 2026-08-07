'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Crown, Armchair, Utensils, Car, Truck, Users, Hotel, CalendarCheck } from 'lucide-react';

const servicesList = [
  { icon: Utensils, title: 'Dine-In Luxury',          desc: 'Relaxed AC dining hall with attentive table service.',                     color: 'indigo' },
  { icon: Car,      title: 'Drive-Through & Takeaway', desc: 'Fast takeaway packaging for delicious food on the go.',                    color: 'violet' },
  { icon: Truck,    title: 'No-Contact Delivery',      desc: 'Hygienic home delivery across Kotulpur area.',                            color: 'rose'   },
  { icon: Users,    title: 'Family & Group Dining',    desc: 'Spacious seating setups for large family reunions.',                      color: 'indigo' },
  { icon: Crown,    title: 'VIP Celebration Lounge',   desc: 'Plush sofa lounge for birthdays and celebrations.',                      color: 'violet' },
  { icon: Hotel,    title: 'Hotel Guest Dining',       desc: 'Special multi-cuisine orders for nearby travelers.',                      color: 'rose'   },
];

const iconBoxClass: Record<string, string> = {
  indigo: 'icon-box-indigo text-brand-azure',
  violet: 'icon-box-violet text-violet-400',
  rose:   'icon-box-rose text-brand-rose',
};

export default function Services() {
  return (
    <section id="services" className="py-28 bg-section-c relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-cyan   w-[480px] h-[480px] -top-24 right-0 animate-glow-pulse" />
      <div className="orb-violet w-[360px] h-[360px] bottom-0 left-0 animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <Armchair className="w-4 h-4" />
            What We Offer
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="text-gradient-aura">Premium Services</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            From intimate family meals to exclusive VIP celebrations — we have an experience crafted just for you.
          </p>
        </div>

        {/* VIP Lounge Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card-premium rounded-3xl overflow-hidden border border-indigo-500/30 grid grid-cols-1 lg:grid-cols-12 gap-0 items-center mb-14 shadow-2xl relative"
        >
          {/* Shimmer top border */}
          <div className="absolute top-0 left-0 right-0 h-[1px] shimmer-border z-10" />

          <div className="lg:col-span-6 relative h-80 sm:h-[420px] w-full overflow-hidden">
            <Image
              src="/images/lounge-vip.webp"
              alt="The Royal Restora VIP Leather Sofa Lounge — Kotulpur"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent lg:to-[#0d1530]/80 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent lg:hidden" />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold uppercase tracking-wider text-brand-goldLight">
              <Armchair className="w-4 h-4 text-brand-gold" />
              Exclusive Experience
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              VIP Family Lounge & <span className="text-gradient-aura">Party Dining</span>
            </h3>

            <p className="font-bengali text-brand-goldLight text-lg font-semibold">
              আপনার বিশেষ পারিবারিক অনুষ্ঠান ও জন্মদিনের জন্য আমাদের রয়াল ভিআইপি লাউঞ্জ।
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Whether hosting a birthday party, family reunion, or private dinner, our VIP Lounge offers plush leather sectional seating, peaceful forest nature wall decor, and dedicated server assistance.
            </p>

            <Link
              href="#reservation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-rose text-white shadow-glow hover:scale-105 transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              Reserve VIP Lounge
            </Link>
          </div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card-glow p-6 rounded-2xl flex flex-col items-center text-center group relative overflow-hidden"
              >
                {/* Corner glow */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/10 to-rose-500/5 rounded-bl-full pointer-events-none group-hover:scale-150 group-hover:opacity-70 transition-all duration-500 opacity-40" />

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 ${iconBoxClass[service.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-brand-azure transition-colors duration-300">
                  {service.title}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {service.desc}
                </p>

                {/* Bottom reveal line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-indigo/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
