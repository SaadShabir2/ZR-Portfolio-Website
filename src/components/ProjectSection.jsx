import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImageOff, Layers, X } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolio';
import { KINETIC_EASE } from './UiPrimitives';

function ProjectCard({ project, onOpen }) {
  const [status, setStatus] = useState('loading'); // 'loading' | 'loaded' | 'error'
  const imgRef = useRef(null);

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
      aria-label={`Preview ${project.title}`}
      onClick={() => status !== 'error' && onOpen(project)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && status !== 'error') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/10 focus-visible:border-[#ff4d00] focus-visible:outline-none"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-neutral-200">
        {status === 'loading' && (
          <div className="skeleton-shimmer absolute inset-0 z-10" aria-hidden="true" />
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
            width={800}
            height={533}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <span className="absolute right-3.5 top-3.5 z-20 rounded-md bg-neutral-950/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {project.categoryLabel}
        </span>
      </div>

      {/* Swiss 3-zone footer */}
      <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1 p-5">
        <h3 className="col-span-2 text-lg font-bold tracking-tight text-neutral-950">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-500">{project.subtitle}</p>
        <span className="text-xs font-bold tabular-nums text-neutral-500">{project.year}</span>
      </div>
    </motion.article>
  );
}

export default function ProjectSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxProject, setLightboxProject] = useState(null);
  const closeBtnRef = useRef(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!lightboxProject) return undefined;
    document.body.classList.add('overflow-hidden');
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxProject]);

  return (
    <section id="projects" className="bg-[#FAFAFA] py-20 md:py-24">
      <div className="mx-auto max-w-[1140px] px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: KINETIC_EASE }}
        >
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff4d00]">
            Portfolio
          </p>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-neutral-950 md:text-4xl">
            Featured Projects
          </h2>
          <p className="max-w-2xl text-neutral-500">
            A curated selection of senior-level interior architecture and design projects.
          </p>
        </motion.div>

        {/* Animated layoutId Filter Pills (21st.dev / Aceternity style) */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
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

        {/* Projects Grid */}
        {visibleProjects.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setLightboxProject}
                />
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
              onClick={() => setActiveFilter('all')}
              className="rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 cursor-pointer"
            >
              Show All Projects
            </button>
          </motion.div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.target === e.currentTarget && setLightboxProject(null)}
            className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#0a0a0a]/94 p-5 backdrop-blur-sm"
          >
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close project preview"
              onClick={() => setLightboxProject(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.img
              src={lightboxProject.image}
              alt={lightboxProject.alt}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: KINETIC_EASE }}
              className="max-h-[75vh] w-auto max-w-[min(92vw,960px)] rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 id="lightbox-title" className="text-lg font-bold text-white">
                {lightboxProject.title}
              </h3>
              <p className="mt-0.5 text-sm text-slate-300">
                {lightboxProject.subtitle} &bull; {lightboxProject.year}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
