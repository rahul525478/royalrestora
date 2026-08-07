'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Copy, Check, ExternalLink, Phone, X } from 'lucide-react';
import { RESTAURANT_INFO } from '@/data/menu';

interface FallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  rawMessage: string;
  encodedMessage: string;
}

export default function FallbackModal({
  isOpen,
  onClose,
  rawMessage,
  encodedMessage,
}: FallbackModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const whatsappUrl = `https://wa.me/919732212758?text=${encodedMessage}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-brand-dark/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-panel-heavy max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-indigo-500/30 shadow-2xl relative space-y-6"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 text-amber-400">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <h3 className="font-serif text-xl font-bold text-white">
              We couldn't open WhatsApp automatically
            </h3>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">
            Your reservation details have been formatted and saved. You can try opening WhatsApp again, copy your reservation details, or call us directly.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-glow transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Open WhatsApp Again
            </a>

            <button
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-slate-800 hover:bg-slate-700 text-white border border-white/10 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Reservation Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-brand-azure" />
                  <span>Copy Reservation Details</span>
                </>
              )}
            </button>

            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-indigo-500/10 hover:bg-indigo-500/20 text-brand-goldLight border border-indigo-500/30 transition-all"
            >
              <Phone className="w-4 h-4 text-brand-gold" />
              Call Restaurant ({RESTAURANT_INFO.phoneDisplay})
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
