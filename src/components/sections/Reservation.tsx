'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Send, Loader2, AlertCircle } from 'lucide-react';
import FallbackModal from '@/components/ui/FallbackModal';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '4 Guests',
    occasion: 'Family Dinner',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const [messagesData, setMessagesData] = useState({ raw: '', encoded: '' });

  const occasions = [
    'Family Dinner',
    'Birthday',
    'Anniversary',
    'Business Meeting',
    'Friends Gathering',
    'Other',
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits).';
    }

    if (!formData.date) {
      newErrors.date = 'Reservation date is required.';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Reservation date cannot be in the past.';
      }
    }

    if (!formData.time) {
      newErrors.time = 'Reservation time is required.';
    }

    if (!formData.guests) {
      newErrors.guests = 'Please select number of guests.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Safe single-codepoint emoji strings that survive all bundlers & encodeURIComponent
    const ePlate  = '\uD83C\uDF7D'; // 🍽
    const eUser   = '\uD83D\uDC64'; // 👤
    const ePhone  = '\uD83D\uDCF1'; // 📱
    const eEmail  = '\uD83D\uDCE7'; // 📧
    const eGroup  = '\uD83D\uDC65'; // 👥
    const eCalendar = '\uD83D\uDCC5'; // 📅
    const eClock  = '\uD83D\uDD52'; // 🕒
    const eParty  = '\uD83C\uDF89'; // 🎉
    const eNotes  = '\uD83D\uDCDD'; // 📝
    const separator = '-------------------';

    const rawMessage = `${ePlate} *NEW TABLE RESERVATION*

${separator}

${eUser} Name:
${formData.name.trim()}

${ePhone} Phone:
${formData.phone.trim()}

${eEmail} Email:
${formData.email.trim() || 'N/A'}

${eGroup} Guests:
${formData.guests}

${eCalendar} Date:
${formData.date}

${eClock} Time:
${formData.time}

${eParty} Occasion:
${formData.occasion}

${eNotes} Special Request:
${formData.notes.trim() || 'None'}

${separator}

Please confirm my reservation.

Thank you.`;

    const encodedMessage = encodeURIComponent(rawMessage);
    const whatsappUrl = `https://wa.me/919732212758?text=${encodedMessage}`;

    setMessagesData({ raw: rawMessage, encoded: encodedMessage });

    setTimeout(() => {
      try {
        const win = window.open(whatsappUrl, '_blank');
        if (!win || win.closed || typeof win.closed === 'undefined') {
          setFallbackOpen(true);
        }
      } catch (err) {
        setFallbackOpen(true);
      } finally {
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <section id="reservation" className="py-28 bg-section-b relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb-violet w-[460px] h-[460px] -top-28 -right-20 animate-glow-pulse" />
      <div className="orb-rose   w-[380px] h-[380px] bottom-0 left-0 animate-glow-pulse" style={{ animationDelay: '2s' }} />

      {/* Section fades */}
      <div className="section-fade-top" />
      <div className="section-fade-bottom" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card-elevated rounded-3xl p-8 sm:p-12 border border-indigo-500/30 shadow-2xl relative overflow-hidden"
        >
          {/* Shimmer top border */}
          <div className="absolute top-0 left-0 right-0 h-[1px] shimmer-border" />
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-azure mb-3">
              <CalendarCheck className="w-4 h-4" />
              Smart WhatsApp Table Booking
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
              Reserve Your <span className="text-gradient-aura">Table</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Book your table effortlessly in less than a minute. Direct WhatsApp confirmation with +91 97322 12758.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="resName" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Full Name *
              </label>
              <input
                id="resName"
                type="text"
                placeholder="e.g. Anirban Mukherjee"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border text-white placeholder-slate-500 focus:outline-none transition-colors ${
                  errors.name ? 'border-rose-500 bg-rose-500/10' : 'border-white/10 focus:border-brand-indigo'
                }`}
              />
              {errors.name && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="resPhone" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Phone Number *
              </label>
              <input
                id="resPhone"
                type="tel"
                placeholder="e.g. 09732212758"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: '' });
                }}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border text-white placeholder-slate-500 focus:outline-none transition-colors ${
                  errors.phone ? 'border-rose-500 bg-rose-500/10' : 'border-white/10 focus:border-brand-indigo'
                }`}
              />
              {errors.phone && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.phone}</span>
                </div>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="resEmail" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Email Address (Optional)
              </label>
              <input
                id="resEmail"
                type="email"
                placeholder="e.g. anirban@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-indigo transition-colors"
              />
            </div>

            {/* Number of Guests */}
            <div>
              <label htmlFor="resGuests" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Number of Guests *
              </label>
              <select
                id="resGuests"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border border-white/10 text-white focus:outline-none focus:border-brand-indigo transition-colors"
              >
                <option value="2 Guests">2 Guests (Couple)</option>
                <option value="4 Guests">4 Guests (Family)</option>
                <option value="6 Guests">6 Guests (Small Group)</option>
                <option value="8+ Guests">8+ Guests (Party)</option>
              </select>
            </div>

            {/* Reservation Date */}
            <div>
              <label htmlFor="resDate" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Reservation Date *
              </label>
              <input
                id="resDate"
                type="date"
                value={formData.date}
                onChange={(e) => {
                  setFormData({ ...formData, date: e.target.value });
                  if (errors.date) setErrors({ ...errors, date: '' });
                }}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border text-white focus:outline-none transition-colors ${
                  errors.date ? 'border-rose-500 bg-rose-500/10' : 'border-white/10 focus:border-brand-indigo'
                }`}
              />
              {errors.date && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.date}</span>
                </div>
              )}
            </div>

            {/* Reservation Time */}
            <div>
              <label htmlFor="resTime" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Reservation Time *
              </label>
              <input
                id="resTime"
                type="time"
                value={formData.time}
                onChange={(e) => {
                  setFormData({ ...formData, time: e.target.value });
                  if (errors.time) setErrors({ ...errors, time: '' });
                }}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border text-white focus:outline-none transition-colors ${
                  errors.time ? 'border-rose-500 bg-rose-500/10' : 'border-white/10 focus:border-brand-indigo'
                }`}
              />
              {errors.time && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.time}</span>
                </div>
              )}
            </div>

            {/* Occasion */}
            <div className="sm:col-span-2">
              <label htmlFor="resOccasion" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Occasion
              </label>
              <select
                id="resOccasion"
                value={formData.occasion}
                onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border border-white/10 text-white focus:outline-none focus:border-brand-indigo transition-colors"
              >
                {occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            {/* Special Request */}
            <div className="sm:col-span-2">
              <label htmlFor="resNotes" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Special Request
              </label>
              <textarea
                id="resNotes"
                rows={3}
                placeholder="High chair request, birthday decor, specific seating preference, dietary requirements, etc."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-indigo transition-colors"
              />
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white shadow-glow hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5 disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>Opening WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-emerald-300" />
                    <span>Reserve Now</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Fallback Modal */}
      <FallbackModal
        isOpen={fallbackOpen}
        onClose={() => setFallbackOpen(false)}
        rawMessage={messagesData.raw}
        encodedMessage={messagesData.encoded}
      />
    </section>
  );
}
