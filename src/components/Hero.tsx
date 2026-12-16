import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { profile, stats } from '../lib/data';
import { GithubIcon } from './GithubIcon';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

function RotatingBadge() {
  return (
    <div className="relative grid h-32 w-32 place-items-center">
      <div className="absolute inset-0 rounded-full border border-ink/15 bg-paper/90 backdrop-blur-sm" />
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="hero-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-ink font-mono text-[6.6px] uppercase tracking-[0.14em]">
          <textPath href="#hero-circle">Terbuka untuk kolaborasi · Web · IT ·</textPath>
        </text>
      </svg>
      <ArrowUpRight className="relative h-5 w-5 text-accent" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-36">
      <div
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent-soft/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft"
          >
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Portofolio · 2026
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[clamp(2.6rem,7vw,5.3rem)] font-semibold leading-[0.95] tracking-[-0.035em]"
          >
            <span className="block whitespace-nowrap">Bergas Cahyo</span>
            <span className="block text-accent">Nuswantoro</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
          >
            <span className="rounded-full border border-line bg-white/50 px-3 py-1.5">S1 Informatika · Semester 7</span>
            <span className="rounded-full border border-line bg-white/50 px-3 py-1.5">Web Development</span>
            <span className="rounded-full border border-line bg-white/50 px-3 py-1.5">IT Support</span>
          </motion.div>

          <motion.p variants={item} className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            Mahasiswa{' '}
            <span className="font-medium text-ink">Universitas Singaperbangsa Karawang</span> yang senang
            membangun dan merawat website. Berpengalaman mengembangkan website sekolah, mengajar Informatika, serta
            menangani kebutuhan teknis sehari-hari.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent"
            >
              Lihat Proyek
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center rounded-full border border-ink/20 bg-white/40 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-white"
            >
              Hubungi Saya
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Bergas Cahyo Nuswantoro"
              className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {profile.shortLocation}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute -inset-3 rounded-[30px] border border-line" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-paper-deep shadow-[0_30px_70px_-35px_rgba(20,23,28,0.55)]">
            <img
              src="/images/hero-desk.webp"
              alt="Ilustrasi meja kerja pengembang web dengan laptop dan buku catatan"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent p-5 pt-20">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/70">Sedang belajar &amp; membangun</p>
              <p className="mt-1.5 font-display text-xl font-semibold text-paper">Semester 7 · S1 Informatika</p>
              <p className="mt-1 text-sm text-paper/75">Universitas Singaperbangsa Karawang</p>
            </div>
          </div>

          <div className="absolute -right-2 -top-7 hidden sm:block lg:-right-6">
            <RotatingBadge />
          </div>

          <div className="absolute -left-4 bottom-32 hidden rounded-xl border border-ink/10 bg-paper px-4 py-3 shadow-lg sm:block lg:-left-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Fokus hari ini</p>
            <p className="mt-1 text-sm font-semibold text-ink">Website &amp; IT Support</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
        className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-y-8 border-t border-line px-5 pt-8 sm:px-8 md:mt-20 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="border-l border-line pl-4 first:border-l-0 first:pl-0 md:pl-6">
            <p className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{stat.value}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
