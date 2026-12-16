import { experiences, organizations } from '../lib/data';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const softSkills = ['Kepemimpinan', 'Komunikasi', 'Kerja sama tim', 'Problem solving'];

export function Experience() {
  return (
    <section id="pengalaman" className="scroll-mt-24 bg-ink text-paper">
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading
            dark
            index="04"
            label="Pengalaman"
            title="Dari ruang kelas ke ruang produksi."
            aside="Pengalaman kerja, pengajaran, dan organisasi yang membentuk cara saya bekerja."
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <ol className="relative">
                <span className="absolute bottom-4 left-[7px] top-2 w-px bg-paper/15" aria-hidden="true" />
                {experiences.map((experience) => (
                  <li key={experience.company} className="relative pb-10 pl-10 last:pb-0">
                    <span
                      className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent-light bg-ink"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-light">
                      {experience.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-paper">
                      {experience.role}
                    </h3>
                    <p className="mt-1 text-sm text-paper/65">{experience.company}</p>
                    <ul className="mt-4 space-y-2.5">
                      {experience.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-paper/75">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-2xl border border-paper/15 bg-paper/[0.04] p-6 sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent-light">Organisasi</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-paper">
                  Belajar memimpin di luar kelas
                </h3>
                <div className="mt-6 space-y-5">
                  {organizations.map((organization) => (
                    <div key={organization.organization} className="border-l border-paper/15 pl-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">
                        {organization.role}
                      </p>
                      <p className="mt-1 font-semibold text-paper">{organization.organization}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-paper/65">{organization.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-paper/15 pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-paper/55">Cara kerja</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {softSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-paper/15 px-3 py-1.5 text-xs font-medium text-paper/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
