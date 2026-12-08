import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Globe, Play, Smartphone } from 'lucide-react';
import { BRAND } from '../data/ecosystem';

interface PlatformsAndBannerSectionProps {
  onOpenWaitlist: (appName?: string) => void;
}

export function PlatformsAndBannerSection({ onOpenWaitlist }: PlatformsAndBannerSectionProps) {
  return (
    <>
      {/* Platforms / Available on Web, Android & iOS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Available on Web, Android &amp; iOS
            </h2>
            <p className="mt-4 text-base text-zinc-400 sm:text-lg">
              Use Health Tracker right now on the web, or join early access for Google Play and
              App Store releases.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {/* Signature Health Tracker Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#121217] shadow-xl md:col-span-1"
            >
              <div className="bg-gradient-to-r from-[#34dfc4] to-[#1ab8a0] px-6 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-white">Health Tracker</span>
                  <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Flagship
                  </span>
                </div>
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs font-medium text-zinc-400">
                  Free tier · Premium ₹99/mo or ₹699/yr
                </p>

                <a
                  href={BRAND.healthTrackerWebUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-teal-400/50 hover:bg-teal-400/10"
                >
                  <span className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-teal-300" />
                    <span>Open Web App</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenWaitlist('Health Tracker')}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-2.5">
                    <Play className="h-4 w-4 text-emerald-400" />
                    <span>Google Play (Closed Beta)</span>
                  </span>
                  <span className="text-[11px] text-zinc-400">Join</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenWaitlist('Health Tracker')}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-2.5">
                    <Smartphone className="h-4 w-4 text-zinc-300" />
                    <span>App Store (Coming Soon)</span>
                  </span>
                  <span className="text-[11px] text-zinc-400">Notify</span>
                </button>
              </div>
            </motion.div>

            {/* Sync & Privacy Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121217] p-7 md:col-span-2"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                  Built for real daily use
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Offline-first on mobile. Instant sync on the web.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Log meals, water, weight, workouts, and cycle days anywhere — even without signal.
                  Your diary syncs automatically when you reconnect, with zero ads and strict
                  privacy controls.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-lg font-bold text-white">650+ &amp; 350+</p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Ingredients &amp; curated Indian home dishes
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-lg font-bold text-white">3 free / day</p>
                  <p className="mt-1 text-xs text-zinc-400">
                    AI meal photo analyses on the free plan
                  </p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-lg font-bold text-white">Private</p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Encrypted notes &amp; metric-level Circle consent
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Signature Orange Gradient Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-[#fb923c] via-[#f97316] to-[#f59e0b] p-7 text-white shadow-[0_24px_70px_-20px_rgba(249,115,22,0.45)] sm:px-10 sm:py-9"
          >
            {/* Subtle shimmer sweep */}
            <div
              aria-hidden="true"
              className="shimmer-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Get all apps in one place
                </h3>
                <p className="mt-1 text-sm text-white/90">
                  Search &ldquo;Loving That Life&rdquo; on any platform or explore our web apps now.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenWaitlist()}
                  className="cursor-pointer rounded-2xl border border-white/35 bg-white/15 px-5 py-2.5 text-left backdrop-blur-sm transition-all hover:bg-white/25"
                >
                  <span className="block text-[10px] uppercase tracking-wider text-white/85">
                    Coming soon on
                  </span>
                  <span className="text-sm font-bold text-white">App Store</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWaitlist('Health Tracker')}
                  className="cursor-pointer rounded-2xl border border-white/35 bg-white/15 px-5 py-2.5 text-left backdrop-blur-sm transition-all hover:bg-white/25"
                >
                  <span className="block text-[10px] uppercase tracking-wider text-white/85">
                    Early access on
                  </span>
                  <span className="text-sm font-bold text-white">Google Play</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your best life
              <br />
              starts today.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Build healthier daily habits with the Loving That Life ecosystem — starting with
              Health Tracker.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-start gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenWaitlist()}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 transition-all hover:scale-[1.03] hover:bg-zinc-100 active:scale-[0.98]"
            >
              <span>Get Early Access</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.healthTrackerWebUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2.5 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                <span className="block text-[10px] text-zinc-400">Available now</span>
                <span className="text-sm font-semibold text-white">Health Tracker Web</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenWaitlist('Health Tracker')}
                className="cursor-pointer rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-left transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                <span className="block text-[10px] text-zinc-400">Beta testing</span>
                <span className="text-sm font-semibold text-white">Google Play</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
