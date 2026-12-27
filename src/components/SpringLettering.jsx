import { useEffect, useRef } from 'react';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpColor(a, b, t) {
  const c1 = hexToRgb(a);
  const c2 = hexToRgb(b);
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const bl = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

/**
 * SpringLettering — physics-based interactive lettering with spring trails & colored echoes.
 * API matches React Bits Spring Lettering props, zero extra dependencies.
 */
export default function SpringLettering({
  text = 'Made to move',
  as: Tag = 'span',
  className = '',
  style,
  color = 'currentColor',
  colors = ['#ff4d00', '#ff9b70'],
  echoes = 3,
  echoOpacity = 0.85,
  echoLag = 1.0,
  strength = 0.35,
  reach = 90,
  stiffness = 1.0,
  damping = 0.55,
  stretch = 1.0,
  tilt = 1.0,
  pluck = 0.7,
  paused = false,
  revealCount = null,
  revealFrom = 'left', // 'left' | 'right'
  waveKey = 0,
}) {
  const wrapperRef = useRef(null);
  const charRefs = useRef([]);
  const echoRefs = useRef([]);
  const stateRef = useRef(null);
  const pointerRef = useRef({ active: false, x: 0, y: 0 });
  const prevRevealRef = useRef(revealCount ?? text.length);

  const chars = Array.from(text);
  const echoCount = Math.max(0, Math.min(6, Math.round(echoes)));

  const echoPalette = Array.from({ length: echoCount }, (_, i) => {
    const t = echoCount <= 1 ? 0 : i / (echoCount - 1);
    return lerpColor(colors[0] || '#ff4d00', colors[1] || '#ff9b70', t);
  });

  // Trigger subtle outward spring kick whenever a new letter reveals (e.g. startup intro)
  useEffect(() => {
    const state = stateRef.current;
    if (!state || revealCount === null) return;
    if (revealCount > prevRevealRef.current) {
      const idx =
        revealFrom === 'right'
          ? Math.max(0, chars.length - revealCount)
          : Math.min(chars.length - 1, revealCount - 1);
      const dir = revealFrom === 'right' ? -1 : 1;
      const item = state[idx];
      if (item) {
        item.vx += dir * 210 * pluck;
        item.vy -= 145 * pluck;
      }
      // Subtle domino impulse to adjacent letters
      const neighbor = state[idx + (dir === 1 ? -1 : 1)];
      if (neighbor) {
        neighbor.vx += dir * 75 * pluck;
        neighbor.vy -= 55 * pluck;
      }
    }
    prevRevealRef.current = revealCount;
  }, [revealCount, revealFrom, chars.length, pluck]);

  // Trigger an optional manual wave ripple
  useEffect(() => {
    const state = stateRef.current;
    if (!state || !waveKey) return;
    state.forEach((item, i) => {
      const dir = revealFrom === 'right' ? -1 : 1;
      item.vx += dir * (90 + i * 16) * pluck;
      item.vy -= (100 + (i % 2) * 35) * pluck;
    });
  }, [waveKey, revealFrom, pluck]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return undefined;

    const count = chars.length;
    stateRef.current = Array.from({ length: count }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      trail: Array.from({ length: echoCount }, () => ({ x: 0, y: 0 })),
    }));

    const baseK = 240 * Math.max(0.2, stiffness);
    const baseDamp = 15.5 * Math.max(0.15, damping);
    const lagFollow = Math.max(0.08, Math.min(0.42, 0.21 / Math.max(0.25, echoLag)));

    const handleMove = (e) => {
      pointerRef.current.active = true;
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
    };

    const handleDown = (e) => {
      const state = stateRef.current;
      if (!state) return;
      for (let i = 0; i < count; i++) {
        const el = charRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < reach * 1.8) {
          const factor = (1 - dist / (reach * 1.8)) * 420 * pluck;
          const nx = dist > 1 ? dx / dist : 0;
          const ny = dist > 1 ? dy / dist : -1;
          state[i].vx += nx * factor;
          state[i].vy += (ny * factor) - 110 * pluck;
        }
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave, { passive: true });
    wrapper.addEventListener('pointerdown', handleDown, { passive: true });

    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      const state = stateRef.current;
      const ptr = pointerRef.current;

      for (let i = 0; i < count; i++) {
        const el = charRefs.current[i];
        const s = state[i];
        if (!el || !s) continue;

        let targetX = 0;
        let targetY = 0;

        if (ptr.active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2 - s.x;
          const cy = rect.top + rect.height / 2 - s.y;
          const dx = ptr.x - cx;
          const dy = ptr.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist < reach * 2.1) {
            const pull = Math.max(0, 1 - dist / (reach * 2.1)) * strength;
            targetX = Math.max(-reach, Math.min(reach, dx * pull));
            targetY = Math.max(-reach, Math.min(reach, dy * pull));
          }
        }

        // Elastic stretch: letters nearer the front track slightly snappier
        const posRatio = count <= 1 ? 0 : i / (count - 1);
        const k = baseK * (1 + (0.5 - posRatio) * 0.22 * stretch);

        const ax = (targetX - s.x) * k - s.vx * baseDamp;
        const ay = (targetY - s.y) * k - s.vy * baseDamp;

        s.vx += ax * dt;
        s.vy += ay * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const rot = Math.max(-6, Math.min(6, s.vx * 0.016 * tilt));
        el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;

        // Trailing colored echoes (sharp, zero blur, fade cleanly to 0 once caught up)
        for (let eIdx = 0; eIdx < echoCount; eIdx++) {
          const echoEl = echoRefs.current[i * echoCount + eIdx];
          if (!echoEl) continue;
          const leader = eIdx === 0 ? s : s.trail[eIdx - 1];
          const tr = s.trail[eIdx];
          tr.x += (leader.x - tr.x) * lagFollow;
          tr.y += (leader.y - tr.y) * lagFollow;
          const erot = Math.max(-6, Math.min(6, (leader.x - tr.x) * 0.35 * tilt));
          const moved = Math.hypot(tr.x - s.x, tr.y - s.y);
          const alpha =
            moved < 0.35 ? 0 : Math.min(1, moved / 5.5) * echoOpacity * (1 - eIdx / (echoCount + 1.4));
          echoEl.style.transform = `translate3d(${tr.x.toFixed(2)}px, ${tr.y.toFixed(2)}px, 0) rotate(${erot.toFixed(2)}deg)`;
          echoEl.style.opacity = alpha.toFixed(3);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
      wrapper.removeEventListener('pointerdown', handleDown);
    };
  }, [chars.length, echoCount, echoOpacity, echoLag, strength, reach, stiffness, damping, stretch, tilt, pluck, paused]);

  return (
    <Tag
      ref={wrapperRef}
      className={`inline-flex items-baseline select-none whitespace-pre ${className}`}
      style={{ color, ...style }}
      aria-label={text}
    >
      {chars.map((ch, i) => {
        const isShown =
          revealCount === null
            ? true
            : revealFrom === 'right'
            ? i >= chars.length - revealCount
            : i < revealCount;
        const displayChar = ch === ' ' ? '\u00A0' : ch;

        return (
          <span
            key={`${ch}-${i}`}
            className={`relative inline-block transition-opacity duration-200 ease-out ${
              isShown ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            {/* Trailing colored spring echoes */}
            {Array.from({ length: echoCount }, (_, eIdx) => (
              <span
                key={`e-${eIdx}`}
                ref={(el) => {
                  echoRefs.current[i * echoCount + eIdx] = el;
                }}
                className="pointer-events-none absolute inset-0 will-change-transform"
                style={{
                  color: echoPalette[eIdx],
                  opacity: 0,
                  zIndex: echoCount - eIdx,
                }}
              >
                {displayChar}
              </span>
            ))}

            {/* Primary spring letter */}
            <span
              ref={(el) => {
                charRefs.current[i] = el;
              }}
              className="relative z-10 inline-block will-change-transform"
            >
              {displayChar}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
