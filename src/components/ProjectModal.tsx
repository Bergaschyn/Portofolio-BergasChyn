import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info, X } from 'lucide-react';
import { profile, projectNote, type SelectedProject } from '../lib/data';
import { cn } from '../lib/cn';
import { BrowserFrame, Wireframe } from './Wireframe';
import { GithubIcon } from './GithubIcon';

const toneText: Record<string, string> = {
  orange: 'text-accent',
  teal: 'text-teal',
  blue: 'text-blue',
};

type ProjectModalProps = {
  item: SelectedProject | null;
  onClose: () => void;
};

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Tutup detail proyek"
            onClick={onClose}
            className="absolute inset-0 bg-ink/65 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-paper shadow-2xl sm:rounded-3xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-paper/90 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-paper"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="border-b border-line bg-paper-deep/60 p-5 md:border-b-0 md:border-r">
                <BrowserFrame label={`desain/${item.project.code.toLowerCase()}`}>
                  <Wireframe variant={item.project.variant} tone={item.group.tone} />
                </BrowserFrame>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Pratinjau arah desain — bukan tangkapan layar final
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {item.project.code}
                  </span>
                  <span className={cn('font-mono text-[10px] uppercase tracking-[0.18em]', toneText[item.group.tone])}>
                    {item.group.label}
                  </span>
                </div>
                <h3 id="project-modal-title" className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                  {item.project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-soft">{item.group.name}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{item.project.description}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft/40 p-4">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    {projectNote}
                  </p>
                </div>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  Lihat di GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
