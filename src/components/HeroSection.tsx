import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/ecosystem';
import { HeroPhones } from './HeroPhones';

interface HeroSectionProps {
  onOpenWaitlist: () => void;
}

export function HeroSection({ onOpenWaitlist }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Ambient animated gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-teal-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-100px] h-[360px] w-[360px] rounded-full bg-orange-500/8 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-zinc-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>{BRAND.heroBadge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]"
          >
            {BRAND.heroTitleLine1}
            <br />
            <span className="bg-gradient-to-r from-white via-white to-zinc-300 bg-clip-text text-transparent">
              {BRAND.heroTitleLine2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
            className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {BRAND.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: 'easeOut' }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/apps"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 transition-all hover:scale-[1.03] hover:bg-zinc-100 active:scale-[0.98]"
            >
              <span>Explore the App</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={onOpenWaitlist}
              className="cursor-pointer rounded-full border border-white/18 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/35 hover:bg-white/10 active:scale-[0.98]"
            >
              Get Started
            </button>
          </motion.div>
        </div>

        <div className="lg:col-span-6">
          <HeroPhones />
        </div>
      </div>
    </section>
  );
}
