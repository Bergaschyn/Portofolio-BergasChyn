import { Award, GraduationCap, Target } from 'lucide-react';
import { certification, education } from '../lib/data';
import { cn } from '../lib/cn';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="pendidikan" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Pendidikan & Sertifikasi"
          title="Belajar dengan tujuan."
          aside="Pendidikan formal menjadi fondasi, sertifikasi menambahkan alat, dan proyek menjadi tempat mempraktikkannya."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.school} delay={index * 0.08}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_20px_45px_-30px_rgba(20,23,28,0.4)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]',
                      item.current ? 'bg-accent text-paper' : 'bg-ink/5 text-ink-soft',
                    )}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{item.degree}</h3>
                <p className="mt-1 text-sm font-medium text-ink-soft">{item.school}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{item.period}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.note}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
          <Reveal>
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-accent/25 bg-accent-soft/50 p-6 sm:flex-row sm:items-start sm:gap-5 sm:p-7">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-paper">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-deep">
                  Sertifikasi · {certification.date}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">
                  {certification.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{certification.note}</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="flex h-full flex-col justify-between gap-4 rounded-2xl bg-ink p-6 text-paper sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-paper/10 text-accent-light">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">Fokus berikutnya</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/80">
                  Mencari kesempatan magang dan kolaborasi di bidang web development sambil menyelesaikan studi
                  sarjana.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
