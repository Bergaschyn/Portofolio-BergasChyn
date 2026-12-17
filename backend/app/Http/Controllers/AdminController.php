<?php

namespace App\Http\Controllers;

use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\Skill;
use App\Models\Experience;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    // Menampilkan halaman login
    public function form(Request $request)
    {
        if ($request->user()?->is_admin) {
            return to_route('admin.dashboard');
        }

        return view('admin.login');
    }

    // Memproses login admin
    public function login(Request $request)
    {
        $key = 'admin-login:' . $request->ip();

        if (RateLimiter::tooManyAttempts($key, 5)) {

            $seconds = RateLimiter::availableIn($key);

            return to_route('admin.login')->withErrors([
                'email' => "Terlalu banyak percobaan. Coba lagi dalam $seconds detik.",
            ]);
        }

        $data = $request->validate([
            'email' => [
                'required',
                'email',
                'max:254',
            ],

            'password' => [
                'required',
                'string',
                'max:255',
            ],
        ]);

        $ok = Auth::attempt([
            'email' => Str::lower($data['email']),
            'password' => $data['password'],
            'is_admin' => true,
        ]);

        if (!$ok) {

            RateLimiter::hit($key, 60);

            return to_route('admin.login')
                ->withInput($request->only('email'))
                ->withErrors([
                    'email' => 'Email atau kata sandi salah.',
                ]);
        }

        RateLimiter::clear($key);

        $request->session()->regenerate();

        return to_route('admin.dashboard');
    }

    // Menampilkan dashboard
    public function dashboard()
    {
        $profile = Profile::first();

        $categories = ProjectCategory::with([
            'projects' => fn ($q) => $q
                ->orderBy('sort_order')
                ->orderBy('id'),
        ])
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $stats = [
            'Proyek' => Project::count(),
            'Kategori' => $categories->count(),
            'Keahlian' => Skill::count(),
            'Pengalaman' => Experience::count(),
        ];

        $pesanMasuk = \Illuminate\Support\Facades\DB::table(
    'contact_messages'
)
    ->latest('id')
    ->paginate(5, ['*'], 'halaman_pesan')
    ->fragment('pesan-masuk');


if (request()->boolean('hanya_pesan')) {

    return view(
        'admin.pesan',
        compact('pesanMasuk')
    );

}


return view(
    'admin.dashboard',
    compact(
        'profile',
        'categories',
        'stats',
        'pesanMasuk'
    )
);
    }

    // Logout admin
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return to_route('admin.login')
            ->with('status', 'Kamu sudah keluar.');
    }
}