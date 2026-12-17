<?php

use App\Models\Skill;
use App\Models\ProjectCategory;
use App\Models\Project;
use App\Models\Experience;
use App\Models\Organization;
use App\Models\Education;
use App\Models\Certification;
use App\Models\Tool;
use App\Models\Statistic;
use App\Models\Profile;

$text = 'required|string|max:255';

$opt = 'nullable|string|max:255';

$long = 'nullable|string|max:6000';

$link = 'nullable|url:http,https|max:2000';

$icon = 'nullable|in:Braces,MonitorSmartphone,Cpu,Database,FolderOpen,Users,Wrench,Globe,Code,Layers';

$image = 'nullable|image|mimes:jpg,jpeg,png,webp|max:10240|prohibited_if:remove_image,1';

return [

    // SKILLS

    'skills' => [

        'Keahlian',

        Skill::class,

        [
            'title' => ['Keahlian', $text],

            'icon' => ['Ikon', $icon],

            'size' => [
                'Ukuran',
                'required|in:small,large'
            ],

            'description' => ['Deskripsi', $long],

            'chips' => ['Teknologi', $long],
        ],

    ],


    // KATEGORI PROJECT

    'categories' => [

        'Kategori proyek',

        ProjectCategory::class,

        [
            'name' => ['Nama kategori', $text],

            'label' => ['Label filter', $text],

            'color' => [
                'Warna',
                'required|in:orange,teal,blue'
            ],

            'description' => ['Deskripsi', $long],

            'image' => ['Sampul', $image],

            'image_alt' => ['Teks alternatif gambar', $opt],
        ],

    ],


    // PROJECT

    'projects' => [

        'Proyek',

        Project::class,

        [
            'title' => ['Judul proyek', $text],

            'project_category_id' => [
                'Kategori',
                'required|integer|exists:project_categories,id'
            ],

            'code' => ['Kode unik', $text],

            'variant' => [
                'Desain cadangan (1–8)',
                'required|integer|between:1,8'
            ],

            'description' => ['Deskripsi', $long],

            'tags' => ['Tag', $long],

            'github_url' => ['GitHub', $link],

            'demo_url' => ['Demo', $link],

            'image' => ['Gambar proyek', $image],
        ],

    ],


    // EXPERIENCE

    'experiences' => [

        'Pengalaman',

        Experience::class,

        [
            'company' => ['Perusahaan', $text],

            'position' => ['Posisi', $text],

            'period' => ['Periode', $text],

            'responsibilities' => [
                'Tanggung jawab',
                $long
            ],
        ],

    ],


    // ORGANISASI

    'organizations' => [
    'Organisasi',
    Organization::class,
    [
        'name' => [
            'Nama organisasi',
            $text
        ],

        'position' => [
            'Jabatan',
            $text
        ],

        'period' => [
            'Periode',
            $opt
        ],

        'description' => [
            'Deskripsi',
            $long
        ],

        'image' => [
            'Foto Sertifikat Organisasi',
            $image
        ],
    ]
],


    // PENDIDIKAN

    'education' => [

        'Pendidikan',

        Education::class,

        [
            'school' => ['Sekolah atau kampus', $text],

            'degree' => ['Jurusan', $text],

            'period' => ['Periode', $text],

            'status' => ['Status', $opt],

            'is_current' => [
                'Masih berjalan',
                'required|boolean'
            ],

            'description' => ['Catatan', $long],
        ],

    ],


    // SERTIFIKAT

    'certifications' => [

        'Sertifikat',

        Certification::class,

        [
            'title' => ['Judul', $text],

            'issuer' => ['Penerbit', $opt],

            'date' => ['Tanggal', $opt],

            'description' => ['Deskripsi', $long],

            'certificate_url' => [
                'Link sertifikat',
                $link
            ],

            'image' => ['Gambar sertifikat', $image],
        ],

    ],


    // TOOLS

    'tools' => [

        'Tools',

        Tool::class,

        [
            'name' => ['Nama alat', $text],

            'icon' => ['Ikon', $icon],
        ],

    ],


    // STATISTIK

    'statistics' => [

        'Statistik',

        Statistic::class,

        [
            'label' => ['Keterangan', $text],

            'value' => ['Angka atau nilai', $text],
        ],

    ],


    // CV DAN TEKS WEBSITE

    'extras' => [

        'CV dan teks',

        Profile::class,

        [
            'cv' => [
                'CV publik (PDF)',
                'nullable|file|mimes:pdf|max:2048|prohibited_if:remove_cv,1'
            ],

            'hero_tags' => [
                'Label di bawah nama',
                $long
            ],

            'about_facts' => [
                'Fakta singkat (Label | Isi)',
                $long
            ],

            'aboutTitle' => [
                'Judul tentang saya',
                $opt
            ],

            'skillTitle' => [
                'Judul keahlian',
                $opt
            ],

            'projectTitle' => [
                'Judul proyek',
                $opt
            ],

            'projectNote' => [
                'Catatan proyek',
                $long
            ],

            'experienceTitle' => [
                'Judul pengalaman',
                $opt
            ],

            'educationTitle' => [
                'Judul pendidikan',
                $opt
            ],

            'contactTitle' => [
                'Judul kontak',
                $opt
            ],
        ],

    ],

];