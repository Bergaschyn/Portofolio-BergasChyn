import { ArrowUpRight, MapPin } from 'lucide-react';
import { aboutFacts, profile } from '../lib/data';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="tentang" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="Tentang"
          title="Belajar, membangun, dan membagikan."
          aside="Mahasiswa Informatika yang menikmati proses mengubah kebutuhan menjadi website yang berguna."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-ink-soft">
              Saya {profile.name}, mahasiswa S1 Informatika semester 7 di Universitas Singaperbangsa Karawang.
              Sehari-hari saya dekat dengan dua hal: membangun website yang rapi dan mudah dipakai, serta membantu
              orang lain menyelesaikan masalah teknis.
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Pengalaman di SMKS Widya Nusantara mengajarkan saya bahwa website sekolah bukan sekadar tampilan — ia
              adalah pintu informasi untuk siswa, guru, dan orang tua. Di sana saya mengembangkan dan memelihara
              website sekolah sekaligus mengajar Informatika.
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Di luar kode, saya aktif di Himpunan Mahasiswa Informatika: memimpin kegiatan, merangkul relasi, dan
              belajar bahwa komunikasi yang baik sama pentingnya dengan solusi teknis.
            </p>

            <blockquote className="mt-8 border-l-2 border-accent pl-5 font-display text-[1.35rem] font-medium leading-snug tracking-tight text-ink">
              “Website yang baik terasa seperti ruang yang rapi: mudah dipahami, nyaman dipakai, dan membuat orang
              ingin kembali.”
            </blockquote>

            <dl className="mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {aboutFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink">
                    {'href' in fact && fact.href ? (
                      <a
                        href={fact.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                      >
                        {fact.value}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -right-3 -top-3 h-24 w-24 rounded-full border border-accent/40" aria-hidden="true" />
              <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-full bg-accent-soft" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-paper-deep shadow-[0_24px_60px_-35px_rgba(20,23,28,0.5)]">
                <img
                  src="/images/workspace-bright.jpg"
                  alt="Meja kerja minimalis dengan laptop dan tanaman hias"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent p-5 pt-16">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/65">Workspace</p>
                    <p className="mt-1 font-display text-lg font-semibold text-paper">Belajar dengan membuat</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-paper">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="absolute -left-5 top-8 rounded-xl border border-ink/10 bg-paper px-4 py-3 shadow-lg">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Basis</p>
                <p className="mt-1 text-sm font-semibold text-ink">Rawalumbu, Kota Bekasi</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
