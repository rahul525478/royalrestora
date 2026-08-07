'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, BookOpen, CalendarCheck, Maximize2, X, ZoomIn, ZoomOut, RotateCcw,
} from 'lucide-react';

// ── The one source-of-truth for the menu image ─────────────────────────────
const MENU_IMAGE = '/images/menu-card-biryani.png';
const MENU_ALT   = 'The Royal Restora Official Menu Card — Dum Biryani, Mughlai, Handi Curry, Chinese & Continental';

// ── Zoom/Pan state type ─────────────────────────────────────────────────────
type DragState = { x: number; y: number; startX: number; startY: number; dragging: boolean };

export default function Menu() {
  const [modalOpen, setModalOpen]   = useState(false);
  const [zoom, setZoom]             = useState(1);
  const [pan, setPan]               = useState({ x: 0, y: 0 });
  const dragRef                     = useRef<DragState>({ x: 0, y: 0, startX: 0, startY: 0, dragging: false });

  const openModal  = () => { setModalOpen(true); setZoom(1); setPan({ x: 0, y: 0 }); };
  const closeModal = () => { setModalOpen(false); setZoom(1); setPan({ x: 0, y: 0 }); };

  // Escape key closes modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
    if (modalOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalOpen]);

  const zoomIn   = (e: React.MouseEvent) => { e.stopPropagation(); setZoom((z) => Math.min(z + 0.4, 4)); };
  const zoomOut  = (e: React.MouseEvent) => { e.stopPropagation(); setZoom((z) => { const nz = Math.max(z - 0.4, 1); if (nz === 1) setPan({ x: 0, y: 0 }); return nz; }); };
  const resetZoom = (e: React.MouseEvent) => { e.stopPropagation(); setZoom(1); setPan({ x: 0, y: 0 }); };

  /* ── Mouse drag-to-pan ─────────────────────────────────────────────── */
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (zoom <= 1) return;
    e.preventDefault();
    dragRef.current = { ...dragRef.current, dragging: true, startX: e.clientX - pan.x, startY: e.clientY - pan.y };
  }, [zoom, pan]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragRef.current.dragging) return;
    setPan({ x: e.clientX - dragRef.current.startX, y: e.clientY - dragRef.current.startY });
  }, []);

  const onMouseUp = useCallback(() => { dragRef.current.dragging = false; }, []);

  /* ── Touch drag-to-pan ─────────────────────────────────────────────── */
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (zoom <= 1 || e.touches.length !== 1) return;
    const t = e.touches[0];
    dragRef.current = { ...dragRef.current, dragging: true, startX: t.clientX - pan.x, startY: t.clientY - pan.y };
  }, [zoom, pan]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!dragRef.current.dragging || e.touches.length !== 1) return;
    e.preventDefault();
    const t = e.touches[0];
    setPan({ x: t.clientX - dragRef.current.startX, y: t.clientY - dragRef.current.startY });
  }, []);

  const onTouchEnd = useCallback(() => { dragRef.current.dragging = false; }, []);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-section-menu relative overflow-hidden">

      {/* Decorative background orbs */}
      <div className="orb-indigo w-[440px] h-[440px] -top-32 right-0 animate-glow-pulse" />
      <div className="orb-violet w-[360px] h-[360px] bottom-0 -left-20 animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ──────────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
            <Sparkles className="w-4 h-4" />
            Gastronomic Delights
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="text-gradient-aura">Signature Menu</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            From Royal Dum Biryanis and Mughlai curries to Chinese rice bowls, Hakka noodles, and Continental pasta — every dish crafted with passion.
          </p>
        </div>

        {/* ── Two-Column Card ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="glass-panel rounded-3xl p-5 sm:p-8 border border-indigo-500/30 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

            {/* ── LEFT: Menu Image ──────────────────────────────────── */}
            <div
              role="button"
              aria-label="Click to view full menu"
              tabIndex={0}
              onClick={openModal}
              onKeyDown={(e) => e.key === 'Enter' && openModal()}
              className="relative w-full max-w-lg mx-auto rounded-2xl overflow-hidden cursor-zoom-in shadow-luxury border border-white/10 group"
            >
              <Image
                src={MENU_IMAGE}
                alt={MENU_ALT}
                width={800}
                height={720}
                quality={100}
                priority
                className="w-full h-auto object-contain group-hover:scale-[1.015] transition-transform duration-700"
              />

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-dark/80 backdrop-blur-md border border-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                  <ZoomIn className="w-4 h-4 text-brand-azure" />
                  Click to Zoom
                </div>
              </div>

              {/* Expand badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-dark/80 backdrop-blur-md border border-white/20 text-white text-xs font-semibold group-hover:bg-brand-indigo transition-colors duration-300">
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Expand</span>
              </div>

              {/* Official Menu badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-gold text-brand-dark text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
                Official Menu
              </div>
            </div>

            {/* ── RIGHT: Premium Copy ───────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                <span className="w-8 h-px bg-brand-gold/60" />
                A Complete Family Restaurant
              </div>

              {/* Heading */}
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                A Menu Crafted<br />
                <span className="text-gradient-gold">for Every Taste</span>
              </h3>

              {/* Body */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                At The Royal Restora, every dish tells a story. Our chefs bring together time-honoured recipes and the freshest local ingredients to create a dining experience that lingers long after the last bite.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Whether you're craving the smoky richness of Royal Dum Biryani, the velvety warmth of Mughlai Handi Curry, the vibrant flavours of Hakka Chowmein, or the comforting elegance of Alfredo Pasta — our menu has something extraordinary for everyone at your table.
              </p>

              {/* Feature highlights */}
              <ul className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                {[
                  { emoji: '🍛', label: 'Mughlai & Biryani' },
                  { emoji: '🍜', label: 'Chinese Specialties' },
                  { emoji: '🍝', label: 'Continental Pasta' },
                  { emoji: '🫕', label: 'Handi Curries' },
                  { emoji: '🍚', label: 'Fried Rice Bowls' },
                  { emoji: '👨‍👩‍👧', label: 'Family Friendly' },
                ].map(({ emoji, label }) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="text-base">{emoji}</span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-brand-indigo/30 via-brand-rose/30 to-transparent" />

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#reservation"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-indigo to-brand-rose text-white shadow-glow hover:scale-105 transition-all duration-300"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Reserve Now
                </Link>
                <button
                  onClick={openModal}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-wider bg-slate-800 text-white border border-indigo-500/30 hover:border-brand-indigo hover:bg-slate-700 transition-all duration-300"
                >
                  <Maximize2 className="w-4 h-4" />
                  Full Menu
                </button>
              </div>

              {/* Fine print */}
              <p className="text-slate-500 text-xs">
                Tap the menu image to view it in full screen · Prices may vary
              </p>
            </motion.div>

          </div>
        </motion.div>
      </div>

      {/* ── Premium Zoom & Pan Fullscreen Lightbox ───────────────────────── */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="menu-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] bg-black/96 backdrop-blur-2xl flex flex-col"
            onClick={closeModal}
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 text-white/70 text-xs uppercase tracking-widest">
                <BookOpen className="w-4 h-4 text-brand-gold" />
                The Royal Restora · Official Menu
              </div>

              {/* Zoom controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={zoomOut}
                  disabled={zoom <= 1}
                  className="p-2.5 rounded-full bg-slate-800/80 text-white border border-white/10 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-white/60 text-xs w-12 text-center font-mono">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={zoomIn}
                  disabled={zoom >= 4}
                  className="p-2.5 rounded-full bg-slate-800/80 text-white border border-white/10 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={resetZoom}
                  className="p-2.5 rounded-full bg-slate-800/80 text-white border border-white/10 hover:bg-slate-700 transition-colors"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <div className="w-px h-6 bg-white/10 mx-1" />
                <button
                  onClick={(e) => { e.stopPropagation(); closeModal(); }}
                  className="p-2.5 rounded-full bg-slate-800/80 text-white hover:text-brand-rose border border-white/10 hover:bg-slate-700 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Zoom/Pan canvas */}
            <div
              className="flex-1 overflow-hidden flex items-center justify-center"
              style={{ cursor: zoom > 1 ? 'grab' : 'default' }}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onMouseLeave={onMouseUp}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                style={{
                  transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                  transformOrigin: 'center center',
                  transition: dragRef.current.dragging ? 'none' : 'transform 0.2s ease',
                  willChange: 'transform',
                  userSelect: 'none',
                  touchAction: zoom > 1 ? 'none' : 'auto',
                }}
              >
                {/* ✅ Same exact file as the thumbnail — NO switching */}
                <Image
                  src={MENU_IMAGE}
                  alt={MENU_ALT}
                  width={1400}
                  height={1260}
                  quality={100}
                  priority
                  draggable={false}
                  className="max-w-[90vw] max-h-[80vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
                  style={{ pointerEvents: 'none' }}
                />
              </div>
            </div>

            {/* Bottom hint */}
            <div
              className="text-center py-3 text-slate-500 text-xs uppercase tracking-widest border-t border-white/10 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {zoom > 1
                ? 'Drag to pan · Scroll or use controls to zoom'
                : 'Use controls above to zoom · Click outside or press Esc to close'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
