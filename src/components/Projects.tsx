import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import {
  profile,
  projectGroups,
  projectNote,
  type Project,
  type ProjectGroup,
  type SelectedProject,
  type Tone,
} from '../lib/data';
import { cn } from '../lib/cn';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { GithubIcon } from './GithubIcon';
import { BrowserFrame, Wireframe } from './Wireframe';
import { ProjectModal } from './ProjectModal';

const filters = [
  { id: 'semua', label: 'Semua' },
  { id: 'smk', label: 'Website Sekolah' },
  { id: 'griya', label: 'Griya Family 4' },
  { id: 'granada', label: 'Granada Living Kost' },
] as const;

type FilterId = (typeof filters)[number]['id'];

const toneChip: Record<Tone, string> = {
  orange: 'bg-accent-soft text-accent-deep',
  teal: 'bg-teal-soft text-teal',
  blue: 'bg-blue-soft text-blue',
};

type ProjectCardProps = {
  project: Project;
  group: ProjectGroup;
  onOpen: (project: Project, group: ProjectGroup) => void;
  wide?: boolean;
  className?: string;
};

function ProjectCardBody({ project, group, onOpen }: ProjectCardProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{project.code}</span>
        <span className={cn('rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em]', toneChip[group.tone])}>
          {group.label}
        </span>
      </div>
      <h4 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">{project.title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-ink/10 bg-white/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <button
          type="button"
          onClick={() => onOpen(project, group)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          Lihat detail
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`GitHub untuk ${project.code}`}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink-soft transition-colors hover:border-ink hover:text-ink"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
      </div>
    </>
  );
}

function ProjectCard({ project, group, onOpen, wide = false, className }: ProjectCardProps) {
  if (wide) {
    return (
      <article
        className={cn(
          'group grid overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-300 hover:border-ink/30 hover:shadow-[0_22px_45px_-30px_rgba(20,23,28,0.45)] md:grid-cols-[1.15fr_0.85fr]',
          className,
        )}
      >
        <div className="p-3 md:p-4">
          <BrowserFrame label={`desain/${project.code.toLowerCase()}`}>
            <Wireframe variant={project.variant} tone={group.tone} />
          </BrowserFrame>
        </div>
        <div className="flex flex-col justify-center p-6 md:p-8">
          <ProjectCardBody project={project} group={group} onOpen={onOpen} />
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_22px_45px_-30px_rgba(20,23,28,0.45)]',
        className,
      )}
    >
      <div className="p-3 pb-0">
        <BrowserFrame label={`desain/${project.code.toLowerCase()}`}>
          <Wireframe variant={project.variant} tone={group.tone} />
        </BrowserFrame>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <ProjectCardBody project={project} group={group} onOpen={onOpen} />
      </div>
    </article>
  );
}

function ProjectGroupBlock({
  group,
  onOpen,
}: {
  group: ProjectGroup;
  onOpen: (project: Project, group: ProjectGroup) => void;
}) {
  const isSingle = group.projects.length === 1;

  return (
    <Reveal>
      <div className="grid gap-5 rounded-3xl border border-line bg-white/45 p-4 sm:p-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="group relative overflow-hidden rounded-2xl">
          <img
            src={group.image}
            alt={group.imageAlt}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent" aria-hidden="true" />
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink backdrop-blur-sm">
            {group.index} · {group.label}
          </span>
          <span className="absolute bottom-4 left-4 font-display text-lg font-semibold text-paper">
            {group.projects.length} proyek desain
          </span>
        </div>
        <div className="p-3 sm:p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{group.label}</p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{group.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">{group.description}</p>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
          >
            <GithubIcon className="h-4 w-4" />
            Lihat di GitHub
          </a>
        </div>
      </div>

      <div className={cn('mt-6 grid gap-5', !isSingle && (group.id === 'smk' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'))}>
        {group.projects.map((project, index) => (
          <ProjectCard
            key={project.code}
            project={project}
            group={group}
            onOpen={onOpen}
            wide={isSingle}
            className={group.id === 'smk' && index === 0 ? 'sm:col-span-2' : undefined}
          />
        ))}
      </div>
    </Reveal>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterId>('semua');
  const [selected, setSelected] = useState<SelectedProject | null>(null);

  const closeModal = useCallback(() => setSelected(null), []);
  const openProject = useCallback((project: Project, group: ProjectGroup) => {
    setSelected({ project, group });
  }, []);

  const visibleGroups =
    filter === 'semua' ? projectGroups : projectGroups.filter((group) => group.id === filter);

  return (
    <section id="proyek" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="Proyek"
          title="Delapan alternatif desain untuk tiga website."
          aside="Proyek dibuat sebagai latihan dan pekerjaan nyata, dari website sekolah hingga website properti dan kost."
        />

        <Reveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter proyek">
            {filters.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line bg-paper text-ink-soft hover:border-ink hover:text-ink',
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 space-y-16 md:mt-12 md:space-y-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-16 md:space-y-20"
            >
              {visibleGroups.map((group) => (
                <ProjectGroupBlock key={group.id} group={group} onOpen={openProject} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.05} className="mt-10">
          <div className="flex flex-col gap-3 rounded-2xl border border-accent/25 bg-accent-soft/45 p-5 sm:flex-row sm:items-start sm:gap-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-paper">
              <Info className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Catatan demo proyek</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{projectNote}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <ProjectModal item={selected} onClose={closeModal} />
    </section>
  );
}
