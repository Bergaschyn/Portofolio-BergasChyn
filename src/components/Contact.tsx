import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { profile } from '../lib/data';
import { Toast } from './Toast';
import { GithubIcon } from './GithubIcon';

type FormState = {
  name: string;
  email: string;
  message: string;
};

const emptyForm: FormState = { name: '', email: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setToast('Alamat email disalin.');
    } catch {
      setToast(`Salin manual: ${profile.email}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Pesan dari ${form.name || 'pengunjung'} — Portofolio`);
    const body = encodeURIComponent(`${form.message}\n\nNama: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setToast('Membuka aplikasi email Anda…');
  };

  return (
    <section id="kontak" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-paper sm:px-10 md:p-16">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent-light">06 — Kontak</p>
              <h2 className="mt-4 max-w-lg font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                Mari bicara tentang website berikutnya.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/70">
                Terbuka untuk magang, proyek website, atau sekadar berdiskusi tentang pengembangan web dan IT support.
                Hubungi melalui salah satu kanal di bawah.
              </p>

              <ul className="mt-8 space-y-4">
                <li className="flex items-start gap-3 text-sm text-paper/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  <span>{profile.location}</span>
                </li>
                <li>
                  <a
                    href={profile.phoneHref}
                    className="flex items-start gap-3 text-sm text-paper/85 transition-colors hover:text-paper"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                    <span>{profile.phone}</span>
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-start gap-3 text-sm text-paper/85 transition-colors hover:text-paper"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                    <span className="break-all">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 rounded-full border border-paper/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/70 transition-colors hover:border-paper/50 hover:text-paper"
                  >
                    {copied ? <Check className="h-3 w-3" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                    {copied ? 'Tersalin' : 'Salin'}
                  </button>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 text-sm text-paper/85 transition-colors hover:text-paper"
                  >
                    <GithubIcon className="mt-0.5 h-4 w-4 shrink-0 fill-accent-light text-accent-light" />
                    <span>{profile.githubLabel}</span>
                  </a>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent-deep"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat WhatsApp
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper/60 hover:bg-paper/5"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Kirim Email
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-paper p-6 text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] sm:p-7"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">Kirim pesan</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Ada yang bisa saya bantu?</h3>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="Nama lengkap"
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(event) => updateField('message', event.target.value)}
                    placeholder="Ceritakan kebutuhan proyek atau topik yang ingin dibicarakan…"
                    className="w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Kirim Pesan
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
                Formulir ini membuka aplikasi email Anda dengan pesan yang sudah terisi.
              </p>
            </form>
          </div>
        </div>
      </div>

      <Toast message={toast} />
    </section>
  );
}
