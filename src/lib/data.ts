import type { LucideIcon } from 'lucide-react';
import { Braces, Cpu, Database, FolderOpen, MonitorSmartphone, Users } from 'lucide-react';

export const profile = {
  name: 'Bergas Cahyo Nuswantoro',
  firstName: 'Bergas Cahyo',
  lastName: 'Nuswantoro',
  role: 'Web Development & IT Support',
  location: 'Rawalumbu, Kota Bekasi, Jawa Barat',
  shortLocation: 'Rawalumbu, Kota Bekasi',
  phone: '0895 4010 47682',
  phoneHref: 'tel:+62895401047682',
  whatsappHref: 'https://wa.me/62895401047682',
  email: 'bergacahyonuswantoro1104@gmail.com',
  github: 'https://github.com/Bergaschyn',
  githubLabel: 'github.com/Bergaschyn',
  availability: 'Terbuka untuk magang & kolaborasi',
} as const;

export const navLinks = [
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'keahlian', label: 'Keahlian', href: '#keahlian' },
  { id: 'proyek', label: 'Proyek', href: '#proyek' },
  { id: 'pengalaman', label: 'Pengalaman', href: '#pengalaman' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
] as const;

export const stats = [
  { value: '8', label: 'Proyek desain website' },
  { value: '2', label: 'Pengalaman kerja' },
  { value: '3', label: 'Peran organisasi' },
  { value: '1', label: 'Sertifikasi keahlian' },
] as const;

export type Skill = {
  icon: LucideIcon;
  title: string;
  description: string;
  size: 'large' | 'small';
  chips?: string[];
};

export const skills: Skill[] = [
  {
    icon: MonitorSmartphone,
    title: 'Pengembangan Website',
    description:
      'Membangun dan memelihara website dari struktur halaman, styling responsif, hingga alur konten yang mudah diikuti pengunjung.',
    size: 'large',
    chips: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    icon: Braces,
    title: 'TypeScript',
    description:
      'Menulis kode JavaScript bertipe agar komponen dan logika aplikasi web lebih aman serta mudah dirawat.',
    size: 'small',
  },
  {
    icon: FolderOpen,
    title: 'Pengelolaan Konten Digital',
    description:
      'Menata, mempublikasikan, dan merawat konten website agar informasi tetap mutakhir dan konsisten.',
    size: 'small',
  },
  {
    icon: Database,
    title: 'Basis Data & Jaringan',
    description:
      'Memahami dasar perancangan basis data serta konfigurasi jaringan dan perangkat pendukungnya.',
    size: 'small',
  },
  {
    icon: Cpu,
    title: 'Perangkat Keras',
    description:
      'Perakitan, perawatan, dan pemecahan masalah perangkat komputer untuk kebutuhan sehari-hari.',
    size: 'small',
  },
  {
    icon: Users,
    title: 'Kepemimpinan & Komunikasi',
    description:
      'Memimpin kegiatan himpunan, mengoordinasikan tim, dan menjelaskan hal teknis dengan bahasa yang mudah dipahami.',
    size: 'small',
  },
];

export const tools = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'Git & GitHub',
  'Vercel',
  'AutoCAD',
  'SOLIDWORKS',
] as const;

export type Tone = 'orange' | 'teal' | 'blue';

export type Project = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  variant: number;
};

export type ProjectGroup = {
  id: string;
  index: string;
  label: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  tone: Tone;
  projects: Project[];
};

export type SelectedProject = {
  project: Project;
  group: ProjectGroup;
};

export const projectGroups: ProjectGroup[] = [
  {
    id: 'smk',
    index: '01',
    label: 'Website Sekolah',
    name: 'Website SMK Widya Nusantara',
    description:
      'Lima alternatif desain untuk website sekolah, masing-masing menawarkan pendekatan berbeda pada struktur halaman, hierarki informasi, dan komposisi visual.',
    image: '/images/smk-building.jpg',
    imageAlt: 'Gedung sekolah dengan halaman hijau',
    tone: 'orange',
    projects: [
      {
        code: 'Project-1',
        title: 'Alternatif Desain 01',
        description:
          'Alternatif pertama halaman beranda dengan navigasi atas, sorotan profil sekolah, dan tiga kartu informasi utama.',
        tags: ['Desain UI', 'Halaman Beranda'],
        variant: 1,
      },
      {
        code: 'Project-2',
        title: 'Alternatif Desain 02',
        description:
          'Alternatif kedua dengan banner besar sebagai titik fokus dan alur informasi yang lebih ringkas.',
        tags: ['Desain UI', 'Halaman Beranda'],
        variant: 2,
      },
 {
        code: 'Project-3',
        title: 'Alternatif Desain 03',
        description:
          'Alternatif ketiga yang menonjolkan profil singkat dan keunggulan sekolah melalui komposisi berpusat di tengah.',
        tags: ['Desain UI', 'Halaman Beranda'],
        variant: 3,
      },
      {
        code: 'Project-4',
        title: 'Alternatif Desain 04',
        description:
          'Alternatif keempat dengan tata letak sidebar untuk navigasi yang lebih rapi dan ruang konten yang luas.',
        tags: ['Desain UI', 'Halaman Beranda'],
        variant: 4,
      },
      {
        code: 'Project-5',
        title: 'Alternatif Desain 05',
        description:
          'Alternatif kelima berupa susunan kartu untuk menampilkan informasi sekolah secara terstruktur dan mudah dipindai.',
        tags: ['Desain UI', 'Halaman Beranda'],
        variant: 5,
      },
    ],
  },
  {
    id: 'griya',
    index: '02',
    label: 'Properti',
    name: 'Griya Family 4',
    description:
      'Dua alternatif desain website properti untuk Griya Family 4, menonjolkan pencarian unit, presentasi gambar properti, dan informasi lokasi.',
    image: '/images/griya.jpg',
    imageAlt: 'Rumah modern minimalis dengan taman',
    tone: 'teal',
    projects: [
      {
        code: 'Project-6',
        title: 'Alternatif Desain 01',
        description:
          'Alternatif pertama dengan sorotan pencarian properti dan deretan kartu unit yang mudah dibandingkan.',
        tags: ['Desain UI', 'Halaman Properti'],
        variant: 6,
      },
      {
        code: 'Project-7',
        title: 'Alternatif Desain 02',
        description:
          'Alternatif kedua dengan penekanan pada gambar properti dan informasi lokasi dalam tata letak terbagi.',
        tags: ['Desain UI', 'Halaman Properti'],
        variant: 7,
      },
    ],
  },
  {
    id: 'granada',
    index: '03',
    label: 'Kost',
    name: 'Granada Living Kost',
    description:
      'Desain website properti kost yang menonjolkan galeri kamar, fasilitas, dan informasi harga dalam satu halaman yang ringkas.',
    image: '/images/granada.jpg',
    imageAlt: 'Gedung kost modern dengan fasilitas hunian',
    tone: 'blue',
    projects: [
      {
        code: 'Project-8',
        title: 'Desain Website Kost',
        description:
          'Desain halaman Granada Living Kost dengan galeri kamar, detail fasilitas, dan kartu harga yang menonjol.',
        tags: ['Desain UI', 'Halaman Kost'],
        variant: 8,
      },
    ],
  },
];

export const projectNote =
  'Dokumen proyek menyebut demo Vercel, tetapi tautan demo untuk masing-masing proyek belum tersedia. Kode dan rincian proyek dapat diakses melalui GitHub.';

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  points: string[];
};

export const experiences: ExperienceItem[] = [
  {
    period: 'Juni — Agustus 2026',
    role: 'Web Development & Pengajaran Informatika',
    company: 'SMKS Widya Nusantara',
    points: [
      'Mengembangkan dan memelihara website SMK Widya Nusantara.',
      'Menyusun lima alternatif desain website sekolah.',
      'Mengajar mata pelajaran Informatika dan mendampingi siswa.',
    ],
  },
  {
    period: 'Juli — Desember 2022',
    role: 'Staf Produksi',
    company: 'PT Aulia Citra Lestari',
    points: [
      'Bekerja sebagai staf produksi dalam operasional harian perusahaan.',
      'Membiasakan ketelitian, tanggung jawab, dan kerja sama tim di lingkungan kerja.',
    ],
  },
];

export type OrganizationItem = {
  role: string;
  organization: string;
  description: string;
};

export const organizations: OrganizationItem[] = [
  {
    role: 'Ketua Pelaksana',
    organization: 'HIMTIKA Out Study & Donor Darah Abis Kuliah',
    description:
      'Memimpin perencanaan dan pelaksanaan kegiatan, mulai dari pembagian tim, koordinasi jadwal, hingga evaluasi kegiatan.',
  },
  {
    role: 'Divisi Relasi',
    organization: 'Himpunan Mahasiswa Informatika',
    description:
      'Membangun dan merawat relasi eksternal serta mendukung jalannya program kerja himpunan mahasiswa.',
  },
];

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  note: string;
  status: string;
  current?: boolean;
};

export const education: EducationItem[] = [
  {
    degree: 'S1 Informatika',
    school: 'Universitas Singaperbangsa Karawang',
    period: 'September 2023 — Sekarang',
    note: 'Semester 7 · Fokus pada pengembangan web, basis data, dan jaringan.',
    status: 'Berjalan',
    current: true,
  },
  {
    degree: 'Teknik Komputer dan Jaringan',
    school: 'SMK Widya Nusantara',
    period: '2020 — Mei 2023',
    note: 'Dasar perangkat keras, jaringan, dan pemeliharaan komputer.',
    status: 'Lulus',
  },
];

export const certification = {
  title: 'AutoCAD, SOLIDWORKS, dan Keahlian Teknik Komputer dan Jaringan',
  date: 'Maret 2022',
  note: 'Sertifikat keahlian di bidang desain teknis dan jaringan komputer.',
};

export const aboutFacts = [
  { label: 'Lokasi', value: profile.shortLocation },
  { label: 'Pendidikan', value: 'S1 Informatika, Unsika' },
  { label: 'Fokus', value: 'Web & IT Support' },
  { label: 'GitHub', value: 'github.com/Bergaschyn', href: profile.github },
] as const;
