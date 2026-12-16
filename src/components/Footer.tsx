import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../lib/data';
import { GithubIcon } from './GithubIcon';

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <a href="#beranda" className="inline-flex items-center gap-3" aria-label="Kembali ke beranda">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink font-display text-lg font-bold text-paper">
                B
              </span>
              <span>
                <span className="block font-display text-[15px] font-semibold tracking-tight text-ink">
                  {profile.name}
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                  {profile.role}
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {profile.location} · Mahasiswa S1 Informatika Universitas Singaperbangsa Karawang.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Navigasi footer">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-accent"
            >
              GitHub
              <GithubIcon className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            © 2026 {profile.name} · Dibuat dengan React &amp; Tailwind CSS
          </p>
          <a
            href="#beranda"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            Kembali ke atas
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
