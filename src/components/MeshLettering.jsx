import { useEffect, useRef } from 'react';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * MeshLettering — draped satin silk typography with traveling breeze folds,
 * drifting specular highlights, pointer hover breath & click gust ripples.
 * Pure Canvas 2D + offscreen glyph mask, zero extra dependencies.
 */
export default function MeshLettering({
  text = 'Zainab Rafiqi',
  colors = ['#7A7F8E', '#F3F5FA'],
  sheen = 1.1,
  gloss = 0.7,
  iridescence = 0.2,
  depth = 0.65,
  lightAngle = -20,
  wind = 1.0,
  flow = 1.0,
  gustStrength = 1.0,
  interactive = true,
  clickGust = true,
  intro = false,
  introDuration = 1.8,
  fontSize = 68,
  fontWeight = 800,
  fontFamily = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  letterSpacing = -0.01,
  strokeColor = null,
  strokeWidth = 0,
  liquidGlass = false,
  className = '',
  style,
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, active: false });
  const gustsRef = useRef([]);
  const introStartRef = useRef(null);
  const introPropRef = useRef(intro);

  const c0 = colors[0] || '#1f1410';
  const c1 = colors[1] || '#ff6a2b';

  useEffect(() => {
    if (intro && !introPropRef.current) {
      introStartRef.current = performance.now();
    }
    introPropRef.current = intro;
  }, [intro]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');
    const strokeCanvas = document.createElement('canvas');
    const strokeCtx = strokeCanvas.getContext('2d');
    const silkCanvas = document.createElement('canvas');
    const silkCtx = silkCanvas.getContext('2d');
    const warpedMaskCanvas = document.createElement('canvas');
    const warpedMaskCtx = warpedMaskCanvas.getContext('2d');
    const warpedStrokeCanvas = document.createElement('canvas');
    const warpedStrokeCtx = warpedStrokeCanvas.getContext('2d');

    const baseRgb = hexToRgb(c0);
    const sheenRgb = hexToRgb(c1);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let gw = 1;
    let gh = 1;
    let imgData = null;

    // Silk shading evaluated on a compact grid and smoothly upscaled inside the crisp text mask
    const GRID_SCALE = 0.34;

    const drawMask = () => {
      maskCanvas.width = Math.max(1, Math.floor(width * dpr));
      maskCanvas.height = Math.max(1, Math.floor(height * dpr));
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.clearRect(0, 0, width, height);

      // Fit text cleanly inside canvas width on narrow screens
      let size = fontSize;
      maskCtx.font = `${fontWeight} ${size}px ${fontFamily}`;
      const rawW = maskCtx.measureText(text).width + text.length * size * letterSpacing;
      if (rawW > width * 0.94 && rawW > 0) {
        size = Math.max(20, Math.floor(size * ((width * 0.94) / rawW)));
      }

      maskCtx.font = `${fontWeight} ${size}px ${fontFamily}`;
      maskCtx.textBaseline = 'middle';
      maskCtx.textAlign = 'center';
      maskCtx.fillStyle = '#000';
      if ('letterSpacing' in maskCtx) {
        maskCtx.letterSpacing = `${letterSpacing}em`;
      }
      maskCtx.fillText(text, width / 2, height / 2 + size * 0.03);

      // Optional crisp outer boundary stroke that waves in lockstep with the cloth fill
      strokeCanvas.width = maskCanvas.width;
      strokeCanvas.height = maskCanvas.height;
      strokeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      strokeCtx.clearRect(0, 0, width, height);
      if (strokeColor && strokeWidth > 0) {
        strokeCtx.font = `${fontWeight} ${size}px ${fontFamily}`;
        strokeCtx.textBaseline = 'middle';
        strokeCtx.textAlign = 'center';
        if ('letterSpacing' in strokeCtx) {
          strokeCtx.letterSpacing = `${letterSpacing}em`;
        }
        strokeCtx.lineJoin = 'round';
        strokeCtx.lineCap = 'round';
        strokeCtx.lineWidth = strokeWidth * 2;
        strokeCtx.strokeStyle = strokeColor;
        strokeCtx.strokeText(text, width / 2, height / 2 + size * 0.03);
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(40, Math.round(rect.width));
      height = Math.max(36, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      gw = Math.max(24, Math.floor(width * GRID_SCALE));
      gh = Math.max(14, Math.floor(height * GRID_SCALE));
      silkCanvas.width = gw;
      silkCanvas.height = gh;
      imgData = silkCtx.createImageData(gw, gh);

      warpedMaskCanvas.width = Math.max(1, Math.floor(width * dpr));
      warpedMaskCanvas.height = Math.max(1, Math.floor(height * dpr));
      warpedMaskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      warpedStrokeCanvas.width = warpedMaskCanvas.width;
      warpedStrokeCanvas.height = warpedMaskCanvas.height;
      warpedStrokeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drawMask();
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawMask).catch(() => {});
    }

    const onMove = (e) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const prev = pointerRef.current;
      prev.vx = prev.active ? (nx - prev.x) * 0.35 : 0;
      prev.vy = prev.active ? (ny - prev.y) * 0.35 : 0;
      prev.x = nx;
      prev.y = ny;
      prev.active = nx >= -30 && nx <= width + 30 && ny >= -30 && ny <= height + 30;
    };

    const onLeave = () => {
      pointerRef.current.active = false;
    };

    const onDown = (e) => {
      if (!clickGust || reduced) return;
      const rect = canvas.getBoundingClientRect();
      gustsRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: performance.now(),
      });
      if (gustsRef.current.length > 5) gustsRef.current.shift();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });

    const startTime = performance.now();
    if (introPropRef.current && introStartRef.current === null) {
      introStartRef.current = startTime;
    }
    let raf;

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;
      const t = reduced ? 1.2 : elapsed * flow;
      const introActive = introPropRef.current;
      const introElapsed = introStartRef.current !== null ? (now - introStartRef.current) / 1000 : elapsed;
      const introProgress = !introActive || reduced ? 1 : Math.min(1, Math.max(0.08, introElapsed / Math.max(0.2, introDuration)));
      const data = imgData.data;

      // Slowly drifting light direction from configured baseline (Graphite: -20 deg)
      const lightRad = (lightAngle * Math.PI) / 180 + Math.sin(t * 0.42) * 0.28;
      const lx = Math.sin(lightRad);
      const ly = -Math.cos(lightRad) * 0.65;
      const lz = 0.72;
      const lLen = Math.hypot(lx, ly, lz);
      const nlx = lx / lLen;
      const nly = ly / lLen;
      const nlz = lz / lLen;

      const ptr = pointerRef.current;
      const gusts = gustsRef.current;
      const invGw = 1 / gw;
      const invGh = 1 / gh;
      const radius = Math.max(42, fontSize * 1.15);
      const specPow = 6 + gloss * 18;

      // Prune expired click gusts
      while (gusts.length && now - gusts[0].t > 1400) gusts.shift();

      const heightAt = (u, v, px, py) => {
        // Multi-octave draped satin breeze folds
        let h =
          Math.sin(u * 6.8 - t * 1.35 * wind + Math.cos(v * 3.4 + t * 0.55) * 0.85) * 0.55 +
          Math.sin((u * 12.2 + v * 5.2) - t * 1.95 * wind) * 0.28 +
          Math.cos(u * 3.6 - v * 6.5 + t * 0.78) * 0.22;

        // Soft pointer breath indentation & lifted crest
        if (interactive && ptr.active) {
          const dx = px - ptr.x;
          const dy = py - ptr.y;
          const d2 = dx * dx + dy * dy;
          const r2 = radius * radius;
          if (d2 < r2) {
            const falloff = (1 - d2 / r2);
            const smooth = falloff * falloff;
            h += Math.sin(Math.sqrt(d2) * 0.08 - t * 4.2) * 0.85 * smooth * gustStrength;
          }
        }

        // Click gust radial silk puff ripples
        for (let g = 0; g < gusts.length; g++) {
          const gu = gusts[g];
          const age = (now - gu.t) / 1000;
          const d = Math.hypot(px - gu.x, py - gu.y);
          const waveFront = age * 210;
          const band = d - waveFront;
          const env = Math.exp(-(band * band) / 1400) * Math.exp(-age * 2.1);
          h += Math.sin(band * 0.14) * env * 1.55;
        }
        return h;
      };

      const eps = 0.015;
      for (let gy = 0; gy < gh; gy++) {
        const v = gy * invGh;
        const py = v * height;
        for (let gx = 0; gx < gw; gx++) {
          const u = gx * invGw;
          const px = u * width;

          const h0 = heightAt(u, v, px, py);
          const hx = heightAt(u + eps, v, px + eps * width, py);
          const hy = heightAt(u, v + eps, px, py + eps * height);

          // Surface normal from height slope
          let nx = (h0 - hx) * (1.85 * depth);
          let ny = (h0 - hy) * (1.85 * depth);
          let nz = 1.0;
          const nLen = Math.hypot(nx, ny, nz);
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;

          // Diffuse fold shading + crisp anisotropic satin sheen streak
          const diff = Math.max(0, nx * nlx + ny * nly + nz * nlz);
          const hxV = nlx;
          const hyV = nly;
          const hzV = nlz + 1.0;
          const hLen = Math.hypot(hxV, hyV, hzV);
          const ndh = Math.max(0, (nx * hxV + ny * hyV + nz * hzV) / hLen);
          const spec = Math.pow(ndh, specPow) * sheen;
          const fresnel = Math.pow(1 - nz, 1.85) * iridescence * sheen;

          let r, g, b;
          if (liquidGlass) {
            // Glossy liquid-glass shading: smooth burnt-orange troughs + refined satin specular ribbons
            const wetSpec = Math.pow(ndh, specPow) * sheen;
            const broadSheen = Math.pow(ndh, 3.2) * 0.55;
            const rim = Math.pow(1 - nz, 2.1) * 0.58;
            const mix = Math.max(0, Math.min(1, 0.14 + diff * 0.48 + broadSheen * 0.36 + rim * 0.4));
            const gleam = Math.min(0.82, wetSpec * 0.72 + Math.pow(rim, 2.6) * 0.32);
            r = baseRgb[0] + (sheenRgb[0] - baseRgb[0]) * mix + 255 * gleam * 0.56;
            g = baseRgb[1] + (sheenRgb[1] - baseRgb[1]) * mix + 236 * gleam * 0.42;
            b = baseRgb[2] + (sheenRgb[2] - baseRgb[2]) * mix + 210 * gleam * 0.32;
          } else if (iridescence >= 0.3) {
            // Exact Shot Silk / iridescent satin shading (matches pro.reactbits.dev preview)
            const shadowShade = 0.72 + diff * 0.42;
            const silkSpec = Math.pow(ndh, specPow * 0.75) * sheen;
            const irid = Math.pow(1 - nz, 1.45) * iridescence;
            const gradBias = Math.max(0, Math.min(1, (1 - v) * 0.55 + diff * 0.35 + irid * 0.65));
            const mix = Math.max(0, Math.min(1, gradBias * 0.78 + silkSpec * 0.58));
            const creamLift = Math.pow(Math.max(0, silkSpec * 0.7 + irid * 0.35), 1.35) * 0.42;

            r = (baseRgb[0] * shadowShade) + (sheenRgb[0] - baseRgb[0] * shadowShade) * mix + 255 * creamLift;
            g = (baseRgb[1] * shadowShade) + (sheenRgb[1] - baseRgb[1] * shadowShade) * mix + 240 * creamLift;
            b = (baseRgb[2] * shadowShade) + (sheenRgb[2] - baseRgb[2] * shadowShade) * mix + 212 * creamLift;
          } else {
            // Subtle matte woven cloth fold contrast — 100% opaque, zero shiny gloss
            const mix = Math.max(0, Math.min(1, 0.05 + diff * 0.62 + fresnel * 0.25));
            r = baseRgb[0] + (sheenRgb[0] - baseRgb[0]) * mix;
            g = baseRgb[1] + (sheenRgb[1] - baseRgb[1]) * mix;
            b = baseRgb[2] + (sheenRgb[2] - baseRgb[2]) * mix;
          }

          const idx = (gy * gw + gx) * 4;
          data[idx] = r > 255 ? 255 : r;
          data[idx + 1] = g > 255 ? 255 : g;
          data[idx + 2] = b > 255 ? 255 : b;
          data[idx + 3] = 255;
        }
      }

      silkCtx.putImageData(imgData, 0, 0);

      // Build smoothly warped cloth-billow glyph mask (and optional matching boundary stroke)
      warpedMaskCtx.clearRect(0, 0, width, height);
      const hasStroke = Boolean(strokeColor && strokeWidth > 0);
      if (hasStroke) warpedStrokeCtx.clearRect(0, 0, width, height);
      const sliceW = 2;
      const srcSliceW = sliceW * dpr;
      const srcH = maskCanvas.height;
      for (let x = 0; x < width; x += sliceW) {
        const u = x / Math.max(1, width);
        const cx = x + sliceW * 0.5;
        // Organic breeze cloth displacement
        let dy =
          Math.sin(u * 6.4 - t * 1.8 * wind) * 1.8 +
          Math.cos(u * 12.2 - t * 2.6 * wind) * 0.7;

        // Interactive pointer hover breath displacement
        if (interactive && ptr.active) {
          const dx = cx - ptr.x;
          const dyPtr = height * 0.5 - ptr.y;
          const d2 = dx * dx + dyPtr * dyPtr;
          const r2 = radius * radius;
          if (d2 < r2) {
            const f = 1 - d2 / r2;
            const s = f * f;
            dy += Math.sin(u * 18 - t * 5.2) * 5.2 * s * gustStrength;
            dy += Math.sign(dyPtr || 1) * -3.5 * s * gustStrength;
          }
        }

        // Click gust radial wave puff
        for (let g = 0; g < gusts.length; g++) {
          const gu = gusts[g];
          const age = (now - gu.t) / 1000;
          const d = Math.hypot(cx - gu.x, height * 0.5 - gu.y);
          const band = d - age * 220;
          const env = Math.exp(-(band * band) / 1500) * Math.exp(-age * 2.0);
          dy += Math.sin(band * 0.14) * env * 9.5;
        }

        warpedMaskCtx.drawImage(
          maskCanvas,
          x * dpr,
          0,
          srcSliceW,
          srcH,
          x,
          dy,
          sliceW,
          height
        );

        if (hasStroke) {
          warpedStrokeCtx.drawImage(
            strokeCanvas,
            x * dpr,
            0,
            srcSliceW,
            srcH,
            x,
            dy,
            sliceW,
            height
          );
        }
      }

      // Composite 100% opaque matte cloth shading inside the waving typography mask
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      if (introProgress < 1) {
        const eased = 1 - Math.pow(1 - introProgress, 3);
        ctx.beginPath();
        ctx.rect(0, 0, width * eased, height);
        ctx.clip();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(silkCanvas, 0, 0, width, height);

      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(warpedMaskCanvas, 0, 0, width, height);

      if (hasStroke) {
        // Crisp waving outer boundary tucked cleanly behind the orange fill
        ctx.globalCompositeOperation = 'destination-over';
        ctx.drawImage(warpedStrokeCanvas, 0, 0, width, height);
      }
      ctx.restore();

      // Gentle cursor velocity decay
      ptr.vx *= 0.85;
      ptr.vy *= 0.85;

      if (!reduced) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [text, c0, c1, sheen, gloss, iridescence, depth, lightAngle, wind, flow, gustStrength, interactive, clickGust, introDuration, fontSize, fontWeight, fontFamily, letterSpacing, strokeColor, strokeWidth, liquidGlass]);

  return (
    <span
      className={`relative block w-full select-none ${className}`}
      style={{ height: Math.round(fontSize * 1.24), ...style }}
      role="img"
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block h-full w-full cursor-pointer" />
    </span>
  );
}
