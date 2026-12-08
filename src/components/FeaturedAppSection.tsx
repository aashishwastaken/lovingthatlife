import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ExternalLink, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, HEALTH_TRACKER_FEATURES } from '../data/ecosystem';

const PREVIEW_BARS = [24, 34, 46, 62, 54, 78, 66];

export function FeaturedAppSection() {
  const [activeId, setActiveId] = useState(HEALTH_TRACKER_FEATURES[0]!.id);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const activeFeature =
    HEALTH_TRACKER_FEATURES.find((item) => item.id === activeId) ?? HEALTH_TRACKER_FEATURES[0]!;

  return (
    <section id="featured-app" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            One app. Every goal.
          </h2>
          <p className="mt-4 text-base text-zinc-400 sm:text-lg">
            Health Tracker gives you a complete picture of your wellness — all in one place.
          </p>
        </motion.div>

        {/* Signature Teal Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setSpotlight({ x, y, active: true });
          }}
          onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
          className="relative mt-12 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#34dfc4] via-[#27cbb1] to-[#16a893] p-7 text-white shadow-[0_30px_90px_-25px_rgba(45,212,191,0.35)] sm:p-11"
        >
          {/* Mouse-tracking spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.22), transparent 60%)`,
            }}
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-sm">
                <Heart className="h-5 w-5 text-white" />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                Featured App
              </p>
              <h3 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Health Tracker
              </h3>
              <p className="mt-1 text-base font-medium text-white/90 sm:text-lg">
                Your daily wellness dashboard
              </p>

              {/* Interactive Feature Tabs */}
              <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Health Tracker features">
                {HEALTH_TRACKER_FEATURES.map((feature) => {
                  const isActive = feature.id === activeFeature.id;
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(feature.id)}
                      className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        isActive ? 'text-zinc-950' : 'bg-white/15 text-white hover:bg-white/25'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="featured-tab-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                        />
                      )}
                      {feature.label}
                    </button>
                  );
                })}
              </div>

              {/* Animated Active Feature Copy */}
              <div className="mt-5 min-h-[145px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="max-w-xl text-sm leading-relaxed text-white/95 sm:text-base">
                      {activeFeature.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {activeFeature.highlights.map((point) => (
                        <li key={point} className="flex items-center gap-2 text-xs font-medium text-white/90 sm:text-sm">
                          <Check className="h-4 w-4 shrink-0 text-white" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/apps"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/20 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-zinc-950"
                >
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={BRAND.healthTrackerWebUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950/90 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-zinc-950"
                >
                  <span>Launch Web App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Interactive Card Illustration */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <motion.div
                whileHover={{ y: -6, rotate: -1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="w-full max-w-[260px] rounded-[26px] border border-white/30 bg-white/15 p-5 backdrop-blur-md shadow-xl"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-white/85">
                  <span>{activeFeature.metricLabel}</span>
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="mt-3"
                  >
                    <p className="text-xl font-extrabold tracking-tight text-white">
                      {activeFeature.metricValue}
                    </p>
                    <p className="mt-1 text-xs text-white/85">{activeFeature.title}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex h-32 items-end justify-between gap-2 px-1">
                  {PREVIEW_BARS.map((bar, idx) => (
                    <motion.span
                      key={`${activeFeature.id}-${idx}`}
                      initial={{ height: 12 }}
                      animate={{ height: `${Math.min(95, bar + (idx % 2 === 0 ? 12 : 4))}%` }}
                      transition={{ duration: 0.55, delay: idx * 0.05, ease: 'easeOut' }}
                      className="w-3 rounded-t-full bg-white/45"
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
