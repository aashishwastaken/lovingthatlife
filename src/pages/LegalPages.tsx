import { motion } from 'framer-motion';
import { BRAND } from '../data/ecosystem';

export function PrivacyPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl space-y-6 px-5 text-sm leading-relaxed text-zinc-300 sm:px-8 sm:text-base">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">Legal</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-white">Privacy Policy</h1>
        <p className="text-zinc-400">
          This site (<strong className="text-white">{BRAND.domain}</strong>) is a static showcase
          website for {BRAND.name}. It does not run advertising trackers; it uses Firebase
          Analytics solely for aggregate traffic and page-view insights. Waitlist preferences
          entered on this site are stored locally in your browser.
        </p>
        <p className="text-zinc-400">
          Individual products under {BRAND.name}, such as Health Tracker, provide their own
          in-product privacy policy and account deletion controls detailing how synced account and
          wellness data are protected.
        </p>
      </div>
    </motion.div>
  );
}

export function TermsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl space-y-6 px-5 text-sm leading-relaxed text-zinc-300 sm:px-8 sm:text-base">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Legal</p>
        <h1 className="text-4xl font-extrabold tracking-tight text-white">Terms of Service</h1>
        <p className="text-zinc-400">
          {BRAND.name} builds consumer wellness and productivity tools. Our apps — including Health
          Tracker — are designed for personal lifestyle tracking and are not medical devices or
          substitutes for professional medical or financial advice.
        </p>
        <p className="text-zinc-400">
          For questions regarding {BRAND.name} or any product in the ecosystem, reach us at{' '}
          <a href={`mailto:${BRAND.email}`} className="text-teal-300 underline underline-offset-4">
            {BRAND.email}
          </a>
          .
        </p>
      </div>
    </motion.div>
  );
}
