<?php

namespace App\Http\Controllers;

use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class ProfileController extends Controller
{
    // Menampilkan halaman edit profil
    public function edit()
    {
        return view('admin.profile', [
            'profile' => Profile::firstOrNew([]),
        ]);
    }

    // Menyimpan perubahan profil
    public function update(Request $request)
    {
        $image = 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048';

        $data = $request->validate([

            'name' => 'required|string|max:255',

            'role' => 'required|string|max:255',

            'location' => 'nullable|string|max:255',

            'availability' => 'nullable|string|max:255',

            'email' => 'nullable|email|max:254',

            'phone' => 'nullable|string|max:30',

            'whatsapp' => [
                'nullable',
                'regex:/^[1-9][0-9]{7,14}$/',
            ],

            'github' => 'nullable|url:http,https|max:255',

            'linkedin' => 'nullable|url:http,https|max:255',

            'instagram' => 'nullable|url:http,https|max:255',

            'description' => 'nullable|string|max:2000',

            'about' => 'nullable|string|max:10000',

            'quote' => 'nullable|string|max:1000',

            'photo' => $image . '|prohibited_if:remove_photo,1',

            'about_photo' => $image . '|prohibited_if:remove_about_photo,1',

            'remove_photo' => 'sometimes|boolean',

            'remove_about_photo' => 'sometimes|boolean',

        ], [

            'required' => 'Kolom :attribute wajib diisi.',

            'email.email' => 'Periksa kembali alamat email.',

            'whatsapp.regex' => 'Gunakan kode negara tanpa + atau spasi, misalnya 6281234567890.',

            'url' => 'Tautan :attribute harus diawali http:// atau https://.',

            'image' => 'File harus berupa gambar.',

            'mimes' => 'Pilih gambar JPG, PNG, atau WebP.',

            'max.file' => 'Ukuran maksimal tiap foto 2 MB.',

            'prohibited_if' => 'Pilih salah satu, ganti atau hapus foto yang sama.',

        ], [

            'name' => 'nama',
            'role' => 'profesi',

        ]);

        $profile = Profile::firstOrNew([]);

        $profile->fill(
            Arr::except($data, [
                'photo',
                'about_photo',
                'remove_photo',
                'remove_about_photo',
            ])
        );

        $disk = Storage::disk('public');

        $new = [];
        $old = [];

        try {

            // Mengatur foto profil dan foto tentang saya
            foreach (['photo', 'about_photo'] as $field) {

                if (
                    !$request->hasFile($field)
                    && !$request->boolean("remove_$field")
                ) {
                    continue;
                }

                $old[] = $profile->$field;

                $profile->$field = null;

                // Upload foto baru
                if ($request->hasFile($field)) {

                    $path = $request
                        ->file($field)
                        ->store('profiles', 'public');

                    if (!$path) {

                        throw ValidationException::withMessages([
                            $field => 'Foto gagal disimpan. Periksa izin folder storage.',
                        ]);
                    }

                    $new[] = $path;

                    $profile->$field = $path;
                }
            }

            $profile->saveOrFail();

        } catch (\Throwable $e) {

            // Membersihkan foto baru jika penyimpanan gagal
            $disk->delete($new);

            throw $e;
        }

        // Menghapus foto lama setelah database berhasil diperbarui
        foreach (
            array_diff(
                $old,
                [$profile->photo, $profile->about_photo]
            ) as $path
        ) {

            if ($path && str_starts_with($path, 'profiles/')) {
                $disk->delete($path);
            }
        }

        return to_route('admin.profile.edit')
            ->with('status', 'Profil berhasil disimpan.');
    }
}