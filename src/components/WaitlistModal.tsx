import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { ECOSYSTEM_APPS } from '../data/ecosystem';
import { trackEvent } from '../lib/firebase';

interface WaitlistModalProps {
  open: boolean;
  initialApp?: string;
  onClose: () => void;
}

const STORAGE_KEY = 'ltl_waitlist_entry';

export function WaitlistModal({ open, initialApp, onClose }: WaitlistModalProps) {
  const [email, setEmail] = useState('');
  const [selectedApp, setSelectedApp] = useState(initialApp || 'Health Tracker');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setSelectedApp(initialApp || 'Health Tracker');
    }
  }, [open, initialApp]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ email: trimmed, app: selectedApp, savedAt: new Date().toISOString() }),
      );
    } catch {
      // Ignore storage quota / private-mode restrictions on static site
    }
    setSubmitted(true);
    trackEvent('join_waitlist', { app_name: selectedApp });
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/12 bg-[#121217] p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 cursor-pointer rounded-full border border-white/10 bg-white/5 p-2 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-4 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-300">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 id="waitlist-modal-title" className="mt-4 text-2xl font-bold text-white">
                  You&apos;re on the list!
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  We saved your early-access interest for{' '}
                  <span className="font-semibold text-white">{selectedApp}</span>. Meanwhile, you can
                  try Health Tracker on the web right now.
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href="https://health-track-515416.web.app"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-teal-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
                  >
                    Open Health Tracker Web App
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="cursor-pointer rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/5"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/12 px-3 py-1 text-xs font-semibold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Early Access</span>
                </div>
                <h3 id="waitlist-modal-title" className="mt-3 text-2xl font-bold text-white">
                  Join Loving That Life
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Pick the app you&apos;re most excited about for launch updates and Android/iOS beta invites.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-zinc-400">
                      App of interest
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ECOSYSTEM_APPS.map((app) => {
                        const active = selectedApp === app.name;
                        return (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => setSelectedApp(app.name)}
                            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                              active
                                ? 'bg-white text-zinc-950'
                                : 'border border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/25'
                            }`}
                          >
                            {app.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="waitlist-email" className="block text-xs font-medium text-zinc-300">
                      Email address
                    </label>
                    <input
                      id="waitlist-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@lovingthatlife.com"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-teal-400 focus:outline-none"
                    />
                    {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-orange-500/20 transition-transform hover:scale-[1.01] active:scale-[0.99]"
                  >
                    Reserve Early Access
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
