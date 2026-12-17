<?php

namespace Database\Seeders;

use App\Models\Profile;
use App\Models\Skill;
use App\Models\ProjectCategory;
use App\Models\Project;
use App\Models\Experience;
use App\Models\Organization;
use App\Models\Education;
use App\Models\Certification;
use App\Models\Tool;
use App\Models\Statistic;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Mencegah data double
        $models = [
            Profile::class,
            Skill::class,
            ProjectCategory::class,
            Project::class,
            Experience::class,
            Organization::class,
            Education::class,
            Certification::class,
            Tool::class,
            Statistic::class,
        ];

        foreach ($models as $model) {
            if ($model::query()->exists()) {
                $this->command?->warn(
                    'Sudah ada konten. Impor dilewati.'
                );

                return;
            }
        }

        // Membaca data dari frontend React
        $path = database_path(
            'seeders/portfolio.json'
        );

        if (!is_file($path)) {
            throw new \RuntimeException(
                'Jalankan node export-portfolio.mjs dari folder React.'
            );
        }

        $data = json_decode(
            file_get_contents($path),
            true,
            512,
            JSON_THROW_ON_ERROR
        );

        DB::transaction(function () use ($data) {

            // ==================================
            // PROFILE
            // ==================================

            $p = $data['profile'];

            Profile::create([
                'name' => $p['name'],

                'role' => $p['role'],

                'location' => $p['location'],

                'phone' => $p['phone'],

                'whatsapp' => basename(
                    $p['whatsappHref']
                ),

                'email' => $p['email'],

                'github' => $p['github'],

                'availability' => $p['availability'],

                'description' =>
                    'Mahasiswa Universitas Singaperbangsa Karawang yang senang membangun dan merawat website. Berpengalaman mengembangkan website sekolah, mengajar Informatika, serta menangani kebutuhan teknis sehari-hari.',

                'about' =>
                    "Saya {$p['name']}, mahasiswa S1 Informatika semester 7 di Universitas Singaperbangsa Karawang. Sehari-hari saya dekat dengan dua hal: membangun website yang rapi dan mudah dipakai, serta membantu orang lain menyelesaikan masalah teknis.\n\n" .

                    "Pengalaman di SMKS Widya Nusantara mengajarkan saya bahwa website sekolah bukan sekadar tampilan — ia adalah pintu informasi untuk siswa, guru, dan orang tua. Di sana saya mengembangkan dan memelihara website sekolah sekaligus mengajar Informatika.\n\n" .

                    "Di luar kode, saya aktif di Himpunan Mahasiswa Informatika: memimpin kegiatan, merangkul relasi, dan belajar bahwa komunikasi yang baik sama pentingnya dengan solusi teknis.",

                'quote' =>
                    'Website yang baik terasa seperti ruang yang rapi: mudah dipahami, nyaman dipakai, dan membuat orang ingin kembali.',

                'hero_tags' => [
                    'S1 Informatika · Semester 7',
                    'Web Development',
                    'IT Support',
                ],

                'about_facts' => $data['aboutFacts'],

                'section_texts' => [
                    'firstName' => $p['firstName'],
                    'lastName' => $p['lastName'],
                    'shortLocation' => $p['shortLocation'],
                    'projectNote' => $data['projectNote'],
                ],
            ]);

            // ==================================
            // SKILLS
            // ==================================

            foreach ($data['skills'] as $i => $s) {
                Skill::create([
                    'title' => $s['title'],
                    'description' => $s['description'],
                    'icon' => $s['icon'],
                    'size' => $s['size'],
                    'chips' => $s['chips'] ?? [],
                    'sort_order' => $i + 1,
                ]);
            }

            // ==================================
            // PROJECT CATEGORIES DAN PROJECTS
            // ==================================

            foreach ($data['projectGroups'] as $i => $g) {

                $category = ProjectCategory::create([
                    'name' => $g['name'],
                    'label' => $g['label'],
                    'description' => $g['description'],
                    'image' => $g['image'] ?? null,
                    'image_alt' => $g['imageAlt'] ?? null,
                    'color' => $g['tone'],
                    'sort_order' => $i + 1,
                ]);

                foreach ($g['projects'] as $j => $project) {

                    $category->projects()->create([
                        'code' => $project['code'],
                        'title' => $project['title'],
                        'description' => $project['description'],
                        'tags' => $project['tags'],
                        'variant' => $project['variant'],
                        'sort_order' => $j + 1,
                    ]);

                }
            }

            // ==================================
            // EXPERIENCES
            // ==================================

            foreach ($data['experiences'] as $i => $e) {

                Experience::create([
                    'company' => $e['company'],
                    'position' => $e['role'],
                    'period' => $e['period'],
                    'responsibilities' => $e['points'],
                    'sort_order' => $i + 1,
                ]);

            }

            // ==================================
            // ORGANIZATIONS
            // ==================================

            foreach ($data['organizations'] as $i => $o) {

                Organization::create([
                    'name' => $o['organization'],
                    'position' => $o['role'],
                    'description' => $o['description'],
                    'sort_order' => $i + 1,
                ]);

            }

            // ==================================
            // EDUCATION
            // ==================================

            foreach ($data['education'] as $i => $e) {

                Education::create([
                    'school' => $e['school'],
                    'degree' => $e['degree'],
                    'period' => $e['period'],
                    'description' => $e['note'],
                    'status' => $e['status'],
                    'is_current' => $e['current'] ?? false,
                    'sort_order' => $i + 1,
                ]);

            }

            // ==================================
            // CERTIFICATIONS
            // ==================================

            $cert = $data['certification'];

            Certification::create([
                'title' => $cert['title'],
                'date' => $cert['date'],
                'description' => $cert['note'],
                'sort_order' => 1,
            ]);

            // ==================================
            // TOOLS
            // ==================================

            foreach ($data['tools'] as $i => $name) {

                Tool::create([
                    'name' => $name,
                    'sort_order' => $i + 1,
                ]);

            }

            // ==================================
            // STATISTICS
            // ==================================

            foreach ($data['stats'] as $i => $s) {

                Statistic::create([
                    'label' => $s['label'],
                    'value' => $s['value'],
                    'sort_order' => $i + 1,
                ]);

            }

        });

        $this->command?->info(
            'Data portofolio berhasil diimpor.'
        );
    }
}