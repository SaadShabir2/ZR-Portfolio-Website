import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageOff, Images, Layers, X } from 'lucide-react';
import { PROJECT_FILTERS, PROJECT_STUDIOS, PROJECTS } from '../data/portfolio';
import { KINETIC_EASE, WanderLoader } from './UiPrimitives';

function ProjectCard({ project, onOpen }) {
  const [status, setStatus] = useState('loading');
  const imgRef = useRef(null);
  const slideCount = project.images?.length || 1;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, []);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: KINETIC_EASE }}
      tabIndex={0}
      role="button"
      aria-label={`Preview ${project.title} (${slideCount} ${slideCount === 1 ? 'sheet' : 'sheets'})`}
      onClick={() => status !== 'error' && onOpen(project)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && status !== 'error') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/10 focus-visible:border-[#ff4d00] focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        {status === 'loading' && (
          <div className="skeleton-shimmer absolute inset-0 z-10 flex items-center justify-center" aria-hidden="true">
            <WanderLoader size="md" label="Loading project photo" />
          </div>
        )}

        {status === 'error' ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-neutral-100 text-neutral-500">
            <ImageOff className="h-6 w-6" aria-hidden="true" />
            <span className="text-xs font-semibold">Preview unavailable</span>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={project.image}
            alt={project.alt}
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            className={`h-full w-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-[1.03] ${
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <span className="absolute right-3 top-3 z-20 rounded-md bg-neutral-950/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {project.categoryLabel}
        </span>

        {slideCount > 1 && (
          <span className="absolute bottom-2.5 left-3 z-20 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
            <Images className="h-3 w-3 text-[#ff4d00]" aria-hidden="true" />
            {slideCount}
          </span>
        )}
      </div>

      {/* Minimal Gallery Caption */}
      <div className="flex items-end justify-between gap-3 p-4">
        <div className="min-w-0">
          <span className="block truncate text-[10px] font-bold uppercase tracking-wider text-[#ff4d00]">
            {project.firm}
          </span>
          <h3 className="mt-0.5 truncate text-base font-bold tracking-tight text-neutral-950">
            {project.title}
          </h3>
        </div>
        <span className="shrink-0 text-xs font-bold tabular-nums text-neutral-400">
          {project.year}
        </span>
      </div>
    </motion.article>
  );
}

export default function ProjectSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeStudio, setActiveStudio] = useState('all');
  const [lightboxProject, setLightboxProject] = useState(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const closeBtnRef = useRef(null);

  const visibleProjects = PROJECTS.filter((p) => {
    const matchCategory = activeFilter === 'all' || p.category === activeFilter;
    const matchStudio = activeStudio === 'all' || p.studio === activeStudio;
    return matchCategory && matchStudio;
  });

  const resetFilters = () => {
    setActiveFilter('all');
    setActiveStudio('all');
  };

  const openProject = (project) => {
    setSlideIdx(0);
    setLightboxLoaded(false);
    setLightboxProject(project);
  };

  const slides = lightboxProject?.images?.length ? lightboxProject.images : [];
  const totalSlides = slides.length;
  const currentImg = slides[slideIdx] || lightboxProject?.image || '';

  const goPrev = () => {
    if (totalSlides <= 1) return;
    setLightboxLoaded(false);
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    if (totalSlides <= 1) return;
    setLightboxLoaded(false);
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    if (!lightboxProject) return undefined;
    document.body.classList.add('overflow-hidden');
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxProject(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxProject, totalSlides]);

  return (
    <section id="projects" className="bg-[#FAFAFA] py-16 md:py-22">
      <div className="mx-auto max-w-[1140px] px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: KINETIC_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
            Selected Work
          </p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-neutral-950 md:text-4xl">
            Featured Projects
          </h2>
          <p className="text-sm text-neutral-500 md:text-base">
            Curated residential and commercial spaces &mdash; filter by category or studio.
          </p>
        </motion.div>

        {/* Dual Filter Controls: Category + Studio */}
        <div className="mb-10 mt-8 space-y-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap justify-center gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-neutral-950"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-neutral-400">
              Studio:
            </span>
            {PROJECT_STUDIOS.map((studio) => {
              const isActive = activeStudio === studio.id;
              return (
                <button
                  key={studio.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveStudio(studio.id)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#ff4d00] text-white shadow-sm shadow-[#ff4d00]/25'
                      : 'border border-neutral-200 bg-white text-neutral-600 hover:border-[#ff4d00]/50 hover:text-neutral-950'
                  }`}
                >
                  {studio.label}
                </button>
              );
            })}
          </div>

          <p className="text-center text-xs font-medium tabular-nums text-neutral-500">
            Showing <strong className="text-neutral-900">{visibleProjects.length}</strong> of{' '}
            <strong className="text-neutral-900">{PROJECTS.length}</strong> real projects
          </p>
        </div>

        {/* Projects Grid */}
        {visibleProjects.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onOpen={openProject} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"
          >
            <Layers className="mx-auto mb-3 h-9 w-9 text-slate-400" aria-hidden="true" />
            <h3 className="mb-1 text-lg font-bold text-slate-900">
              No projects in this category yet
            </h3>
            <p className="mb-6 text-sm text-slate-500">
              New work is currently being curated. Explore all featured projects in the meantime.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
            >
              Clear Filters &amp; Show All
            </button>
          </motion.div>
        )}
      </div>

      {/* Multi-Image Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.target === e.currentTarget && setLightboxProject(null)}
            className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#0a0a0a]/95 p-4 backdrop-blur-sm md:p-6"
          >
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close project preview"
              onClick={() => setLightboxProject(null)}
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex w-full max-w-[1040px] items-center justify-center">
              {totalSlides > 1 && (
                <button
                  type="button"
                  aria-label="Previous sheet"
                  onClick={goPrev}
                  className="absolute left-1 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:bg-[#ff4d00] md:-left-14 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div className="relative flex min-h-[240px] w-full items-center justify-center">
                {!lightboxLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <WanderLoader size="md" label="Loading portfolio sheet" />
                  </div>
                )}
                <motion.img
                  key={currentImg}
                  src={currentImg}
                  alt={`${lightboxProject.title} – photo ${slideIdx + 1}`}
                  onLoad={() => setLightboxLoaded(true)}
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: lightboxLoaded ? 1 : 0 }}
                  transition={{ duration: 0.28, ease: KINETIC_EASE }}
                  className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                />
              </div>

              {totalSlides > 1 && (
                <button
                  type="button"
                  aria-label="Next sheet"
                  onClick={goNext}
                  className="absolute right-1 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:bg-[#ff4d00] md:-right-14 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="mt-4 max-w-2xl text-center">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff4d00]">
                {lightboxProject.firm} &bull; {lightboxProject.year}
                {totalSlides > 1 && ` • ${slideIdx + 1} / ${totalSlides}`}
              </p>
              <h3 id="lightbox-title" className="mt-1 text-lg font-bold text-white">
                {lightboxProject.title}
              </h3>
            </div>

            {/* Thumbnail Strip for multi-sheet projects */}
            {totalSlides > 1 && (
              <div className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto px-2 pb-1">
                {slides.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`View sheet ${idx + 1}`}
                    onClick={() => {
                      if (idx === slideIdx) return;
                      setLightboxLoaded(false);
                      setSlideIdx(idx);
                    }}
                    className={`h-11 w-16 shrink-0 overflow-hidden rounded-md border-2 transition cursor-pointer ${
                      idx === slideIdx
                        ? 'border-[#ff4d00] opacity-100'
                        : 'border-white/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
