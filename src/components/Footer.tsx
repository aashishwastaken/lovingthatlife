import { Link } from 'react-router-dom';
import { Instagram, Youtube } from 'lucide-react';
import { BRAND } from '../data/ecosystem';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#07070a] pt-16 pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xl font-extrabold tracking-tight">
              <span className="text-white">Loving That</span>
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Life
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">{BRAND.tagline}</p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-xs font-bold text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
              >
                𝕏
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Our Apps
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li>
                <Link to="/apps" className="transition-colors hover:text-white">
                  Health Tracker
                </Link>
              </li>
              <li>
                <Link to="/apps#calorie-counter" className="transition-colors hover:text-white">
                  Calorie Counter
                </Link>
              </li>
              <li>
                <Link to="/apps#expense-tracker" className="transition-colors hover:text-white">
                  Expense Tracker
                </Link>
              </li>
              <li>
                <Link to="/apps#balance-tracker" className="transition-colors hover:text-white">
                  Balance Tracker
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/8 pt-8 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved. ·{' '}
          <a href={`https://${BRAND.domain}`} className="hover:text-zinc-300">
            {BRAND.domain}
          </a>
        </div>
      </div>
    </footer>
  );
}
