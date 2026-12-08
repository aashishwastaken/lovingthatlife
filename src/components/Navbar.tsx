import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenWaitlist: (preselectedApp?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Apps', to: '/apps' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
] as const;

export function Navbar({ onOpenWaitlist }: NavbarProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#08080b]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-1.5 text-lg font-extrabold tracking-tight"
        >
          <span className="text-white transition-opacity group-hover:opacity-90">Loving That</span>
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-orange-500 bg-clip-text text-transparent">
            Life
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/apps"
            className="relative overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-orange-500/20 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="relative z-10">Get the Apps</span>
          </Link>
          <button
            type="button"
            onClick={() => onOpenWaitlist()}
            className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-sm font-medium text-zinc-200 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white active:scale-[0.98]"
          >
            Join Waitlist
          </button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/5 text-zinc-200 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/8 bg-[#0b0b0f]/95 md:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                    location.pathname === item.to
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <Link
                  to="/apps"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2.5 text-center text-sm font-semibold text-zinc-950"
                >
                  Get the Apps
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenWaitlist();
                  }}
                  className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white"
                >
                  Join Waitlist
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
