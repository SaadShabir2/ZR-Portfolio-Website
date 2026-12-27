import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Box,
  Building2,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Home,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CONTACT_INFO,
  EDUCATION,
  EXPERIENCES,
  FEATURED_AWARD,
  NAV_LINKS,
  PHILOSOPHY_ITEMS,
  SERVICES,
  SKILL_GROUPS,
  STATS,
  TICKER_ITEMS,
} from './data/portfolio';
import ThreeIntro from './components/ThreeIntro';
import MeshLettering from './components/MeshLettering';
import ProjectSection from './components/ProjectSection';
import ContactSection from './components/ContactSection';
import {
  BorderBeamCard,
  KINETIC_EASE,
  ScrollProgress,
  SpotlightCard,
  StatRingCard,
  TickerBanner,
} from './components/UiPrimitives';

const SILK_COLORS = ['#13867F', '#F7B267'];

const SERVICE_ICONS = {
  Home,
  Building2,
  Box,
  LayoutGrid,
  Sparkles,
  ClipboardList,
};

function shouldShowIntro() {
  try {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return true;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [showFloatPill, setShowFloatPill] = useState(false);
  const [preselectedSubject, setPreselectedSubject] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setShowFloatPill(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const request3DConcept = () => {
    setPreselectedSubject('3D Rendering & Architectural Visualization');
    setMenuOpen(false);
  };

  useEffect(() => {
    if (showIntro) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [showIntro]);

  useEffect(() => {
    const ids = ['projects', 'about', 'services', 'experience', 'certifications', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-neutral-950">
      <AnimatePresence>
        {showIntro && <ThreeIntro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* Sticky Dark Night Header for Christmas Santa & Snow Bar */}
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-[#0a0a0a]/95 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1140px] items-center justify-between px-5 py-3 md:px-6"
        >
          <a href="#top" className="whitespace-nowrap text-xl font-extrabold tracking-tight text-white">
            Zainab Rafiqi
          </a>

          {/* Desktop Nav */}
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-0 -bottom-1.5 h-[2px] rounded-full bg-[#ff4d00]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="#contact"
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  activeSection === '#contact'
                    ? 'bg-[#ff4d00] text-white shadow-lg shadow-[#ff4d00]/30'
                    : 'bg-white text-neutral-950 hover:-translate-y-0.5 hover:bg-neutral-200'
                }`}
              >
                Design Your Space
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-700 text-white md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: KINETIC_EASE }}
              className="overflow-hidden border-t border-neutral-800 bg-[#0a0a0a] px-5 md:hidden"
            >
              <div className="flex flex-col gap-1 py-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className="block rounded-lg px-2 py-2.5 text-sm font-semibold text-neutral-300 hover:bg-neutral-900 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href="#contact"
                    onClick={handleNavClick}
                    className="block rounded-lg bg-[#ff4d00] py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Design Your Space
                  </a>
                </li>
              </div>
            </motion.ul>
          )}
        </AnimatePresence>

        <ScrollProgress />
      </header>

      <main>
        {/* Hero Section — crisp white canvas with subtle architectural dot texture & hairline divider */}
        <section className="relative overflow-hidden border-b border-neutral-200/80 bg-white px-5 pb-16 pt-16 text-center md:pb-20 md:pt-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.45]"
            style={{
              backgroundImage: 'radial-gradient(rgba(15,23,42,0.09) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/90 to-transparent"
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-bold text-neutral-900 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#ff4d00] live-dot-pulse" aria-hidden="true" />
              Senior Interior Designer &bull; Performance Champion
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: KINETIC_EASE }}
              className="mx-auto mb-3 max-w-2xl"
            >
              <span className="sr-only">Zainab Rafiqi</span>
              <MeshLettering
                text="Zainab Rafiqi"
                colors={SILK_COLORS}
                sheen={1.1}
                gloss={0.45}
                iridescence={0.9}
                depth={0.5}
                lightAngle={-35}
                wind={1.0}
                flow={1.0}
                gustStrength={1.0}
                fontSize={62}
                fontWeight={800}
                letterSpacing={-0.01}
                intro={!showIntro}
                introDuration={1.8}
                className="mx-auto"
              />
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: KINETIC_EASE }}
              className="mb-2.5 text-lg font-semibold text-neutral-500 md:text-xl"
            >
              Senior Interior Designer &bull; Spacewood, Mohali
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: KINETIC_EASE }}
              className="mb-9 text-base text-neutral-500 md:text-lg"
            >
              Spaces shaped with precision, warmth, and intent &mdash; designed in India for clients worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: KINETIC_EASE }}
              className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <a
                href="#contact"
                className="rounded-lg bg-neutral-950 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-neutral-800"
              >
                Design Your Space
              </a>
              <a
                href="#contact"
                onClick={request3DConcept}
                className="rounded-lg border border-neutral-300 bg-white px-7 py-3 text-sm font-semibold text-neutral-950 transition hover:-translate-y-0.5 hover:border-[#ff4d00] hover:text-[#ff4d00]"
              >
                Request a 3D Concept
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-7 text-xs font-semibold tracking-wide text-neutral-500"
            >
              {CONTACT_INFO.location} &bull; {CONTACT_INFO.locationSub}
            </motion.p>
          </div>
        </section>

        {/* Work FIRST — Featured Projects right below Hero */}
        <ProjectSection />

        {/* Philosophy & Stats Section */}
        <section id="about" className="bg-[#0a0a0a] py-20 text-white md:py-24">
          <div className="mx-auto max-w-[1140px] px-5 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
            >
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
                My Approach
              </p>
              <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                Design Philosophy
              </h2>
              <p className="max-w-2xl text-neutral-400">
                Function gives a room its backbone. Taste gives it soul. Every project is built to look timeless on day one and feel effortless years later.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PHILOSOPHY_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: KINETIC_EASE }}
                >
                  <SpotlightCard className="h-full rounded-2xl border border-neutral-800 bg-[#141414] p-8 transition-transform duration-300 hover:-translate-y-1 hover:border-[#ff4d00]/60">
                    <span className="mb-4 block text-2xl font-extrabold text-[#ff4d00]">
                      {item.num}
                    </span>
                    <h3 className="mb-3 text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-neutral-400">{item.description}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STATS.map((stat) => (
                <StatRingCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </section>

        {/* Seamless Ticker */}
        <TickerBanner items={TICKER_ITEMS} />

        {/* Services Section */}
        <section id="services" className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1140px] px-5 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
            >
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
                My Expertise
              </p>
              <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-neutral-950 md:text-4xl">
                What I Do
              </h2>
              <p className="max-w-2xl text-neutral-500">
                Comprehensive design solutions tailored to luxury residential and high-end commercial spaces worldwide.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.icon] || Home;
                return (
                  <motion.div
                    key={service.num}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: (idx % 3) * 0.07, ease: KINETIC_EASE }}
                  >
                    <SpotlightCard
                      className="h-full rounded-2xl border border-neutral-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
                      spotlightColor="rgba(255, 77, 0, 0.08)"
                    >
                      <div className="mb-5 flex items-center justify-between">
                        <span className="text-lg font-extrabold text-neutral-400">
                          {service.num}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff4d00]/10 text-[#ff4d00]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="mb-2.5 text-lg font-bold text-neutral-950">
                        {service.title}
                      </h3>
                      <p className="mb-6 text-sm leading-relaxed text-neutral-500">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Compact Editorial Studio Journey (portfolio feel — not a dense CV list) */}
        <section id="experience" className="bg-[#FAFAFA] py-20 md:py-24">
          <div className="mx-auto max-w-[1140px] px-5 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
            >
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
                Studio Journey
              </p>
              <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-neutral-950 md:text-4xl">
                Studios &amp; Collaborations
              </h2>
              <p className="max-w-2xl text-neutral-500">
                Design practices and luxury studios where these projects came to life.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {EXPERIENCES.map((exp, idx) => {
                const Inner = (
                  <div className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4d00]/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#ff4d00]">
                            <span className="live-dot-pulse h-1.5 w-1.5 rounded-full bg-[#ff4d00]" aria-hidden="true" />
                            Current
                          </span>
                        )}
                        {exp.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-neutral-950 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            <Award className="h-2.5 w-2.5 text-[#ff4d00]" aria-hidden="true" />
                            {exp.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-extrabold tracking-tight text-neutral-950">
                        {exp.company}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#ff4d00]">
                        {exp.role}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-neutral-500">
                        {exp.area}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-neutral-200 pt-3 text-xs">
                      <span className="block font-bold text-neutral-900">{exp.city}</span>
                      <span className="text-neutral-500">{exp.period}</span>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={`${exp.company}-${exp.period}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: KINETIC_EASE }}
                    className="h-full"
                  >
                    {exp.current ? (
                      <BorderBeamCard className="h-full shadow-lg shadow-black/5">
                        {Inner}
                      </BorderBeamCard>
                    ) : (
                      <div className="h-full rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-400">
                        {Inner}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Compact Education Bar */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: KINETIC_EASE }}
              className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-6 py-4"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff4d00]/10 text-[#ff4d00]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400">
                    Education
                  </span>
                  <h3 className="text-sm font-bold text-neutral-950">{EDUCATION.degree}</h3>
                  <p className="text-xs text-neutral-500">{EDUCATION.institution}</p>
                </div>
              </div>
              <span className="rounded-full border border-neutral-200 bg-[#FAFAFA] px-3.5 py-1 text-xs font-bold tabular-nums text-neutral-700">
                {EDUCATION.period}
              </span>
            </motion.div>
          </div>
        </section>

        {/* Certifications & Skills */}
        <section id="certifications" className="bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1140px] px-5 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
            >
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
                Credentials
              </p>
              <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-neutral-950 md:text-4xl">
                Certifications &amp; Expertise
              </h2>
              <p className="max-w-2xl text-neutral-500">
                Senior-level qualifications and specialized software proficiencies.
              </p>
            </motion.div>

            {/* Featured Award: Livspace NXT Performance Champion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
              className="mt-12 rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-7 text-white md:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4d00]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ff4d00]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {FEATURED_AWARD.kind}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                    {FEATURED_AWARD.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#ff4d00]">{FEATURED_AWARD.issuer}</p>
                </div>
                {FEATURED_AWARD.postUrl && (
                  <a
                    href={FEATURED_AWARD.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:-translate-y-0.5 hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-white"
                  >
                    <span>View Post</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-300">
                {FEATURED_AWARD.description}
              </p>
              <p className="mt-4 border-t border-neutral-800 pt-4 text-xs font-medium text-neutral-400">
                Presented by {FEATURED_AWARD.signatories}
              </p>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: KINETIC_EASE }}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
                >
                  <span className="inline-block rounded bg-[#ff4d00]/10 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-[#ff4d00]">
                    {cert.tag}
                  </span>
                  <h3 className="mt-3 mb-1.5 text-base font-bold text-neutral-950">{cert.title}</h3>
                  <p className="text-xs leading-relaxed text-neutral-500">{cert.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: KINETIC_EASE }}
              className="mt-14 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 md:p-9"
            >
              <h3 className="mb-6 text-lg font-bold text-neutral-950">Technical Skills</h3>
              <div className="space-y-5">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label} className="flex flex-col gap-2.5 md:flex-row md:items-start md:gap-8">
                    <span className="text-sm font-bold text-neutral-950 md:w-44 md:shrink-0 md:pt-1.5">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {group.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection
          preselectedSubject={preselectedSubject}
          onClearPreselect={() => setPreselectedSubject('')}
        />
      </main>

      {/* Floating Open-for-Projects Pill */}
      <AnimatePresence>
        {showFloatPill && !showIntro && activeSection !== '#contact' && (
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.28, ease: KINETIC_EASE }}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-[#0a0a0a]/95 px-4 py-2.5 text-xs font-bold text-white shadow-xl backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#ff4d00]"
          >
            <span className="h-2 w-2 rounded-full bg-[#ff4d00] live-dot-pulse" aria-hidden="true" />
            <span>Open for Projects</span>
          </motion.a>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-[#050505] pb-8 pt-16 text-neutral-400">
        <div className="mx-auto max-w-[1140px] px-5 md:px-6">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <a href="#top" className="text-xl font-extrabold tracking-tight text-white">
                Zainab Rafiqi
              </a>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Designing timeless, functional, and immersive spaces that bring vision to reality.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold text-white">Quick Navigation</h4>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold text-white">Connect</h4>
              <p className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-[#ff4d00]" aria-hidden="true" />
                {CONTACT_INFO.location}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-[#ff4d00]" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="underline decoration-white/25 underline-offset-4 transition hover:text-white hover:decoration-[#ff4d00]"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-6 text-center text-xs text-neutral-500">
            &copy; 2026 Zainab Rafiqi. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
