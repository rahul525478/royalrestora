'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '@/data/menu';
import LightboxModal from '@/components/ui/LightboxModal';
import { Camera, Maximize2 } from 'lucide-react';

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="py-28 bg-section-a relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-indigo w-[440px] h-[440px] -top-28 left-0 animate-glow-pulse" />
      <div className="orb-rose   w-[360px] h-[360px] bottom-0 right-0 animate-glow-pulse" style={{ animationDelay: '1.8s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <Camera className="w-4 h-4" />
            Visual Experience
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Photo <span className="text-gradient-aura">Gallery</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Take a visual tour of our luxurious interior, signature dishes, and vibrant dining atmosphere.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              onClick={() => openLightbox(idx)}
              className="relative h-64 rounded-2xl overflow-hidden glass-card-premium border border-indigo-500/25 cursor-pointer group shadow-xl"
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6">
                <h4 className="font-serif text-lg font-bold text-white">{img.title}</h4>
                <span className="text-xs uppercase tracking-wider text-brand-goldLight">{img.category}</span>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-brand-indigo/50 transition-all duration-400 pointer-events-none" />

              {/* Expand icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-brand-dark/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        currentIndex={currentIndex}
        items={GALLERY_IMAGES}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setCurrentIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
        onNext={() => setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)}
      />
    </section>
  );
}
