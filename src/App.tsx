import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import {
  Braces,
  MonitorSmartphone,
  Cpu,
  Database,
  FolderOpen,
  Users,
  Wrench,
  Globe,
  Code,
  Layers,
} from 'lucide-react'

import { ScrollProgress } from './components/Navbar'
import { SectionHeading } from './components/SectionHeading'
import { Reveal } from './components/Reveal'

import {
  BrowserFrame,
  Wireframe,
} from './components/Wireframe'

import type { Tone } from './lib/data'

// =====================================
// KONFIGURASI API
// =====================================

const api =
  import.meta.env.VITE_API_URL ||
  'http://127.0.0.1:8000'

// =====================================
// DAFTAR ICON
// =====================================

const icons = {
  Braces,
  MonitorSmartphone,
  Cpu,
  Database,
  FolderOpen,
  Users,
  Wrench,
  Globe,
  Code,
  Layers,
}

// =====================================
// TIPE DATA
// =====================================

type Row = {
  id: number
  description?: string | null
}

type Tool = Row & {
  name: string
  icon?: keyof typeof icons
}

type Project = Row & {
  code: string
  title: string
  tags: string[]
  image: string
  variant: number
  demo_url: string
  github_url: string
}

type Group = Row & {
  name: string
  label: string
  image: string
  image_alt: string
  color: Tone
  projects: Project[]
}

type Portfolio = {
  profile: Partial<
    Record<
      | 'name'
      | 'role'
      | 'description'
      | 'photo'
      | 'about_photo'
      | 'about'
      | 'quote'
      | 'location'
      | 'availability'
      | 'phone'
      | 'email'
      | 'whatsapp'
      | 'github'
      | 'linkedin'
      | 'instagram'
      | 'cv',
      string
    >
  > & {
    hero_tags?: string[]

    section_texts?: Record<string, string>

    about_facts?: {
      label: string
      value: string
    }[]
  }

  statistics: (Row & {
    label: string
    value: string
  })[]

  skills: (Row & {
    title: string
    icon: keyof typeof icons
    size: string
    chips: string[]
  })[]

  tools: Tool[]

  categories: Group[]

  experiences: (Row & {
    company: string
    position: string
    period: string
    responsibilities: string[]
  })[]

  organizations: (Row & {
    name: string
    position: string
    period: string | null
    image?: string | null
  })[]

  education: (Row & {
    school: string
    degree: string
    period: string
    status: string
    is_current: boolean
  })[]

  certifications: (Row & {
    title: string
    issuer: string
    date: string
    certificate_url: string
    image: string
  })[]
}

// =====================================
// STYLE
// =====================================

const wrap =
  'mx-auto max-w-6xl px-5 sm:px-8'

const box =
  'rounded-2xl border border-line p-6 bg-paper'

const btn =
  'inline-flex cursor-pointer items-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-accent'

const pill =
  'inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1.5 text-xs'

const small =
  'font-mono text-xs uppercase tracking-widest'

const heading =
  'my-2 text-2xl font-semibold tracking-tight'

// =====================================
// KOMPONEN TAG
// =====================================

function Tags({
  items,
}: {
  items?: string[]
}) {
  return (
    <div className="my-4 flex flex-wrap gap-2">
      {items?.map((x, i) => (
        <span className={pill} key={i}>
          {x}
        </span>
      ))}
    </div>
  )
}

// =====================================
// KOMPONEN FOTO
// =====================================

function Photo({
  src,
  alt,
  children,
}: {
  src?: string
  alt: string
  children: ReactNode
}) {
  const [broken, setBroken] = useState('')

  return src && src !== broken ? (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onError={() => setBroken(src)}
    />
  ) : (
    <>{children}</>
  )
}

// =====================================
// KOMPONEN PROJECT
// =====================================

function Card({
  project: x,
  group: g,
  github,
}: {
  project: Project
  group: Group
  github?: string
}) {
  const modal = useRef<HTMLDialogElement>(null)

  const preview = (
    <BrowserFrame label={x.code}>
      <Photo src={x.image} alt={x.title}>
        <Wireframe
          variant={x.variant}
          tone={g.color}
        />
      </Photo>
    </BrowserFrame>
  )

  const info = (
    <>
      <p className={small + ' mt-5 text-accent-deep'}>
        {g.label} · {x.code}
      </p>

      <h3 className={heading}>
        {x.title}
      </h3>

      <p className="whitespace-pre-line text-ink-soft">
        {x.description}
      </p>

      <Tags items={x.tags} />
    </>
  )

  return (
    <article className={box}>
      {preview}

      {info}

      <button
        className={btn}
        onClick={() => modal.current?.showModal()}
      >
        Lihat detail ↗
      </button>

      <dialog
        ref={modal}
        aria-label={x.title}
        className="m-auto w-11/12 max-w-2xl rounded-3xl bg-paper p-6 backdrop:bg-black/60"
      >
        <button
          className={pill + ' mb-4 cursor-pointer'}
          onClick={() => modal.current?.close()}
        >
          Tutup ×
        </button>

        {preview}

        {info}

        <div className="flex flex-wrap gap-2">
          {x.demo_url && (
            <a
              className={btn}
              target="_blank"
              rel="noreferrer"
              href={x.demo_url}
            >
              Lihat demo
            </a>
          )}

          {(x.github_url || github) && (
            <a
              className={btn}
              target="_blank"
              rel="noreferrer"
              href={x.github_url || github}
            >
              GitHub
            </a>
          )}
        </div>
      </dialog>
    </article>
  )
}

// =====================================
// KOMPONEN ORGANISASI
// =====================================

function OrganizationList({
  items,
}: {
  items: Portfolio['organizations']
}) {
  const [index, setIndex] = useState(0)

  // Jumlah organisasi setiap halaman
  const limit = 4

  const total = items.length

  if (!total) return null

  const last = Math.ceil(total / limit) - 1

  const page = Math.min(index, last)

  const start = page * limit

  const end = Math.min(start + limit, total)

  const arrow =
    'grid size-10 place-items-center rounded-full border border-paper/20 text-xl text-paper enabled:cursor-pointer enabled:hover:bg-paper/10 disabled:opacity-30'

  return (
    <div className="min-w-0 rounded-2xl border border-paper/20 bg-paper/5 text-paper">

      {/* NAVIGASI ORGANISASI */}

      {total > limit && (
        <nav
          aria-label="Halaman organisasi"
          className="flex items-center justify-between gap-2 border-b border-paper/15 px-4 py-3"
        >

          <span
            aria-live="polite"
            className="text-sm text-paper/75"
          >
            <strong className="text-paper">
              {start + 1}–{end}
            </strong>
            {' '}dari {total} organisasi
          </span>

          <div className="flex gap-2">

            {/* TOMBOL SEBELUMNYA */}

            <button
              type="button"
              className={arrow}
              aria-label="Halaman sebelumnya"
              disabled={page === 0}
              onClick={() => setIndex(page - 1)}
            >
              ←
            </button>

            {/* TOMBOL BERIKUTNYA */}

            <button
              type="button"
              className={arrow}
              aria-label="Halaman berikutnya"
              disabled={page === last}
              onClick={() => setIndex(page + 1)}
            >
              →
            </button>

          </div>
        </nav>
      )}

      {/* DAFTAR ORGANISASI */}

      <ul className="divide-y divide-paper/10 px-4 sm:px-5">

        {items.slice(start, end).map(x => (

          <li
            key={x.id}
            className="py-4 [overflow-wrap:anywhere]"
          >

            {/* NAMA DAN PERIODE */}

            <div className="flex flex-col-reverse gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">

              <h3 className="text-[17px] font-semibold leading-snug">
                {x.name}
              </h3>

              {x.period && (
                <span className="font-mono text-xs text-paper/65 sm:max-w-[35%] sm:shrink-0">
                  {x.period}
                </span>
              )}

            </div>

            {/* JABATAN */}

            <p className="mt-1 text-sm text-accent-light">
              {x.position}
            </p>

            {/* DESKRIPSI DAN SERTIFIKAT */}

            {(x.description || x.image) && (

              <details className="mt-2 text-sm">

                <summary className="w-fit cursor-pointer text-paper/80 hover:text-paper">
                  {x.image
                    ? 'Lihat sertifikat'
                    : 'Lihat deskripsi'}
                </summary>

                {/* DESKRIPSI */}

                {x.description && (

                  <p className="mt-2 whitespace-pre-line leading-relaxed text-paper/75">
                    {x.description}
                  </p>

                )}

                {/* FOTO SERTIFIKAT */}

                {x.image && (

                  <a
                    href={x.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block text-accent-light"
                  >

                    <img
                      src={x.image}
                      alt={'Sertifikat ' + x.name}
                      loading="lazy"
                      className="mb-2 max-h-56 w-full rounded-lg bg-white object-contain"
                    />

                    Buka ukuran penuh ↗

                  </a>

                )}

              </details>

            )}

          </li>

        ))}

      </ul>

    </div>
  )
}

// =====================================
// FORM KONTAK
// =====================================

function ContactForm() {

  const [sending, setSending] = useState(false)

  const [notice, setNotice] = useState('')

  const field =
    'min-w-0 rounded-xl bg-white p-3'


  return (

    <form

      className={box + ' grid gap-3 text-ink'}

      onSubmit={async e => {

        e.preventDefault()

        if (sending) return

        const form = e.currentTarget

        const body = new FormData(form)

        setSending(true)

        setNotice('')


        try {

          const res = await fetch(

            api.replace(/\/+$/, '') + '/api/pesan',

            {
              method: 'POST',

              headers: {
                Accept: 'application/json',
              },

              body,
            }

          )


          if (res.status === 201) {

            form.reset()

            setNotice(
              'Pesan berhasil dikirim. Terima kasih!'
            )

          } else if (res.status === 422) {

            setNotice(
              'Isi nama dan pesan, lalu periksa alamat email kamu.'
            )

          } else if (res.status === 429) {

            setNotice(
              'Terlalu banyak percobaan. Coba lagi dalam satu menit.'
            )

          } else {

            setNotice(
              'Pesan gagal dikirim. Silakan coba lagi.'
            )

          }

        } catch {

          setNotice(
            'Pengiriman belum terkonfirmasi. Periksa koneksi kamu.'
          )

        } finally {

          setSending(false)

        }

      }}

    >

      <h3 className={heading}>

        Kirim pesan

      </h3>


      {/* NAMA */}

      <input
        name="nama"
        aria-label="Nama"
        placeholder="Nama"
        required
        maxLength={100}
        readOnly={sending}
        className={field}
      />


      {/* EMAIL */}

      <input
        name="email"
        type="email"
        aria-label="Email"
        placeholder="Email"
        required
        maxLength={254}
        readOnly={sending}
        className={field}
      />


      {/* PESAN */}

      <textarea
        name="pesan"
        aria-label="Pesan"
        placeholder="Pesan"
        rows={4}
        required
        maxLength={5000}
        readOnly={sending}
        className={field}
      />


      {/* TOMBOL KIRIM */}

      <button

        type="submit"

        disabled={sending}

        className={
          btn +
          ' justify-center disabled:opacity-60'
        }

      >

        {sending
          ? 'Mengirim…'
          : 'Kirim pesan →'}

      </button>


      {/* NOTIFIKASI */}

      {notice && (

        <p
          role="status"
          className="text-sm"
        >

          {notice}

        </p>

      )}

    </form>

  )
}

// =====================================
// APLIKASI UTAMA
// =====================================

export default function App() {
  const [data, setData] = useState<Portfolio>()

  const [failed, setFailed] = useState(false)

  const [filter, setFilter] = useState(0)

  const [open, setOpen] = useState(false)

  const [copied, setCopied] = useState(false)

  // =====================================
  // MENGAMBIL DATA DARI LARAVEL
  // =====================================

  useEffect(() => {
    let request: AbortController

    async function load() {
      request?.abort()

      request = new AbortController()

      try {
        const res = await fetch(
          api + '/api/portfolio',
          {
            signal: request.signal,
            cache: 'no-store',
          }
        )

        if (!res.ok) {
          throw Error()
        }

        const result: Portfolio = await res.json()

        if (
          !result.profile ||
          !Array.isArray(result.categories)
        ) {
          throw Error()
        }

        document.title =
          (result.profile.name || 'Profil') +
          ' · Portofolio'

        setData(result)

        setFailed(false)

      } catch (e) {
        if (
          !(e instanceof DOMException &&
            e.name === 'AbortError')
        ) {
          setFailed(true)
        }
      }
    }

    load()

    window.addEventListener('focus', load)

    return () => {
      request.abort()

      window.removeEventListener('focus', load)
    }

  }, [])

  // =====================================
  // LOADING DAN ERROR
  // =====================================

  if (!data) {
    return (
      <main className={wrap + ' py-28'}>

        {failed ? (

          <button
            className={btn}
            onClick={() => location.reload()}
          >
            Data gagal dimuat. Coba lagi
          </button>

        ) : (

          'Memuat portofolio…'

        )}

      </main>
    )
  }

  // =====================================
  // DATA PROFIL
  // =====================================

  const p = data.profile

  const t = p.section_texts || {}

  const name = p.name || 'Portofolio'

  const words = name.split(/\s+/)

  const initial = name.charAt(0).toUpperCase()

  const groups = data.categories

  const chosen = groups.some(
    g => g.id === filter
  )
    ? filter
    : 0

  const nav = [
    'Tentang',
    'Keahlian',
    'Proyek',
    'Pengalaman',
    'Pendidikan',
    'Kontak',
  ]

  const links = {
    GitHub: p.github,

    LinkedIn: p.linkedin,

    Instagram: p.instagram,

    WhatsApp:
      p.whatsapp &&
      'https://wa.me/' + p.whatsapp,

    'Unduh CV': p.cv,
  }

  const education = data.education.find(
    x => x.is_current
  )

  const marquee = data.skills.map(
    x => x.title
  )

  const facts = p.about_facts ?? []

  return (
    <div className="[overflow-wrap:anywhere]">

      <ScrollProgress />

      {/* =====================================
          NAVBAR
      ===================================== */}

      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">

        <div
          className={
            wrap +
            ' flex min-h-18 flex-wrap items-center justify-between gap-3 py-3'
          }
        >

          <a
            href="#beranda"
            className="flex items-center gap-3 font-display font-bold"
          >

            <span className="grid size-10 place-items-center rounded-lg bg-ink text-paper">
              {initial}
            </span>

            {words.slice(0, 2).join(' ')}

          </a>

          <button
            className={pill + ' lg:hidden'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>

          <nav
            className={
              (open ? 'flex' : 'hidden') +
              ' w-full flex-wrap gap-4 text-sm font-medium lg:flex lg:w-auto'
            }
          >

            {nav.map(n => (

              <a
                key={n}
                className="hover:text-accent"
                href={'#' + n.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {n}
              </a>

            ))}

          </nav>

          {p.cv && (

            <a
              className={btn + ' hidden lg:inline-flex'}
              href={p.cv}
            >
              Unduh CV ↓
            </a>

          )}

        </div>

      </header>

      {failed && (

        <p role="status" className={wrap}>
          Pembaruan gagal. Data terakhir masih ditampilkan.
        </p>

      )}

      <main>

        {/* =====================================
            HOME / HERO
        ===================================== */}

        <section
          id="beranda"
          className="bg-grid py-16"
        >

          <div
            className={
              wrap +
              ' grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]'
            }
          >

            <div>

              <p className={small}>
                Portofolio · {new Date().getFullYear()}
              </p>

              <h1 className="mt-6 text-[clamp(2.6rem,7vw,5.3rem)] leading-[.98] font-semibold tracking-tight">

                {words.length > 1
                  ? words.slice(0, -1).join(' ')
                  : name}

                {words.length > 1 && (

                  <span className="block text-accent">
                    {words.at(-1)}
                  </span>

                )}

              </h1>

              <Tags items={p.hero_tags} />

              <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                {p.description}
              </p>

              <div className="my-7 flex flex-wrap gap-3">

                <a
                  href="#proyek"
                  className={btn}
                >
                  Lihat Proyek →
                </a>

                <a
                  href="#kontak"
                  className={pill}
                >
                  Hubungi Saya
                </a>

                {p.github && (

                  <a
                    href={p.github}
                    className={pill}
                  >
                    GitHub ↗
                  </a>

                )}

              </div>

              <p className="text-sm">

                {[p.location, p.availability]
                  .filter(Boolean)
                  .join(' · ')}

              </p>

            </div>

            {/* FOTO UTAMA */}

            <div className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden rounded-3xl bg-ink text-paper shadow-xl">

              <Photo
                src={p.photo}
                alt={name}
              >

                <div className="grid h-full place-items-center bg-grid-dark font-display text-[10rem] font-bold text-accent-light">
                  {initial}
                </div>

              </Photo>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-24">

                <h2 className={heading}>
                  {p.role}
                </h2>

                {education?.school}

              </div>

            </div>

          </div>

          {/* STATISTIK OTOMATIS */}

          <div
            className={
              wrap +
              ' mt-14 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4'
            }
          >

            {data.statistics.map(s => (

              <div key={s.id}>

                <strong className="text-4xl">

                  {s.label.trim().toLowerCase() ===
                  'peran organisasi'
                    ? data.organizations.length
                    : s.value}

                </strong>

                <p className={small}>
                  {s.label}
                </p>

              </div>

            ))}

          </div>

        </section>

        {/* =====================================
            MARQUEE / TEKS BERJALAN
        ===================================== */}

        {marquee.length > 0 && (

          <div className="overflow-hidden bg-ink py-4 text-paper">

            <div
              className={
                small +
                ' marquee-track flex w-max'
              }
            >

              {[...marquee, ...marquee].map(
                (v, i) => (

                  <span
                    key={i}
                    className="pr-10"
                  >
                    {v}　·
                  </span>

                )
              )}

            </div>

          </div>

        )}

        {/* =====================================
            TENTANG SAYA
        ===================================== */}

        <section
          id="tentang"
          className={wrap + ' py-20'}
        >

          <SectionHeading
            index="01"
            label="Tentang"
            title={
              t.aboutTitle ||
              'Belajar, membangun, dan membagikan.'
            }
          />

          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">

            <Reveal>

              <p className="whitespace-pre-line text-lg leading-relaxed">
                {p.about}
              </p>

              {p.quote && (

                <blockquote className="my-7 border-l-2 border-accent pl-5 text-xl">
                  “{p.quote}”
                </blockquote>

              )}

              <dl className="grid gap-5 sm:grid-cols-2">

                {facts.map((f, i) => (

                  <div key={i}>

                    <dt className={small}>
                      {f.label}
                    </dt>

                    <dd>
                      {f.value}
                    </dd>

                  </div>

                ))}

              </dl>

            </Reveal>

            <div className="aspect-4/5 overflow-hidden rounded-3xl bg-paper-deep">

              <Photo
                src={p.about_photo}
                alt={'Tentang ' + name}
              >

                <div className="grid h-full place-items-center bg-grid p-8 text-center font-display text-4xl">
                  {p.role || name}
                </div>

              </Photo>

            </div>

          </div>

        </section>

        {/* =====================================
            KEAHLIAN
        ===================================== */}

        <section
          id="keahlian"
          className="border-y border-line bg-paper-deep/50"
        >

          <div className={wrap + ' py-20'}>

            <SectionHeading
              index="02"
              label="Keahlian"
              title={
                t.skillTitle ||
                'Yang saya bawa ke meja kerja.'
              }
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

              {data.skills.map(s => {

                const Icon = icons[s.icon] || Braces

                return (

                  <Reveal
                    key={s.id}
                    className={
                      s.size === 'large'
                        ? 'lg:col-span-2'
                        : ''
                    }
                  >

                    <article className={box + ' h-full'}>

                      <Icon className="text-accent" />

                      <h3 className={heading}>
                        {s.title}
                      </h3>

                      {s.description}

                      <Tags items={s.chips} />

                    </article>

                  </Reveal>

                )
              })}

              {/* TOOLS */}

              {data.tools.length > 0 && (

                <article className="rounded-2xl bg-ink p-6 text-paper lg:col-span-2">

                  <Wrench />

                  <h3 className={heading}>
                    Perangkat &amp; Teknologi
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {data.tools.map(o => {

                      const Icon =
                        o.icon && icons[o.icon]

                      return (

                        <span
                          key={o.id}
                          className={pill}
                        >

                          {Icon && <Icon size={15} />}

                          {o.name}

                        </span>

                      )
                    })}

                  </div>

                </article>

              )}

            </div>

          </div>

        </section>

        {/* =====================================
            PROJECT
        ===================================== */}

        <section
          id="proyek"
          className={wrap + ' py-20'}
        >

          <SectionHeading
            index="03"
            label="Proyek"
            title={
              t.projectTitle ||
              'Proyek pilihan.'
            }
          />

          {/* FILTER KATEGORI */}

          <div className="flex flex-wrap gap-2">

            {[
              { id: 0, label: 'Semua' },
              ...groups,
            ].map(g => (

              <button
                key={g.id}
                aria-pressed={chosen === g.id}
                className={
                  chosen === g.id
                    ? btn
                    : pill + ' cursor-pointer'
                }
                onClick={() => setFilter(g.id)}
              >

                {g.label}

              </button>

            ))}

          </div>

          {/* DAFTAR PROJECT */}

          {groups
            .filter(g => !chosen || g.id === chosen)
            .map(g => (

              <div
                key={g.id}
                className="mt-10"
              >

                <div
                  className={
                    box +
                    ' mb-5 grid items-center gap-6 md:grid-cols-2'
                  }
                >

                  <div className="aspect-video overflow-hidden rounded-xl">

                    <Photo
                      src={g.image}
                      alt={g.image_alt || g.name}
                    >

                      <Wireframe
                        variant={
                          g.projects[0]?.variant || 1
                        }
                        tone={g.color}
                        className="h-full"
                      />

                    </Photo>

                  </div>

                  <div>

                    <p className={small}>
                      {g.label} · {g.projects.length} proyek
                    </p>

                    <h3 className={heading}>
                      {g.name}
                    </h3>

                    {g.description}

                  </div>

                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {g.projects.map(x => (

                    <Card
                      key={x.id}
                      project={x}
                      group={g}
                      github={p.github}
                    />

                  ))}

                </div>

              </div>

            ))}

          {t.projectNote && (

            <p className="mt-8 rounded-2xl bg-accent-soft p-5">
              {t.projectNote}
            </p>

          )}

        </section>

        {/* =====================================
            PENGALAMAN KERJA DAN ORGANISASI
        ===================================== */}

        <section
          id="pengalaman"
          className="bg-ink bg-grid-dark text-paper"
        >

          <div className={wrap + ' py-20'}>

            <SectionHeading
              dark
              index="04"
              label="Pengalaman"
              title={
                t.experienceTitle ||
                'Pengalaman kerja dan organisasi.'
              }
            />

            <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">

              {/* PENGALAMAN KERJA */}

              <div>

                {data.experiences.map(x => (

                  <article
                    key={x.id}
                    className="mb-8 border-l border-accent-light pl-5"
                  >

                    <p
                      className={
                        small + ' text-accent-light'
                      }
                    >
                      {x.period}
                    </p>

                    <h3 className={heading}>
                      {x.position}
                    </h3>

                    {x.company}

                    <ul className="mt-3 list-disc pl-5 text-paper/75">

                      {x.responsibilities?.map(
                        (v, i) => (

                          <li key={i}>
                            {v}
                          </li>

                        )
                      )}

                    </ul>

                  </article>

                ))}

              </div>

              {/* ORGANISASI DENGAN PAGINATION */}

              <OrganizationList
                items={data.organizations}
              />

            </div>

          </div>

        </section>

        {/* =====================================
            PENDIDIKAN
        ===================================== */}

        <section
          id="pendidikan"
          className={wrap + ' py-20'}
        >

          <SectionHeading
            index="05"
            label="Pendidikan & Sertifikasi"
            title={
              t.educationTitle ||
              'Belajar dengan tujuan.'
            }
          />

          <div className="grid gap-5 md:grid-cols-2">

            {data.education.map(x => (

              <article
                key={x.id}
                className={box}
              >

                <p className={small}>
                  {x.period}
                </p>

                <h3 className={heading}>
                  {x.degree}
                </h3>

                <p>
                  {x.school} · {
                    x.status ||
                    (x.is_current ? 'Berjalan' : '')
                  }
                </p>

                <p className="mt-3">
                  {x.description}
                </p>

              </article>

            ))}

            {/* SERTIFIKAT */}

            {data.certifications.map(x => (

              <article
                key={'cert' + x.id}
                className="rounded-2xl bg-accent-soft p-6"
              >

                {x.image && (

                  <a href={x.image}>

                    <img
                      className="mb-4 max-h-60 rounded-xl"
                      src={x.image}
                      alt={x.title}
                    />

                  </a>

                )}

                <p className={small}>
                  Sertifikasi · {x.date}
                </p>

                <h3 className={heading}>
                  {x.title}
                </h3>

                <strong>
                  {x.issuer}
                </strong>

                <p>
                  {x.description}
                </p>

                {x.certificate_url && (

                  <a
                    className="underline"
                    href={x.certificate_url}
                  >
                    Lihat sertifikat ↗
                  </a>

                )}

              </article>

            ))}

          </div>

        </section>

        {/* =====================================
            KONTAK
        ===================================== */}

        <section
          id="kontak"
          className={wrap}
        >

          <div className="grid gap-8 rounded-3xl bg-ink bg-grid-dark p-6 text-paper md:grid-cols-2 md:p-12">

            <div>

              <p
                className={
                  small + ' text-accent-light'
                }
              >
                06 — Kontak
              </p>

              <h2 className="my-6 text-4xl font-semibold">

                {t.contactTitle ||
                  'Mari bicara tentang website berikutnya.'}

              </h2>

              <p>{p.availability}</p>

              <p>{p.location}</p>

              {p.phone && (

                <a
                  className="block py-3"
                  href={
                    'tel:' +
                    p.phone.replace(/[^+0-9]/g, '')
                  }
                >
                  {p.phone}
                </a>

              )}

              {p.email && (

                <>

                  <a href={'mailto:' + p.email}>
                    {p.email}
                  </a>

                  {' '}

                  <button
                    className={pill}
                    onClick={async () => {

                      try {

                        await navigator.clipboard.writeText(
                          p.email!
                        )

                        setCopied(true)

                      } catch {

                        window.prompt(
                          'Salin email',
                          p.email
                        )

                      }

                    }}
                  >

                    {copied ? 'Tersalin' : 'Salin'}

                  </button>

                </>

              )}

              <div className="mt-6 flex flex-wrap gap-2">

                {Object.entries(links).map(
                  ([label, url]) =>

                    url && (

                      <a
                        className={pill}
                        href={url}
                        key={label}
                      >
                        {label}
                      </a>

                    )

                )}

              </div>

            </div>

            {/* FORM KONTAK */}

            <ContactForm />

          </div>

        </section>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer
        className={
          wrap +
          ' flex flex-wrap justify-between gap-3 py-10'
        }
      >

        <span>
          © {new Date().getFullYear()} {name}
        </span>

        <a href="#beranda">
          Kembali ke atas ↑
        </a>

      </footer>

    </div>
  )
}