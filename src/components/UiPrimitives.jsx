import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';

export const KINETIC_EASE = [0.22, 1, 0.36, 1];

/* Hairline orange-to-gold scroll progress bar (Aceternity / Swiss style) */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[#ff4d00]"
    />
  );
}

/* Mouse-tracking Spotlight Card (Aceternity / 21st.dev style) */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 77, 0, 0.14)',
}) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, opacity: 0 }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* Rotating subtle gradient Border Beam wrapper (Aceternity / 21st.dev style) */
export function BorderBeamCard({ children, className = '' }) {
  return (
    <div className={`relative rounded-2xl p-[1px] overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="border-beam-ring pointer-events-none absolute -inset-[80%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#ff4d00_310deg,#ff7a3d_345deg,transparent_360deg)] opacity-80"
      />
      <div className="relative z-10 rounded-[15px] bg-white">{children}</div>
    </div>
  );
}

/* Animated SVG circular progress ring + smooth counter */
export function StatRingCard({ target, suffix = '', label, pct }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState(0);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - Math.min(Math.max(pct, 0), 100) / 100);

  useEffect(() => {
    if (!inView) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayValue(target);
      return undefined;
    }

    const duration = 1100;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <SpotlightCard
      className="rounded-2xl border border-neutral-800 bg-[#141414] p-6 text-center transition-transform duration-300 hover:-translate-y-1 hover:border-[#ff4d00]/60"
      spotlightColor="rgba(255, 77, 0, 0.14)"
    >
      <div ref={ref} className="relative mx-auto mb-3 flex h-[108px] w-[108px] items-center justify-center">
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="rgba(163, 163, 163, 0.18)"
            strokeWidth="4"
          />
          <motion.circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="#ff4d00"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: inView ? targetOffset : circumference }}
            transition={{ duration: 1.2, ease: KINETIC_EASE }}
          />
        </svg>
        <div className="relative z-10 flex items-baseline tabular-nums">
          <span className="text-[1.75rem] font-extrabold leading-none text-white">
            {displayValue}
          </span>
          {suffix && (
            <span className="ml-0.5 text-lg font-extrabold text-[#ff4d00]">{suffix}</span>
          )}
        </div>
      </div>
      <span className="block text-sm font-medium text-neutral-400">{label}</span>
    </SpotlightCard>
  );
}

/* Seamless Infinite Marquee Ticker */
export function TickerBanner({ items }) {
  return (
    <div className="overflow-hidden whitespace-nowrap bg-[#ff4d00] py-4 text-lg font-extrabold tracking-wide text-white" aria-hidden="true">
      <div className="ticker-animate flex w-max">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-5 pr-5">
            {items.map((item) => (
              <span key={`${dup}-${item}`} className="inline-flex items-center gap-5">
                <span>{item}</span>
                <span className="opacity-65">&bull;</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
