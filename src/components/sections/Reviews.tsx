'use client';

import { motion } from 'framer-motion';
import { Star, MessageSquareQuote, CheckCircle2, Quote } from 'lucide-react';

const reviews = [
  {
    id: '1',
    name: 'Anirban Mukherjee',
    tag: 'Local Guide • Verified Guest',
    quote: 'The best restaurant in Kotulpur without a doubt! Their Mutton Dum Biryani and Chicken Korma are absolutely heavenly. The lighting and interior decor are so elegant!',
    rating: 5,
    initial: 'A',
    accent: 'from-indigo-500 via-violet-500 to-purple-600',
  },
  {
    id: '2',
    name: 'Sunita Roy',
    tag: 'Family Dining • Verified Guest',
    quote: "We celebrated my daughter's birthday in their VIP Family Lounge. The seating was super comfortable, behavior of the staff was polite, and prices are very reasonable!",
    rating: 5,
    initial: 'S',
    accent: 'from-violet-500 via-purple-500 to-rose-500',
  },
  {
    id: '3',
    name: 'Rahul Dasgupta',
    tag: 'Food Critic • Verified Guest',
    quote: 'Tried their Special Mixed Fried Rice and White Sauce Alfredo Pasta. The pasta sauce was creamy and delicious! Cleanliness and AC ambience top notch.',
    rating: 5,
    initial: 'R',
    accent: 'from-rose-500 via-pink-500 to-indigo-500',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 bg-section-b relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-violet w-[400px] h-[400px] -top-20 right-10 animate-glow-pulse" />
      <div className="orb-rose   w-[340px] h-[340px] bottom-0 left-0 animate-glow-pulse" style={{ animationDelay: '2.5s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <MessageSquareQuote className="w-4 h-4" />
            Guest Testimonials
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            What Our Guests <span className="text-gradient-aura">Say About Us</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Real feedback from food lovers and families who dine with us in Kotulpur.
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className="glass-card-glow p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Shimmer top border */}
              <div className="absolute top-0 left-0 right-0 h-[1px] shimmer-border opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Quote icon watermark */}
              <div className="absolute top-5 right-5 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors duration-500">
                <Quote className="w-10 h-10" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 text-brand-gold mb-5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold" />
                  ))}
                  <span className="ml-2 text-xs text-brand-goldLight font-medium">{review.rating}.0</span>
                </div>

                {/* Quote */}
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic mb-8">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${review.accent} p-[2px] shrink-0`}>
                  <div className="w-full h-full bg-brand-dark rounded-full flex items-center justify-center font-bold text-white text-base">
                    {review.initial}
                  </div>
                </div>
                <div>
                  <div className="font-serif font-bold text-white text-base">{review.name}</div>
                  <div className="text-xs text-brand-azure flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{review.tag}</span>
                  </div>
                </div>
              </div>

              {/* Bottom glow reveal */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-rose/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
