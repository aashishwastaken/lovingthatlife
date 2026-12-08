import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const BAR_HEIGHTS_PRIMARY = [38, 66, 44, 82, 58, 72, 48];
const BAR_HEIGHTS_SECONDARY = [48, 56, 74, 62, 86, 68, 54];

const LIVE_SNAPSHOTS = [
  { label: 'Calories', value: '1,420 kcal', sub: 'Dal, roti & sabzi' },
  { label: 'Hydration', value: '1,850 ml', sub: 'of 3,050 ml target' },
  { label: 'Health Score', value: '86 / 100', sub: '7-day steady rhythm' },
];

export function HeroPhones() {
  const [snapshotIdx, setSnapshotIdx] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [6, -6]), {
    stiffness: 160,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-180, 180], [-8, 8]), {
    stiffness: 160,
    damping: 24,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setSnapshotIdx((prev) => (prev + 1) % LIVE_SNAPSHOTS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const currentSnapshot = LIVE_SNAPSHOTS[snapshotIdx] ?? LIVE_SNAPSHOTS[0]!;

  return (
    <div
      className="relative flex items-center justify-center py-6 lg:justify-end"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      {/* Teal ambient glow behind phones */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -inset-6 rounded-full bg-teal-400/20 blur-3xl"
      />

      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="relative flex items-center gap-4 sm:gap-6"
      >
        {/* Left Phone */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex h-[320px] w-[156px] flex-col justify-between overflow-hidden rounded-[28px] border-2 border-teal-200/45 bg-gradient-to-b from-[#3be2c7] via-[#28cfb6] to-[#17b49e] p-4 text-white shadow-[0_24px_60px_-15px_rgba(45,212,191,0.45)] sm:h-[372px] sm:w-[178px]"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-tight text-white/95">
                <span>9:41</span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                </span>
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="h-2 w-16 rounded-full bg-white/35" />
                <div className="h-2 w-11 rounded-full bg-white/25" />
              </div>

              <motion.div
                key={currentSnapshot.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-5 rounded-2xl border border-white/20 bg-white/15 p-3 backdrop-blur-sm"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                  {currentSnapshot.label}
                </p>
                <p className="mt-1 text-base font-bold leading-tight text-white">
                  {currentSnapshot.value}
                </p>
                <p className="mt-0.5 text-[10px] text-white/80">{currentSnapshot.sub}</p>
              </motion.div>
            </div>

            <div>
              <div className="flex h-24 items-end justify-between gap-1.5 px-1">
                {BAR_HEIGHTS_PRIMARY.map((height, index) => (
                  <motion.span
                    key={index}
                    initial={{ height: 10 }}
                    animate={{ height: [`${height * 0.65}%`, `${height}%`, `${height * 0.78}%`] }}
                    transition={{
                      duration: 2.6 + index * 0.25,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: index * 0.08,
                    }}
                    className="w-2.5 rounded-t-full bg-white/35"
                  />
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] font-semibold tracking-tight text-white/95">
                Health Tracker
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Phone (offset slightly higher like screenshot) */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.94 }}
          animate={{ opacity: 1, y: -14, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex h-[320px] w-[156px] flex-col justify-between overflow-hidden rounded-[28px] border-2 border-teal-200/45 bg-gradient-to-b from-[#31dbc0] via-[#21c8af] to-[#12a793] p-4 text-white shadow-[0_28px_65px_-15px_rgba(20,184,166,0.45)] sm:h-[372px] sm:w-[178px]"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-tight text-white/95">
                <span>9:41</span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                </span>
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="h-2 w-18 rounded-full bg-white/35" />
                <div className="h-2 w-12 rounded-full bg-white/25" />
              </div>

              <div className="mt-5 rounded-2xl border border-white/20 bg-white/15 p-3 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-white/85">
                    Weekly Trend
                  </span>
                  <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[9px] font-bold">
                    +12%
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-white/90">
                  6-day streak · Synced offline
                </p>
              </div>
            </div>

            <div>
              <div className="flex h-24 items-end justify-between gap-1.5 px-1">
                {BAR_HEIGHTS_SECONDARY.map((height, index) => (
                  <motion.span
                    key={index}
                    initial={{ height: 12 }}
                    animate={{ height: [`${height * 0.7}%`, `${height}%`, `${height * 0.72}%`] }}
                    transition={{
                      duration: 2.9 + index * 0.2,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: index * 0.12,
                    }}
                    className="w-2.5 rounded-t-full bg-white/35"
                  />
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] font-semibold tracking-tight text-white/95">
                Health Tracker
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
