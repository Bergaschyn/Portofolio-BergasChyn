<?php

namespace App\Http\Controllers;

use App\Models\Profile;
use App\Models\ProjectCategory;
use App\Models\Project;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class ContentController extends Controller
{
    // Mengambil konfigurasi menu

    private function settings($section)
    {
        $menus = config('portfolio');

        abort_unless(isset($menus[$section]), 404);

        [$title, $model, $fields] = $menus[$section];

        if ($section !== 'extras') {

            $fields['sort_order'] = [
                'Urutan',
                'required|integer|min:0|max:999999'
            ];

            $fields['is_active'] = [
                'Aktif',
                'required|boolean'
            ];
        }

        return [$title, $model, $fields];
    }


    // Mengambil data berdasarkan ID

    private function item($model, $id)
    {
        if ($model === Profile::class) {

            abort_if($id !== null, 404);

            return Profile::firstOrFail();
        }

        return $id === null
            ? new $model
            : $model::findOrFail($id);
    }


    // Menampilkan halaman tambah dan edit

    public function form($section, $id = null)
    {
        [$title, $model, $fields] =
            $this->settings($section);

        if (
            $section === 'extras'
            && !Profile::exists()
        ) {
            return to_route('admin.profile.edit')
                ->withErrors([
                    'Simpan profil terlebih dahulu.'
                ]);
        }

        $item = $this->item($model, $id);

        $rows = $section === 'extras'
            ? []
            : $model::orderBy('sort_order')
                ->orderBy('id')
                ->get();

        $categories = $section === 'projects'
            ? ProjectCategory::orderBy('name')
                ->pluck('name', 'id')
            : [];

        $values = $item->toArray()
            + ($item->section_texts ?? [])
            + [
                'is_active' => 1,
                'is_current' => 0,
                'sort_order' => 0,
                'variant' => 1,
            ];

        if ($section === 'extras') {

            $values['about_facts'] =
                collect($item->about_facts)
                    ->map(
                        fn ($x) =>
                            $x['label'].' | '.$x['value']
                    )
                    ->all();
        }

        return view('admin.content', compact(
            'title',
            'section',
            'fields',
            'rows',
            'categories',
            'values',
            'id'
        ));
    }


    // Menyimpan data baru atau perubahan

    public function save(
        Request $request,
        $section,
        $id = null
    ) {
        [, $model, $fields] =
            $this->settings($section);

        $item = $this->item($model, $id);

        $rules = array_map(
            fn ($field) => $field[1],
            $fields
        );


        // Validasi kode project

        if ($item instanceof Project) {

            $rules['code'] = [
                'required',
                'string',
                'max:255',

                Rule::unique('projects', 'code')
                    ->ignore($item),
            ];
        }


        // Menentukan jenis file

        $file = $section === 'extras'
            ? 'cv'
            : 'image';

        $remove = 'remove_'.$file;

        if (isset($fields[$file])) {

            $rules[$remove] = 'sometimes|boolean';
        }


        // Validasi input

        $data = $request->validate(

            $rules,

            [
                'required' =>
                    'Kolom :attribute wajib diisi.',

                'code.unique' =>
                    'Kode proyek sudah dipakai.',

                'url' =>
                    'Gunakan URL lengkap http:// atau https://.',

                'prohibited_if' =>
                    'Pilih ganti atau hapus file, cukup satu.',

                'max.file' =>
                    'Batas file 2 MB.',
            ],

            array_map(
                fn ($field) => $field[0],
                $fields
            )
        );

        unset($data[$file], $data[$remove]);


        // Mengubah input per baris menjadi array

        foreach ([
            'chips',
            'tags',
            'responsibilities',
            'hero_tags',
            'about_facts'
        ] as $key) {

            if (array_key_exists($key, $data)) {

                $data[$key] = collect(
                    preg_split('/\R/u', $data[$key] ?? '')
                )
                    ->map(fn ($x) => trim($x))
                    ->reject(fn ($x) => $x === '')
                    ->values()
                    ->all();
            }
        }


        // Mengatur CV dan teks tambahan

        if ($section === 'extras') {

            if (isset($data['about_facts'])) {

                $data['about_facts'] = array_map(

                    function ($line) {

                        [$label, $value] = array_map(
                            'trim',
                            explode('|', $line, 2)
                                + [1 => '']
                        );

                        if (
                            $label === ''
                            || $value === ''
                        ) {
                            throw ValidationException::withMessages([
                                'about_facts' =>
                                    'Gunakan format Label | Isi.'
                            ]);
                        }

                        return compact('label', 'value');
                    },

                    $data['about_facts']
                );
            }

            $texts = $item->section_texts ?? [];

            foreach (
                array_diff(
                    array_keys($data),
                    ['hero_tags', 'about_facts']
                ) as $key
            ) {
                $texts[$key] = $data[$key];

                unset($data[$key]);
            }

            $data['section_texts'] = $texts;
        }


        // Upload gambar atau CV

        $old = null;
        $new = null;

        if (
            isset($fields[$file])
            && (
                $request->hasFile($file)
                || $request->boolean($remove)
            )
        ) {

            $old = $item->$file;

            if ($request->hasFile($file)) {

                $new = $request
                    ->file($file)
                    ->store('media', 'public');

                if (!$new) {

                    return back()
                        ->withErrors([
                            'Gagal menyimpan file.'
                        ])
                        ->withInput();
                }
            }

            $data[$file] = $new;
        }


        // Simpan database

        try {

            $item->fill($data)->saveOrFail();

        } catch (\Throwable $e) {

            $this->cleanup($new);

            throw $e;
        }

        $this->cleanup($old);

        return to_route('admin.content', $section)
            ->with('status', 'Data berhasil disimpan.');
    }


    // Menghapus file yang tidak digunakan

    private function cleanup($path)
    {
        if (
            $path
            && str_starts_with($path, 'media/')
        ) {
            Storage::disk('public')->delete($path);
        }
    }


    // Mengaktifkan dan menonaktifkan data

    public function toggle($section, $id)
    {
        [, $model] = $this->settings($section);

        $item = $this->item($model, $id);

        $item->update([
            'is_active' => !$item->is_active
        ]);

        return to_route('admin.content', $section)
            ->with('status', 'Status diperbarui.');
    }


    // Menghapus data

    public function destroy($section, $id)
    {
        [, $model] = $this->settings($section);

        $item = $this->item($model, $id);

        if (
            $item instanceof ProjectCategory
            && $item->projects()->exists()
        ) {

            return back()->withErrors([
                'Pindahkan atau hapus proyek di kategori ini dahulu.'
            ]);
        }

        $item->deleteOrFail();

        $this->cleanup($item->image ?? null);

        return to_route('admin.content', $section)
            ->with('status', 'Data dihapus.');
    }


    // Download CV

    public function cv()
    {
        $path = Profile::value('cv');

        $disk = Storage::disk('public');

        abort_unless(
            $path
            && str_starts_with($path, 'media/')
            && $disk->exists($path),
            404
        );

        return $disk->download($path, 'CV.pdf');
    }


    // API UNTUK FRONTEND REACT

    public function portfolio()
    {
        $profile = Profile::first();

        $out = [
            'profile' =>
                $profile?->only($profile->getFillable())
                ?? []
        ];

        foreach (
            config('portfolio') as $key => [, $model]
        ) {

            if ($key === 'extras') {
                continue;
            }

            $out[$key] = $model::where(
                'is_active',
                true
            )
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->map(
                    fn ($row) => $row->only([
                        'id',
                        ...$row->getFillable()
                    ])
                )
                ->all();
        }


        // Mengelompokkan project berdasarkan kategori

        $groups = collect($out['projects'])
            ->groupBy('project_category_id');

        unset($out['projects']);

        foreach ($out['categories'] as &$category) {

            $category['projects'] = $groups
                ->get($category['id'], collect())
                ->values()
                ->all();
        }

        unset($category);


        // Membuat URL gambar

        array_walk_recursive(

            $out,

            function (&$value, $key) {

                if (
                    in_array(
                        $key,
                        ['image', 'photo', 'about_photo'],
                        true
                    )
                    && $value
                    && !str_starts_with($value, '/')
                ) {

                    $value = asset('storage/'.$value);
                }
            }
        );


        // Membuat URL download CV

        $out['profile']['cv'] =
            !empty($out['profile']['cv'])
                ? route('cv')
                : null;

        return response()
            ->json($out)
            ->header('Cache-Control', 'no-store');
    }
}