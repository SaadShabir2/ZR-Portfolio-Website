import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';

export const KINETIC_EASE = [0.22, 1, 0.36, 1];

/* Minimalist seasonal scroll bar — switch SEASON_THEME to 'new-year' or 'default' anytime */
const SEASON_THEME = 'christmas';
const GIFT_ASSETS = [
  { src: '/gift-red.png', alt: '', size: 22 },
  { src: '/gift-blue.png', alt: '', size: 20 },
  { src: '/gift-gold.png', alt: '', size: 21 },
];

/* Declarative reference-style winter village — 16 whole houses staggered across 3 depth rows with open snowy gaps + 12 trees */
const VILLAGE_ITEMS = [
  // Snowy pines nestled cleanly between house gaps (11 skyline/lane trees)
  { src: '/village-tree.png', left: '1.8%', height: 32, bottom: 22, opacity: 0.86, z: 4 },
  { src: '/village-tree.png', left: '11.2%', height: 36, bottom: 24, opacity: 0.84, z: 4 },
  { src: '/village-tree.png', left: '21.8%', height: 34, bottom: 26, opacity: 0.82, z: 4 },
  { src: '/village-tree.png', left: '31.5%', height: 39, bottom: 22, opacity: 0.88, z: 5 },
  { src: '/village-tree.png', left: '42%', height: 31, bottom: 26, opacity: 0.82, z: 4 },
  { src: '/village-tree.png', left: '47.2%', height: 35, bottom: 25, opacity: 0.84, z: 4 },
  { src: '/village-tree.png', left: '54.2%', height: 34, bottom: 25, opacity: 0.84, z: 4 },
  { src: '/village-tree.png', left: '61.5%', height: 38, bottom: 22, opacity: 0.88, z: 5 },
  { src: '/village-tree.png', left: '72.2%', height: 32, bottom: 26, opacity: 0.82, z: 4 },
  { src: '/village-tree.png', left: '84.5%', height: 36, bottom: 24, opacity: 0.86, z: 4 },
  { src: '/village-tree.png', left: '98.2%', height: 33, bottom: 22, opacity: 0.86, z: 4 },

  // --- Back Hillside Row (5 distant smaller houses with wide breathing room) ---
  { src: '/village-house-brick.png', left: '8.2%', height: 42, bottom: 29, opacity: 0.88, z: 6 },
  { src: '/village-house-cottage.png', left: '26.8%', height: 38, bottom: 29, opacity: 0.88, z: 6, flip: true },
  { src: '/village-house-manor.png', left: '50.2%', height: 40, bottom: 30, opacity: 0.88, z: 6 },
  { src: '/village-house-cottage.png', left: '67.2%', height: 38, bottom: 29, opacity: 0.88, z: 6 },
  { src: '/village-house-brick.png', left: '90.8%', height: 42, bottom: 29, opacity: 0.88, z: 6, flip: true },

  // --- Mid Row (5 staggered houses sitting between back & front gaps) ---
  { src: '/village-house-cottage.png', left: '16.8%', height: 45, bottom: 22, opacity: 0.94, z: 8, flip: true },
  { src: '/village-house-brick.png', left: '37.8%', height: 49, bottom: 22, opacity: 0.94, z: 8 },
  { src: '/village-house-cottage.png', left: '58.2%', height: 45, bottom: 22, opacity: 0.94, z: 8, flip: true },
  { src: '/village-house-manor.png', left: '78.2%', height: 46, bottom: 22, opacity: 0.94, z: 8, flip: true },
  { src: '/village-house-cottage.png', left: '95.2%', height: 44, bottom: 22, opacity: 0.94, z: 8, flip: true },

  // --- Front Row (6 whole main houses with decent snowy gaps framing the square) ---
  { src: '/village-house-cottage.png', left: '5.5%', height: 54, bottom: 16, z: 10 },
  { src: '/village-house-manor.png', left: '22.5%', height: 56, bottom: 16, z: 10 },
  { src: '/village-house-brick.png', left: '33.8%', height: 58, bottom: 16, z: 10 },

  // Centerpiece decorated Christmas tree in the open town square
  { src: '/village-tree.png', left: '50.2%', height: 55, bottom: 16, z: 11 },

  { src: '/village-house-cottage.png', left: '63.8%', height: 55, bottom: 16, z: 10, flip: true },
  { src: '/village-house-brick.png', left: '73.5%', height: 58, bottom: 16, z: 10 },
  { src: '/village-house-manor.png', left: '87.8%', height: 55, bottom: 16, z: 10, flip: true },
];

/* House doorstep x-positions where gifts are allowed to drop (derived from mid + front row houses) */
const HOUSE_DROP_ZONES = [5.5, 16.8, 22.5, 33.8, 37.8, 58.2, 63.8, 73.5, 78.2, 87.8, 95.2];

/* Warm vintage locality streetlamps anchoring the lanes & town square */
const VILLAGE_LAMPS = [
  { left: '14%' },
  { left: '28.5%' },
  { left: '45.5%' },
  { left: '54.8%' },
  { left: '72.2%' },
  { left: '82.8%' },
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
        if (f.layer === 2) {
          // Soft volumetric bokeh glow on closest flakes
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
          grad.addColorStop(0, 'rgba(248, 252, 255, 0.95)');
          grad.addColorStop(0.5, 'rgba(225, 236, 248, 0.55)');
          grad.addColorStop(1, 'rgba(220, 232, 246, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = f.layer === 1 ? '#e9f1fa' : '#d5e2f0';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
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

/* Realistic deep-snow winter boot impression with cavity shadow, pushed-up snow rim & lug treads */
function SnowFootprint({ left, alt, facingLeft, age = 0 }) {
  const opacity = Math.max(0.42, 1 - age * 0.025);
  const tilt = alt ? -4 : 4;
  return (
    <svg
      width="14"
      height="8"
      viewBox="0 0 14 8"
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        left: `${left}%`,
        bottom: alt ? '2px' : '6px',
        opacity,
        transform: `translateX(-50%) rotate(${tilt}deg) ${facingLeft ? 'scaleX(-1)' : ''}`,
      }}
    >
      {/* Pushed-up bright sunlit snow ridge around boot perimeter */}
      <ellipse cx="3.6" cy="4.8" rx="2.7" ry="1.8" fill="rgba(255,255,255,0.88)" />
      <ellipse cx="9.2" cy="4.6" rx="3.9" ry="2.2" fill="rgba(255,255,255,0.88)" />
      {/* Recessed deep blue-slate shadow cavity inside the impression */}
      <ellipse cx="3.4" cy="4.1" rx="2.2" ry="1.45" fill="rgba(82,102,130,0.44)" />
      <ellipse cx="9.0" cy="3.95" rx="3.3" ry="1.8" fill="rgba(82,102,130,0.48)" />
      {/* Deeper top-left inner wall shadow for real 3D recessed depth */}
      <ellipse cx="3.1" cy="3.7" rx="1.6" ry="0.95" fill="rgba(51,69,96,0.42)" />
      <ellipse cx="8.4" cy="3.5" rx="2.5" ry="1.15" fill="rgba(51,69,96,0.45)" />
      {/* Subtle winter boot lug tread ridges */}
      <line x1="7.1" y1="2.7" x2="7.3" y2="5.1" stroke="rgba(232,240,250,0.58)" strokeWidth="0.65" />
      <line x1="8.7" y1="2.5" x2="8.9" y2="5.2" stroke="rgba(232,240,250,0.58)" strokeWidth="0.65" />
      <line x1="10.3" y1="2.7" x2="10.4" y2="5.0" stroke="rgba(232,240,250,0.5)" strokeWidth="0.6" />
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
      className="santa-drop pointer-events-none absolute bottom-[6px] z-[25] h-[21px] w-auto select-none object-contain drop-shadow-[0_2px_3px_rgba(15,23,42,0.45)]"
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

      {/* Running Layers (Back Leg -> Front Leg -> Leaning Upper Body with Emerald Green Velvet Sack) */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${tired ? 'opacity-0' : 'opacity-100'}`}>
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

      {/* Tired Hands-on-Knees 3D Santa with Emerald Green Velvet Sack at the end of the track */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${tired ? 'opacity-100' : 'opacity-0'}`}>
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
  const lastDropHouseRef = useRef(null);
  const lastFootPctRef = useRef(0);
  const dropSeqRef = useRef(0);
  const footSeqRef = useRef(0);
  const stopTimerRef = useRef(null);
  const inactivityTimerRef = useRef(null);

  const handleResetSanta = () => {
    setDrops([]);
    setFootprints([]);
    setIsTired(false);
    setFacingLeft(false);
    setMoving(false);
    lastPctRef.current = 0;
    lastDropHouseRef.current = null;
    lastFootPctRef.current = 0;
    if (inactivityTimerRef.current) window.clearTimeout(inactivityTimerRef.current);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

        // Reset 10-second inactivity timer — clear dropped gifts if scrolling stops for 10s
        if (inactivityTimerRef.current) window.clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = window.setTimeout(() => {
          setDrops([]);
          lastDropHouseRef.current = null;
        }, 10000);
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

      // Drop realistic Christmas gifts ONLY near house doorsteps (never in open meadows/trees)
      if (Math.abs(delta) > 0.04 && next > 3.0 && next < 97.0) {
        const nearHouse = HOUSE_DROP_ZONES.find((hx) => Math.abs(next - hx) <= 2.4);
        if (nearHouse !== undefined && nearHouse !== lastDropHouseRef.current) {
          lastDropHouseRef.current = nearHouse;
          const id = dropSeqRef.current++;
          setDrops((prev) => {
            // Avoid stacking two gifts at the exact same house
            const filtered = prev.filter((item) => Math.abs(item.left - nearHouse) > 2.0);
            return [...filtered.slice(-10), { id, assetIdx: id, left: nearHouse }];
          });
        }
      }

      lastPctRef.current = next;
    });

    return () => {
      unsubscribe();
      if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);
      if (inactivityTimerRef.current) window.clearTimeout(inactivityTimerRef.current);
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
      <div className="relative h-[96px] w-full overflow-hidden border-t border-neutral-800 bg-[#13203d]">
        {/* Empty Starry Winter-Night Backdrop (no baked-in Santa, no NORTH POLE sign, no half-houses) */}
        <img
          src="/village-bg.jpg"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[center_64%]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06091a]/30 via-transparent to-transparent" />

        {/* Layered Transparent Village Sprites (3 neighborhood clusters + town square + 12 trees) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {/* Subtle snow-lit ground shadow band tying houses into one grounded locality */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[15px] z-[6] h-[14px] bg-gradient-to-t from-slate-700/20 via-slate-600/10 to-transparent" />

          {VILLAGE_ITEMS.map((item, idx) => (
            <img
              key={`${item.src}-${idx}`}
              src={item.src}
              alt=""
              draggable={false}
              className="pointer-events-none absolute w-auto -translate-x-1/2 select-none object-contain saturate-[0.85] drop-shadow-[0_3px_6px_rgba(6,10,24,0.4)]"
              style={{
                left: item.left,
                bottom: `${item.bottom}px`,
                height: `${item.height}px`,
                opacity: item.opacity ?? 1,
                zIndex: item.z,
                transform: `translateX(-50%)${item.flip ? ' scaleX(-1)' : ''}`,
              }}
            />
          ))}

          {/* Vintage glowing streetlamps linking West Lane, Town Square & East Lane */}
          {VILLAGE_LAMPS.map((lamp) => (
            <div
              key={lamp.left}
              className="pointer-events-none absolute bottom-[16px] z-[12] -translate-x-1/2"
              style={{ left: lamp.left }}
            >
              {/* Soft warm halo */}
              <span className="pointer-events-none absolute -top-[4px] left-1/2 h-[18px] w-[18px] -translate-x-1/2 rounded-full bg-amber-300/35 blur-[5px]" />
              {/* Tiny lantern head + iron post */}
              <svg width="8" height="24" viewBox="0 0 8 24" className="block" aria-hidden="true">
                <rect x="3.2" y="6" width="1.6" height="18" fill="#1e293b" />
                <rect x="2" y="22.5" width="4" height="1.5" rx="0.5" fill="#0f172a" />
                <path d="M1.5 5.5 L4 1.8 L6.5 5.5 Z" fill="#1e293b" />
                <rect x="2.1" y="4.8" width="3.8" height="3.2" rx="0.6" fill="#fde68a" />
              </svg>
            </div>
          ))}
        </div>

        {/* 3-Layer 60fps Snowfall across sky, roofs, windows & foreground */}
        <SnowCanvas />

        {/* Subtle Panel Controls: Refresh to Start + Hide Arrow */}
        <div className="absolute right-2 top-1.5 z-40 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleResetSanta}
            aria-label="Reset Santa to start"
            title="Send Santa back to start"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-black/45 text-white/75 backdrop-blur-sm transition hover:bg-black/75 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Hide Christmas Santa panel"
            title="Hide Santa bar"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-black/45 text-white/75 backdrop-blur-sm transition hover:bg-black/75 hover:text-white cursor-pointer"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        </div>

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
          {footprints.map((fp, i) => (
            <SnowFootprint
              key={fp.id}
              left={fp.left}
              alt={fp.alt}
              facingLeft={fp.facingLeft}
              age={footprints.length - 1 - i}
            />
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
