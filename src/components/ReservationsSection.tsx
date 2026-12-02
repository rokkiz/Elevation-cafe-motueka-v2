import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Car, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../utils/motion';

const BOOKING_TIME_SLOTS = [
  '8:00 AM',
  '8:30 AM',
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '5:00 PM (Dinner · WedSat)',
  '5:30 PM (Dinner · WedSat)',
  '6:00 PM (Dinner · WedSat)',
  '6:30 PM (Dinner · WedSat)',
  '7:00 PM (Dinner · WedSat)',
  '7:30 PM (Dinner · WedSat)',
  '8:00 PM (Dinner · WedSat)',
  '8:30 PM (Dinner · WedSat)',
];

export const ReservationsSection: React.FC = React.memo(() => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [time, setTime] = useState('12:00 PM');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to request a table.');
      return;
    }
    if (!date) {
      setError('Please select a preferred date.');
      return;
    }
    setError(null);
    setConfirmed(true);
  };

  return (
    <section
      id="reservations"
      className="relative py-20 lg:py-28 bg-canvas border-t border-ink/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Opening Hours, Contact Details & Burgundy Parking Callout */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-brass mb-3">
                Reserve a Table &amp; Visit Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ink">
                Reserve a table
              </h2>
              <p className="mt-3 text-sm text-muted leading-relaxed max-w-lg">
                Serving {RESTAURANT_INFO.hours.serving} in the heart of Motueka.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-brass shrink-0 mt-1" />
                <div className="text-sm">
                  <p className="text-ink font-medium">
                    7 days a week: {RESTAURANT_INFO.hours.daily}
                  </p>
                  <p className="text-brass font-medium mt-0.5">
                    Dinner Wed  Sat: {RESTAURANT_INFO.hours.dinner}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-brass shrink-0 mt-1" />
                <p className="text-sm text-ink">
                  {RESTAURANT_INFO.address}
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-brass shrink-0 mt-1" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <a
                    href={RESTAURANT_INFO.phones[0].href}
                    className="text-ink hover:text-brass transition-colors"
                  >
                    {RESTAURANT_INFO.phones[0].display}
                  </a>
                  <span className="text-ink/25">|</span>
                  <a
                    href={RESTAURANT_INFO.phones[1].href}
                    className="text-ink hover:text-brass transition-colors"
                  >
                    {RESTAURANT_INFO.phones[1].display}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-brass shrink-0 mt-1" />
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="text-sm text-ink hover:text-brass transition-colors"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </div>
            </div>

            {/* Distinct Burgundy-Bordered Parking Callout Badge */}
            <div className="p-4 rounded-2xl bg-[#9E1F1E]/10 border border-[#9E1F1E]/60 flex items-start gap-3 max-w-lg">
              <Car className="w-5 h-5 text-brass shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-ink leading-relaxed">
                {RESTAURANT_INFO.parking}
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Inline Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 shadow-sm"
          >
            <AnimatePresence mode="wait">
              {confirmed ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="py-10 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#9E1F1E]/20 border border-[#9E1F1E]/55 flex items-center justify-center text-brass mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink">
                    Table request received
                  </h3>
                  <p className="mt-2.5 text-sm text-muted max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="text-ink">{name}</span>.
                    We have noted your request for{' '}
                    <span className="text-ink">{guests}</span> on{' '}
                    <span className="text-ink">{date}</span> at{' '}
                    <span className="text-ink">{time}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(false);
                      setName('');
                      setDate('');
                    }}
                    className="mt-6 px-5 py-2.5 rounded-full glass-card hover:border-ink/25 text-xs font-semibold uppercase tracking-widest text-ink"
                  >
                    New request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs uppercase tracking-wider text-muted mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-panel border border-ink/15 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-brass/60"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs uppercase tracking-wider text-muted mb-1.5"
                      >
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-panel border border-ink/15 text-sm text-ink focus:outline-none focus:border-brass/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-xs uppercase tracking-wider text-muted mb-1.5"
                      >
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-panel border border-ink/15 text-sm text-ink focus:outline-none focus:border-brass/60"
                      >
                        {[
                          '1 Guest',
                          '2 Guests',
                          '3 Guests',
                          '4 Guests',
                          '5 Guests',
                          '6 Guests',
                          '7+ Group',
                        ].map((g) => (
                          <option key={g} value={g} className="bg-panel text-ink">
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs uppercase tracking-wider text-muted mb-1.5"
                    >
                      Time
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-panel border border-ink/15 text-sm text-ink focus:outline-none focus:border-brass/60"
                    >
                      {BOOKING_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-panel text-ink">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <p className="text-xs text-[#B3261E] bg-[#9E1F1E]/15 border border-[#9E1F1E]/40 rounded-xl px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#9E1F1E] hover:bg-[#B82927] text-sm font-semibold text-[#F7F5F0] shadow-[0_0_28px_rgba(158,31,30,0.4)] hover:shadow-[0_0_36px_rgba(184,41,39,0.55)] transition-[background-color,box-shadow] duration-200"
                  >
                    Request a table
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

