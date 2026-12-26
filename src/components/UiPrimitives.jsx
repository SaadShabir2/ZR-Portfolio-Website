import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const KINETIC_EASE = [0.22, 1, 0.36, 1];

/* Minimalist seasonal scroll bar — switch SEASON_THEME to 'new-year' or 'default' anytime */
const SEASON_THEME = 'christmas';
const GIFT_ASSETS = [
  { src: '/gift-red.png', alt: '', size: 22 },
  { src: '/gift-blue.png', alt: '', size: 20 },
  { src: '/gift-gold.png', alt: '', size: 21 },
];

/* Smooth 60fps 3-layer atmospheric snowfall across sky, roofs, windows & ground */
function SnowCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf;
    let width = 0;
    let height = 0;
    let flakes = [];

    const makeFlake = (randomY = true) => {
      const pick = Math.random();
      // 3 distinct depth layers: far powder, mid flakes, near soft glow flakes
      const layer = pick < 0.55 ? 0 : pick < 0.88 ? 1 : 2;
      return {
        x: Math.random() * Math.max(width, 1),
        y: randomY ? Math.random() * height : -5,
        r: layer === 0 ? 0.9 + Math.random() * 0.55 : layer === 1 ? 1.4 + Math.random() * 0.7 : 2.1 + Math.random() * 0.7,
        vy: layer === 0 ? 18 + Math.random() * 14 : layer === 1 ? 34 + Math.random() * 20 : 54 + Math.random() * 22,
        vx: layer === 0 ? -5 : layer === 1 ? -11 : -16,
        alpha: 0.78, // Uniform brightness matching roof & ground snow!
        layer,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(120, Math.min(260, Math.floor(width / 5.2)));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastTime = performance.now();

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!reduced) {
          const sway = Math.sin(now * 0.0014 + f.phase) * (f.layer === 2 ? 12 : 6);
          f.y += f.vy * dt;
          f.x += (f.vx + sway) * dt;
          if (f.y > height + 5) {
            f.y = -4;
            f.x = Math.random() * width;
          }
          if (f.x < -6) f.x = width + 5;
          if (f.x > width + 6) f.x = -5;
        }

        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = '#dde6f0';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      aria-hidden="true"
    />
  );
}

/* Realistic crisp dual-part winter boot footprint indented in snow */
function SnowFootprint({ left, alt, facingLeft }) {
  return (
    <svg
      width="11"
      height="6"
      viewBox="0 0 12 6"
      aria-hidden="true"
      className="pointer-events-none absolute -translate-x-1/2"
      style={{
        left: `${left}%`,
        bottom: alt ? '3px' : '7px',
        transform: `translateX(-50%) ${facingLeft ? 'scaleX(-1)' : ''}`,
      }}
    >
      {/* Subtle sunlit white snow rim */}
      <ellipse cx="3.2" cy="3.5" rx="2.1" ry="1.4" fill="rgba(255,255,255,0.65)" />
      <ellipse cx="8.1" cy="3.4" rx="3.1" ry="1.75" fill="rgba(255,255,255,0.65)" />
      {/* Cool blue-slate indented heel & treaded sole */}
      <ellipse cx="3.2" cy="3.0" rx="1.95" ry="1.25" fill="rgba(71,85,105,0.48)" />
      <ellipse cx="8.0" cy="2.9" rx="2.9" ry="1.55" fill="rgba(71,85,105,0.52)" />
      <line x1="6.8" y1="2.1" x2="6.8" y2="3.7" stroke="rgba(226,236,248,0.45)" strokeWidth="0.6" />
      <line x1="8.3" y1="2.0" x2="8.3" y2="3.8" stroke="rgba(226,236,248,0.45)" strokeWidth="0.6" />
    </svg>
  );
}

/* Realistic Christmas Gifts ONLY (no coins, no books) */
function DroppedGift({ assetIdx, left }) {
  const gift = GIFT_ASSETS[assetIdx % GIFT_ASSETS.length];
  return (
    <img
      src={gift.src}
      alt={gift.alt}
      width={gift.size}
      height={gift.size}
      draggable={false}
      style={{ left: `${left}%` }}
      className="santa-drop pointer-events-none absolute bottom-[6px] z-10 h-[21px] w-auto select-none object-contain drop-shadow-[0_2px_3px_rgba(15,23,42,0.45)]"
      aria-hidden="true"
    />
  );
}

/* 3D Pixar-Style Santa with ACTUALLY MOVING running legs, torso lean, bouncing green sack & ground contact shadow */
function RealisticSideSanta({ tired, facingLeft, moving }) {
  return (
    <div
      className="relative h-[68px] w-[54px] select-none transition-transform duration-150 ease-out"
      style={{ transform: facingLeft && !tired ? 'scaleX(-1)' : 'scaleX(1)' }}
      aria-hidden="true"
    >
      {/* Ground contact shadow anchoring Santa realistically onto the snow */}
      <span
        className="pointer-events-none absolute bottom-[1px] left-1/2 h-[5px] w-[36px] -translate-x-1/2 rounded-full bg-slate-900/35 blur-[2px]"
        aria-hidden="true"
      />

      {/* Running Layers (Back Leg -> Front Leg -> Bouncing Green Sack -> Leaning Upper Body) */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${tired ? 'opacity-0' : 'opacity-100'}`}>
        <img
          src="/green-sack.png"
          alt=""
          width={29}
          height={33}
          draggable={false}
          className={`absolute left-[-6px] top-[15px] z-0 h-[33px] w-[29px] -rotate-[18deg] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] ${
            moving ? 'santa-sack-run' : ''
          }`}
        />
        <img
          src="/santa-leg-back.png"
          alt=""
          width={54}
          height={68}
          draggable={false}
          className={`absolute inset-0 z-10 h-full w-full object-contain will-change-transform ${
            moving ? 'santa-leg-swing-back' : ''
          }`}
        />
        <img
          src="/santa-leg-front.png"
          alt=""
          width={54}
          height={68}
          draggable={false}
          className={`absolute inset-0 z-10 h-full w-full object-contain will-change-transform ${
            moving ? 'santa-leg-swing-front' : ''
          }`}
        />
        <img
          src="/santa-upper.png"
          alt=""
          width={54}
          height={68}
          draggable={false}
          className={`absolute inset-0 z-20 h-full w-full object-contain drop-shadow-[0_2px_4px_rgba(15,23,42,0.45)] will-change-transform ${
            moving ? 'santa-torso-run' : ''
          }`}
        />
      </div>

      {/* Tired Hands-on-Knees 3D Santa at the end of the track */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${tired ? 'opacity-100' : 'opacity-0'}`}>
        <img
          src="/green-sack.png"
          alt=""
          width={29}
          height={33}
          draggable={false}
          className="absolute left-[-5px] top-[18px] z-0 h-[33px] w-[29px] -rotate-[18deg] object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
        />
        <img
          src="/santa-tired.png"
          alt=""
          width={54}
          height={68}
          draggable={false}
          className="absolute inset-0 z-10 h-full w-full object-contain drop-shadow-[0_2px_4px_rgba(15,23,42,0.45)]"
        />
        {tired && (
          <span
            className="santa-breath absolute right-[4px] top-[18px] z-20 h-2.5 w-2.5 rounded-full bg-white/85 blur-[1px]"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.0005,
  });

  // Zero-rerender GPU horizontal position for Santa!
  const santaLeftStyle = useTransform(smoothProgress, [0, 1], ['2.2%', '96.5%']);
  const snowBarWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const [collapsed, setCollapsed] = useState(false);
  const [isTired, setIsTired] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false); // Face RIGHT at start point!
  const [moving, setMoving] = useState(false);
  const [drops, setDrops] = useState([]);
  const [footprints, setFootprints] = useState([]);

  const lastPctRef = useRef(0);
  const lastDropPctRef = useRef(0);
  const lastFootPctRef = useRef(0);
  const dropSeqRef = useRef(0);
  const footSeqRef = useRef(0);
  const stopTimerRef = useRef(null);

  useEffect(() => {
    if (SEASON_THEME !== 'christmas') return undefined;

    const unsubscribe = smoothProgress.on('change', (latest) => {
      const next = Math.max(0, Math.min(100, latest * 100));
      const delta = next - lastPctRef.current;

      const tiredNow = next >= 96;
      setIsTired((prev) => (prev === tiredNow ? prev : tiredNow));

      if (next <= 2.2) {
        setFacingLeft(false);
      } else if (Math.abs(delta) > 0.04) {
        const goLeft = delta < 0;
        setFacingLeft((prev) => (prev === goLeft ? prev : goLeft));
        setMoving(true);
        if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
        stopTimerRef.current = window.setTimeout(() => setMoving(false), 200);
      }

      // High-quality dual-part winter boot footprints spaced naturally behind Santa
      if (Math.abs(next - lastFootPctRef.current) >= 2.9 && next > 1.5 && next < 97.5) {
        lastFootPctRef.current = next;
        const fid = footSeqRef.current++;
        const footLeft = Math.max(1.2, Math.min(96.5, delta >= 0 ? next - 1.4 : next + 1.4));
        setFootprints((prev) => [
          ...prev.slice(-30),
          { id: fid, left: footLeft, alt: fid % 2 === 0, facingLeft: delta < 0 },
        ]);
      }

      // Drop ONLY realistic Christmas gifts along the way (forward AND returning!)
      if (Math.abs(next - lastDropPctRef.current) >= 11 && next > 4.5 && next < 95.5) {
        lastDropPctRef.current = next;
        const id = dropSeqRef.current++;
        const dropLeft = Math.max(2.5, Math.min(95, delta >= 0 ? next - 2.6 : next + 2.6));
        setDrops((prev) => [...prev.slice(-10), { id, assetIdx: id, left: dropLeft }]);
      }

      lastPctRef.current = next;
    });

    return () => {
      unsubscribe();
      if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
    };
  }, [smoothProgress]);

  if (SEASON_THEME === 'christmas') {
    if (collapsed) {
      return (
        <div className="relative h-[4px] w-full bg-neutral-900">
          <motion.div className="snow-track-bar h-full" style={{ width: snowBarWidth }} />
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Show Christmas Santa panel"
            title="Show Santa bar"
            className="absolute right-2 top-[4px] z-40 flex h-5 w-7 items-center justify-center rounded-b-md border border-t-0 border-neutral-700/70 bg-[#0a0a0a]/80 text-neutral-300 backdrop-blur-sm transition hover:bg-[#0a0a0a] hover:text-white cursor-pointer"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      );
    }

    return (
      <div className="relative h-[96px] w-full overflow-hidden border-t border-neutral-800 bg-[#1a224d]">
        {/* Original Snowy Christmas Village Houses — exact 1:1 size with uneven snowy gaps (6 big houses) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[length:auto_100%] bg-[center_45%] bg-repeat-x"
          style={{
            backgroundImage: "url('/village-bg.jpg')",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06091a]/30 via-transparent to-transparent" />

        {/* 3-Layer 60fps Snowfall across sky, roofs, windows & foreground */}
        <SnowCanvas />

        {/* Subtle Non-Intrusive Hide Arrow */}
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Hide Christmas Santa panel"
          title="Hide Santa bar"
          className="absolute right-2 top-1.5 z-40 flex h-5 w-5 items-center justify-center rounded-full bg-black/45 text-white/70 backdrop-blur-sm transition hover:bg-black/75 hover:text-white cursor-pointer"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>

        {/* Dropped Realistic Christmas Gifts (ONLY gifts) */}
        {drops.map((item) => (
          <DroppedGift key={item.id} assetIdx={item.assetIdx} left={item.left} />
        ))}

        {/* GPU-Driven 3D Santa (Zero Re-renders Per Scroll Pixel!) */}
        <motion.div
          className="pointer-events-none absolute bottom-[3px] z-30 -translate-x-1/2 will-change-transform"
          style={{ left: santaLeftStyle }}
        >
          <RealisticSideSanta tired={isTired} facingLeft={facingLeft} moving={moving} />
        </motion.div>

        {/* Seamlessly Blended White Snow Ground Path + Dual-Part Boot Footprints */}
        <div aria-hidden="true" className="snow-track-bar pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[18px]">
          {footprints.map((fp) => (
            <SnowFootprint key={fp.id} left={fp.left} alt={fp.alt} facingLeft={fp.facingLeft} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress }}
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

/* SpinKit-style Wander Cubes loader (pure CSS, zero JS loop) */
export function WanderLoader({ size = 'md', light = false, label = 'Loading' }) {
  const sizeClass = size === 'sm' ? 'sk-wander-sm' : 'sk-wander-md';
  const toneClass = light ? 'sk-wander-light' : '';
  return (
    <span
      className={`sk-wander ${sizeClass} ${toneClass} inline-block shrink-0`}
      role="status"
      aria-label={label}
    >
      <span className="sk-wander-cube" aria-hidden="true" />
      <span className="sk-wander-cube" aria-hidden="true" />
      <span className="sk-wander-cube" aria-hidden="true" />
    </span>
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
