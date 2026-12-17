<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class BuatAdmin extends Command
{
    protected $signature = 'admin:akun';

    protected $description =
        'Membuat akun admin pertama';

    public function handle(): int
    {
        // Mengecek apakah admin sudah tersedia
        if (User::where('is_admin', true)->exists()) {

            $this->warn('Akun admin sudah ada.');

            return self::FAILURE;
        }

        // Meminta email
        $email = Str::lower(
            trim((string) $this->ask('Email admin'))
        );

        // Validasi email
        if (
            !filter_var($email, FILTER_VALIDATE_EMAIL)
            || User::where('email', $email)->exists()
        ) {

            $this->error(
                'Email tidak valid atau sudah dipakai.'
            );

            return self::FAILURE;
        }

        // Meminta password
        $password = (string) $this->secret(
            'Kata sandi minimal 12 karakter',
            false
        );

        // Konfirmasi password
        $confirm = (string) $this->secret(
            'Ulangi kata sandi',
            false
        );

        // Validasi password
        if (
            mb_strlen($password) < 12
            || strlen($password) > 72
            || $password !== $confirm
        ) {

            $this->error(
                'Minimal 12 karakter, maksimal 72 byte, dan harus sama.'
            );

            return self::FAILURE;
        }

        // Menyimpan admin ke database
        $admin = new User();

        $admin->name = 'Admin';

        $admin->email = $email;

        $admin->password = Hash::make($password);

        $admin->is_admin = true;

        $admin->save();

        $this->info(
            'Akun admin berhasil dibuat.'
        );

        return self::SUCCESS;
    }
}