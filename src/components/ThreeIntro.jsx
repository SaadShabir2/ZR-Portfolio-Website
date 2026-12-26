import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { WanderLoader } from './UiPrimitives';

const EASE = [0.16, 1, 0.3, 1];
const Z_REST = 'ainab'.split('');
const R_REST = 'afiqi'.split('');
const INTRO_DURATION_MS = 4600;

export default function ThreeIntro({ onComplete }) {
  const containerRef = useRef(null);
  const zLetterRefs = useRef([]);
  const [zWidths, setZWidths] = useState([0, 0, 0, 0, 0]);

  // 'hi' -> 'wings' -> 'writeZ' -> 'writeR'
  const [stage, setStage] = useState('hi');
  const [zCount, setZCount] = useState(0); // 0..5 letters written: a, i, n, a, b
  const [rCount, setRCount] = useState(0); // 0..5 letters written: a, f, i, q, i
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  // Smooth rAF-synced loading percentage (0 -> 100%)
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const pct = Math.min(((now - start) / INTRO_DURATION_MS) * 100, 100);
      setProgress(pct);
      if (pct < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const measureZ = () => {
    const widths = Z_REST.map((_, i) => {
      const el = zLetterRefs.current[i];
      return el ? el.getBoundingClientRect().width : 0;
    });
    setZWidths(widths);
  };

  useEffect(() => {
    measureZ();
    window.addEventListener('resize', measureZ, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureZ).catch(() => {});
    }
    return () => window.removeEventListener('resize', measureZ);
  }, []);

  const handleDismiss = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      onComplete?.();
    }, 750);
  };

  useEffect(() => {
    const timers = [];
    const schedule = (fn, ms) => {
      timers.push(window.setTimeout(fn, ms));
    };

    // 1. Hi there● rises, "I am an Interior Designer" & Z ● R wings arrive
    schedule(() => setStage('wings'), 950);

    // 2. Z and R start writing their remaining letters TOGETHER at the exact same pace
    const writeStart = 1850;
    const stepMs = 300;
    schedule(() => {
      measureZ();
      setStage('write');
    }, writeStart);

    Z_REST.forEach((_, idx) => {
      schedule(() => {
        setZCount(idx + 1);
        setRCount(idx + 1);
      }, writeStart + 90 + idx * stepMs);
    });

    // 3. Calm hold on complete name, then dissolve seamlessly into Hero
    schedule(handleDismiss, INTRO_DURATION_MS);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;
    let disposed = false;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfafafa, 0.085);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 8.2);

    const structure = new THREE.Group();
    scene.add(structure);

    const outerGeo = new THREE.BoxGeometry(3.2, 3.2, 3.2);
    const outerEdges = new THREE.EdgesGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x0a0a0a,
      transparent: true,
      opacity: 0.14,
    });
    const outerCube = new THREE.LineSegments(outerEdges, outerMat);
    structure.add(outerCube);

    const innerGeo = new THREE.BoxGeometry(1.9, 1.9, 1.9);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xff4d00,
      transparent: true,
      opacity: 0.34,
    });
    const innerCube = new THREE.LineSegments(innerEdges, innerMat);
    innerCube.rotation.set(Math.PI / 6, Math.PI / 4, 0);
    structure.add(innerCube);

    const gridHelper = new THREE.GridHelper(28, 28, 0xd4d4d4, 0xe5e5e5);
    gridHelper.position.y = -2.4;
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.55;
      });
    } else {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.55;
    }
    scene.add(gridHelper);

    const particleCount = 65;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xff4d00,
      size: 0.045,
      transparent: true,
      opacity: 0.3,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const onResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const clock = new THREE.Clock();
    const animate = () => {
      if (disposed) return;
      const t = clock.getElapsedTime();

      outerCube.rotation.y = t * 0.28;
      outerCube.rotation.x = Math.sin(t * 0.35) * 0.14 - 0.24;

      innerCube.rotation.y = -t * 0.44;
      innerCube.rotation.z = t * 0.18;

      particles.rotation.y = t * 0.025;
      gridHelper.position.z = (t * 0.32) % 1;

      camera.position.z = 8.2 - Math.min(t * 0.22, 1.3);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      outerGeo.dispose();
      outerEdges.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerEdges.dispose();
      innerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const wingsActive = stage === 'wings' || stage === 'write';
  const rVibrating = false;

  // Exact pixel offset remaining to the right of the currently written letters in "Zainab"
  // So Z shifts LEFT by ONLY the exact width of each newly written letter!
  const remainingZShift = zWidths
    .slice(zCount)
    .reduce((sum, w) => sum + w, 0);

  return (
    <motion.div
      id="intro-3d"
      role="dialog"
      aria-label="Portfolio Introduction"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.035 : 1 }}
      transition={{ duration: 0.75, ease: EASE }}
      className="fixed inset-0 z-[3000] flex items-center justify-center overflow-hidden bg-[#FAFAFA]"
    >
      {/* Subtle Three.js blueprint wireframe layer */}
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: wingsActive ? 1 : 0 }}
        transition={{ duration: 1.2, ease: EASE }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Soft Swiss vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.65)_0%,rgba(250,250,250,0.1)_55%,rgba(241,245,249,0.55)_100%)]"
      />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-4 text-center text-neutral-950">
        <div className="relative flex h-[260px] w-full flex-col items-center justify-center">
          {/* 1. "Hi there●" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: -10 }}
            animate={{
              opacity: 1,
              scale: wingsActive ? 0.72 : 1,
              y: wingsActive ? -88 : -10,
            }}
            transition={{ duration: 0.85, ease: EASE }}
            className="absolute flex items-baseline justify-center gap-2"
          >
            <span className="text-5xl font-extrabold leading-none tracking-tight text-neutral-950 sm:text-6xl">
              Hi there
            </span>
            <span className="relative inline-flex h-4 w-4 items-center justify-center" aria-hidden="true">
              <motion.span
                className="absolute -inset-2 rounded-full border border-[#ff4d00]/80"
                initial={{ scale: 0.35, opacity: 0.9 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: EASE }}
              />
              <motion.span
                className="h-3.5 w-3.5 rounded-full bg-[#ff4d00] shadow-[0_0_20px_rgba(255,77,0,0.55)]"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              />
            </span>
          </motion.div>

          {/* 2. Subtitle directly below "Hi there●" */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: wingsActive ? 1 : 0,
              y: wingsActive ? -38 : 20,
            }}
            transition={{ duration: 0.8, delay: wingsActive ? 0.1 : 0, ease: EASE }}
            className="absolute text-sm font-semibold tracking-wide text-neutral-500 sm:text-base"
          >
            I am an Interior Designer
          </motion.p>

          {/* 3. Pinned-center Name Line */}
          <div className="relative mt-20 flex h-24 w-full items-center justify-center sm:mt-24">
            {/* Pinned center orange guiding dot */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0 }}
              animate={wingsActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff4d00] shadow-[0_0_16px_rgba(255,77,0,0.55)] sm:h-3 sm:w-3"
            />

            {/* LEFT WING: Z + ainab — whole group slides left EXACTLY one letter width per step */}
            <div className="pointer-events-none absolute right-[calc(50%+16px)] flex items-baseline whitespace-nowrap sm:right-[calc(50%+24px)]">
              <motion.span
                initial={{ opacity: 0, x: -120, rotate: -10 }}
                animate={
                  wingsActive
                    ? { opacity: 1, x: 0, rotate: 0 }
                    : { opacity: 0, x: -120, rotate: -10 }
                }
                transition={{ duration: 0.9, ease: EASE }}
                className="flex items-baseline"
              >
                <motion.span
                  animate={{ x: remainingZShift }}
                  transition={{ duration: 0.44, ease: EASE }}
                  className="flex items-baseline will-change-transform"
                >
                  <span className="inline-block text-4xl font-extrabold leading-none tracking-tight text-neutral-950 sm:text-7xl">
                    Z
                  </span>
                  <span className="inline-flex">
                    {Z_REST.map((ch, idx) => {
                      const shown = idx < zCount;
                      return (
                        <motion.span
                          key={`z-${idx}`}
                          ref={(el) => {
                            zLetterRefs.current[idx] = el;
                          }}
                          initial={{
                            opacity: 0,
                            clipPath: 'inset(0% 100% 0% 0%)',
                            y: 7,
                            rotate: -4,
                            scaleY: 0.85,
                          }}
                          animate={
                            shown
                              ? {
                                  opacity: 1,
                                  clipPath: 'inset(0% 0% 0% 0%)',
                                  y: 0,
                                  rotate: 0,
                                  scaleY: 1,
                                }
                              : {
                                  opacity: 0,
                                  clipPath: 'inset(0% 100% 0% 0%)',
                                  y: 7,
                                  rotate: -4,
                                  scaleY: 0.85,
                                }
                          }
                          transition={{ duration: 0.44, ease: EASE }}
                          className="inline-block origin-bottom-left text-4xl font-extrabold leading-none tracking-tight text-neutral-950 sm:text-7xl"
                        >
                          {ch}
                        </motion.span>
                      );
                    })}
                  </span>
                </motion.span>
              </motion.span>
            </div>

            {/* RIGHT WING: R vibrates while Zainab writes, then writes afiqi with pen-stroke animation */}
            <div className="pointer-events-none absolute left-[calc(50%+16px)] flex items-baseline whitespace-nowrap sm:left-[calc(50%+24px)]">
              <motion.span
                initial={{ opacity: 0, x: 120, rotate: 10 }}
                animate={
                  wingsActive
                    ? { opacity: 1, x: 0, rotate: 0 }
                    : { opacity: 0, x: 120, rotate: 10 }
                }
                transition={{ duration: 0.9, ease: EASE }}
                className="flex items-baseline"
              >
                <motion.span
                  animate={
                    rVibrating
                      ? {
                          x: [0, -2.5, 2.5, -2.5, 2.5, -2, 2, -1.5, 1.5, -1, 1, 0],
                          rotate: [0, -1.8, 1.8, -1.6, 1.6, -1.2, 1.2, -0.8, 0.8, 0],
                        }
                      : { x: 0, rotate: 0 }
                  }
                  transition={
                    rVibrating
                      ? { duration: 1.1, ease: 'easeInOut', repeat: Infinity }
                      : { duration: 0.25 }
                  }
                  className="inline-block will-change-transform text-4xl font-extrabold leading-none tracking-tight text-neutral-950 sm:text-7xl"
                >
                  R
                </motion.span>
                <span className="inline-flex">
                  {R_REST.map((ch, idx) => {
                    const shown = idx < rCount;
                    return (
                      <motion.span
                        key={`r-${idx}`}
                        initial={{
                          opacity: 0,
                          clipPath: 'inset(0% 100% 0% 0%)',
                          y: 7,
                          rotate: -4,
                          scaleY: 0.85,
                        }}
                        animate={
                          shown
                            ? {
                                opacity: 1,
                                clipPath: 'inset(0% 0% 0% 0%)',
                                y: 0,
                                rotate: 0,
                                scaleY: 1,
                              }
                            : {
                                opacity: 0,
                                clipPath: 'inset(0% 100% 0% 0%)',
                                y: 7,
                                rotate: -4,
                                scaleY: 0.85,
                              }
                        }
                        transition={{ duration: 0.44, ease: EASE }}
                        className="inline-block origin-bottom-left text-4xl font-extrabold leading-none tracking-tight text-neutral-950 sm:text-7xl"
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              </motion.span>
            </div>
          </div>
        </div>

        {/* Upgraded Animated Progress Bar + Spark Tip + Live % + Wander Cubes */}
        <div className="mt-7 flex w-56 flex-col items-center gap-3" aria-hidden="true">
          <div className="flex w-full items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
            <span>Loading Portfolio</span>
            <span className="tabular-nums text-[#ff4d00]">{Math.round(progress)}%</span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-neutral-200/90">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neutral-950 via-[#ff4d00] to-[#ff7a3d]"
              style={{ width: `${progress}%` }}
            />
            <span
              className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/80 to-transparent"
              style={{
                left: `calc(${progress}% - 20px)`,
                opacity: progress > 4 && progress < 99 ? 1 : 0,
              }}
            />
          </div>
          <div className="mt-1">
            <WanderLoader size="sm" label="Loading portfolio" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
