import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { KINETIC_EASE, WanderLoader } from './UiPrimitives';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: 'Luxury Residential Interior',
  customSubject: '',
  message: '',
};

export default function ContactSection({ preselectedSubject, onClearPreselect }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    if (preselectedSubject) {
      setSubmitted(null);
      setError('');
      setForm((prev) => ({ ...prev, subject: preselectedSubject }));
      onClearPreselect?.();
    }
  }, [preselectedSubject, onClearPreselect]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const customSubject = form.customSubject.trim();
    const isOther = form.subject === 'Other';

    if (!name || !email || !message) {
      setError('Please fill in your name, email address, and project message.');
      return;
    }

    if (isOther && !customSubject) {
      setError('Please enter your custom project type.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const displaySubject = isOther ? customSubject : form.subject;

    // Brief SpinKit Wander transition before optimistic UI confirmation
    setSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted({
        name,
        email,
        subject: form.subject,
        customSubject,
        displaySubject,
        message,
      });
    }, 450);
  };

  const handleEdit = () => {
    if (submitted) {
      setForm({
        name: submitted.name,
        email: submitted.email,
        subject: submitted.subject,
        customSubject: submitted.customSubject || '',
        message: submitted.message,
      });
    }
    setSubmitted(null);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setError('');
    setSubmitted(null);
  };

  return (
    <section id="contact" className="bg-[#0a0a0a] py-20 text-white md:py-24">
      <div className="mx-auto max-w-[1140px] px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: KINETIC_EASE }}
        >
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
            Get in Touch
          </p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Let&apos;s Create Something Exceptional
          </h2>
          <p className="max-w-2xl text-neutral-400">
            Have a residential or commercial project in mind anywhere in the world? Reach out below to discuss your design vision.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-xl font-bold text-white">Contact Details</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-[#141414] text-[#ff4d00]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-white">Location</strong>
                  <p className="text-sm text-neutral-400">{CONTACT_INFO.location}</p>
                  <p className="mt-0.5 text-xs font-medium text-neutral-300">
                    {CONTACT_INFO.locationSub}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-[#141414] text-[#ff4d00]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-white">Email</strong>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-sm text-neutral-300 underline decoration-[#ff4d00]/50 underline-offset-4 transition hover:text-[#ff4d00]"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-[#141414] text-[#ff4d00]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-white">Phone</strong>
                  <p className="text-sm text-neutral-400">{CONTACT_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-6 md:p-9">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      autoComplete="name"
                      maxLength={100}
                      required
                      className="w-full rounded-lg border border-neutral-800 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition focus:border-[#ff4d00] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      autoComplete="email"
                      maxLength={150}
                      required
                      className="w-full rounded-lg border border-neutral-800 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition focus:border-[#ff4d00] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Project Type
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-neutral-800 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white transition focus:border-[#ff4d00] focus:outline-none"
                    >
                      <option value="Luxury Residential Interior">Luxury Residential Interior</option>
                      <option value="Commercial / Workspace Interior">Commercial / Workspace Interior</option>
                      <option value="3D Rendering & Architectural Visualization">3D Rendering &amp; Architectural Visualization</option>
                      <option value="Design Consultation">Design Consultation</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <AnimatePresence initial={false}>
                    {form.subject === 'Other' && (
                      <motion.div
                        key="custom-subject-wrap"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: KINETIC_EASE }}
                        className="overflow-hidden"
                      >
                        <label
                          htmlFor="customSubject"
                          className="mb-1.5 block text-xs font-semibold text-slate-300"
                        >
                          Specify Project Type *
                        </label>
                        <input
                          id="customSubject"
                          name="customSubject"
                          type="text"
                          value={form.customSubject}
                          onChange={handleChange}
                          placeholder="e.g., Boutique Hotel, Café, Salon..."
                          maxLength={100}
                          required
                          className="w-full rounded-lg border border-neutral-800 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition focus:border-[#ff4d00] focus:outline-none"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your project..."
                      maxLength={1500}
                      required
                      className="w-full rounded-lg border border-neutral-800 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition focus:border-[#ff4d00] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#ff4d00] py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e04300] disabled:opacity-90 disabled:hover:translate-y-0 cursor-pointer disabled:cursor-wait"
                  >
                    {submitting ? (
                      <>
                        <WanderLoader size="sm" light label="Sending inquiry" />
                        <span>Queuing Inquiry...</span>
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="status"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: KINETIC_EASE }}
                >
                  <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Inquiry Queued
                  </div>
                  <h3 className="text-xl font-bold text-white">Thank you, {submitted.name}!</h3>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Your inquiry for <strong className="text-white">{submitted.displaySubject}</strong> has been captured with instant preview below.
                  </p>
                  <blockquote className="my-4 whitespace-pre-wrap break-words rounded-r-lg border-l-[3px] border-[#ff4d00] bg-[#0a0a0a] px-4 py-3 text-sm text-neutral-200">
                    {submitted.message}
                  </blockquote>
                  <p className="mb-5 text-xs text-neutral-400">
                    Note: This portfolio currently previews submissions client-side. For direct delivery, email{' '}
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-[#ff4d00] underline underline-offset-2 hover:text-orange-300"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    .
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleEdit}
                      className="rounded-lg border border-neutral-700 px-4 py-2.5 text-sm font-semibold text-neutral-100 transition hover:bg-neutral-800 cursor-pointer"
                    >
                      Edit Message
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-lg bg-[#ff4d00] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#e04300] cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
