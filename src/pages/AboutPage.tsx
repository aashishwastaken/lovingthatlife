import { motion } from 'framer-motion';
import { Lock, Layers, Smartphone } from 'lucide-react';
import { BRAND } from '../data/ecosystem';

const PILLARS = [
  {
    icon: Smartphone,
    title: 'Calm, everyday utility',
    body: 'We build software people open five times a day without feeling drained — fast startup, clear typography, and zero dark patterns.',
  },
  {
    icon: Lock,
    title: 'Privacy as architecture',
    body: 'Sensitive logs stay encrypted and private by default. Sharing features like Health Tracker Circles use explicit per-metric consent.',
  },
  {
    icon: Layers,
    title: 'One cohesive umbrella',
    body: 'Loving That Life connects health, nutrition, personal finance, and daily balance under shared engineering standards and transparent pricing.',
  },
];

export function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">About</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Software that helps you love everyday life.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
          <strong className="text-white">{BRAND.name}</strong> ({BRAND.domain}) is an independent
          umbrella company building practical, ad-free lifestyle apps. Our flagship product,{' '}
          <strong className="text-white">Health Tracker</strong>, helps people track Indian home
          cooking, hydration, workouts, and private wellness patterns offline and across devices.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="rounded-3xl border border-white/10 bg-[#121217] p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-white">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{pillar.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
