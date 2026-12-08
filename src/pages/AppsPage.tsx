import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Shield, Sparkles, WifiOff } from 'lucide-react';
import { BRAND, ECOSYSTEM_APPS, HEALTH_TRACKER_FEATURES } from '../data/ecosystem';

interface AppsPageProps {
  onOpenWaitlist: (appName?: string) => void;
}

export function AppsPage({ onOpenWaitlist }: AppsPageProps) {
  const healthTracker = ECOSYSTEM_APPS[0]!;
  const upcomingApps = ECOSYSTEM_APPS.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
            Loving That Life Apps
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            One umbrella for calmer daily tools
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Every Loving That Life app is built offline-first, ad-free, and respectful of your
            privacy — starting with our flagship Health Tracker.
          </p>
        </div>

        {/* Flagship Deep Dive */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 overflow-hidden rounded-[28px] border border-teal-400/25 bg-gradient-to-br from-[#122524] via-[#0f1719] to-[#111115] p-8 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-400/15 px-3 py-1 text-xs font-semibold text-teal-300">
                <Sparkles className="h-3.5 w-3.5" />
                Live Flagship App
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                {healthTracker.name}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {healthTracker.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.healthTrackerWebUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.03]"
              >
                <span>Open Web App</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenWaitlist('Health Tracker')}
                className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Android Beta Access
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {HEALTH_TRACKER_FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl border border-white/10 bg-black/30 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                    {feat.label}
                  </span>
                  <span className="text-xs font-medium text-zinc-400">{feat.metricValue}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feat.description}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                  {feat.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <WifiOff className="h-4 w-4 text-teal-300" />
              <span>Offline-first SQLite sync on Android</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <Shield className="h-4 w-4 text-teal-300" />
              <span>Wellness tool — zero ads, no data selling</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <Sparkles className="h-4 w-4 text-teal-300" />
              <span>Free tier + Premium ₹99/mo or ₹699/yr</span>
            </div>
          </div>
        </motion.section>

        {/* Upcoming Apps */}
        <h2 className="mt-20 text-2xl font-bold text-white sm:text-3xl">
          Coming next in the ecosystem
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {upcomingApps.map((app, idx) => (
            <motion.article
              key={app.id}
              id={app.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121217] p-6"
            >
              <div>
                <span className="rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">
                  In Development
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">{app.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{app.description}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                  {app.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenWaitlist(app.name)}
                className="mt-6 cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Join {app.name} Waitlist
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
