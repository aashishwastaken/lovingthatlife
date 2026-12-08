import { motion } from 'framer-motion';
import { ArrowUpRight, Bell, Compass, Flame, HeartPulse, Wallet } from 'lucide-react';
import { ECOSYSTEM_APPS, EcosystemApp } from '../data/ecosystem';

interface EcosystemSectionProps {
  onOpenWaitlist: (appName: string) => void;
}

const APP_ICONS: Record<string, typeof HeartPulse> = {
  'health-tracker': HeartPulse,
  'calorie-counter': Flame,
  'expense-tracker': Wallet,
  'balance-tracker': Compass,
};

const ACCENT_STYLES: Record<EcosystemApp['accent'], string> = {
  teal: 'from-teal-400/20 to-emerald-500/5 border-teal-400/30 text-teal-300',
  emerald: 'from-emerald-400/15 to-teal-500/5 border-emerald-400/20 text-emerald-300',
  amber: 'from-amber-400/15 to-orange-500/5 border-amber-400/20 text-amber-300',
  violet: 'from-violet-400/15 to-fuchsia-500/5 border-violet-400/20 text-violet-300',
};

export function EcosystemSection({ onOpenWaitlist }: EcosystemSectionProps) {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              The Umbrella Ecosystem
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Built for everyday life
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Loving That Life brings together calm, privacy-respecting apps across health, nutrition,
            personal finance, and daily balance.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_APPS.map((app, index) => {
            const Icon = APP_ICONS[app.id] ?? HeartPulse;
            const accentClass = ACCENT_STYLES[app.accent];

            return (
              <motion.article
                key={app.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121217] p-6 transition-colors hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${accentClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        app.status === 'live'
                          ? 'bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/30'
                          : 'bg-white/6 text-zinc-400 ring-1 ring-white/10'
                      }`}
                    >
                      {app.status === 'live' ? 'Live Now' : 'Coming Soon'}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">{app.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{app.tagline}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4 text-xs text-zinc-400">
                    {app.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  {app.webUrl ? (
                    <a
                      href={app.webUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-transform group-hover:scale-[1.02]"
                    >
                      <span>Open Health Tracker</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenWaitlist(app.name)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/10"
                    >
                      <Bell className="h-3.5 w-3.5 text-amber-400" />
                      <span>Notify Me</span>
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
