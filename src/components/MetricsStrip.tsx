import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { METRICS } from '../data/ecosystem';

function AnimatedStatValue({ target, isInfinity }: { target: number; isInfinity: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || isInfinity) return;
    let frame = 0;
    const totalFrames = 24;
    const interval = window.setInterval(() => {
      frame += 1;
      const next = Math.min(target, Math.round((frame / totalFrames) * target));
      setDisplay(next);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
      }
    }, 24);
    return () => window.clearInterval(interval);
  }, [inView, isInfinity, target]);

  return (
    <span ref={ref} className="inline-block">
      {isInfinity ? '∞' : display}
    </span>
  );
}

export function MetricsStrip() {
  return (
    <section className="border-y border-white/6 bg-[#111115] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative px-6 py-8 text-center"
            >
              {/* Signature warm-amber bottom & right hairline L-border */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 + idx * 0.1, ease: 'easeOut' }}
                className="absolute right-0 bottom-0 left-0 h-px origin-left bg-gradient-to-r from-amber-500/35 via-orange-400/75 to-amber-400"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.25 + idx * 0.1, ease: 'easeOut' }}
                className="absolute top-0 right-0 bottom-0 w-px origin-bottom bg-gradient-to-t from-amber-400 via-orange-400/65 to-transparent"
              />

              <div className="font-display text-5xl font-extrabold tracking-tight text-orange-400 transition-transform duration-300 group-hover:scale-105 sm:text-6xl">
                <AnimatedStatValue target={metric.target} isInfinity={metric.isInfinity} />
              </div>
              <p className="mt-3 text-sm font-medium tracking-wide text-zinc-400 sm:text-base">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
