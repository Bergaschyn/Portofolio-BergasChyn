import { Wrench } from 'lucide-react';
import { skills, tools } from '../lib/data';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { cn } from '../lib/cn';

export function Skills() {
  return (
    <section id="keahlian" className="scroll-mt-24 border-y border-line bg-paper-deep/55 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Keahlian"
          title="Yang saya bawa ke meja kerja."
          aside="Kombinasi kemampuan teknis dan cara kerja yang terbiasa dengan detail, komunikasi, dan tanggung jawab."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Reveal
                key={skill.title}
                delay={index * 0.05}
                className={cn(skill.size === 'large' && 'lg:col-span-2')}
              >
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_20px_45px_-30px_rgba(20,23,28,0.45)]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-paper">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{skill.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{skill.description}</p>
                  {skill.chips ? (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {skill.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-ink/10 bg-white/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.1} className="lg:col-span-2">
            <article className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-ink p-6 text-paper sm:p-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-paper">
                    <Wrench className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">07</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">Perangkat &amp; Teknologi</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/65">
                  Alat yang digunakan dalam proses belajar, merancang, dan membangun website.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-paper/20 px-3.5 py-1.5 text-xs font-medium text-paper/85 transition-colors hover:border-accent-light hover:text-paper"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
