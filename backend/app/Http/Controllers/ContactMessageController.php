<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ContactMessageController extends Controller
{

    // =====================================
    // MENYIMPAN PESAN PENGUNJUNG
    // =====================================

    public function store(Request $request)
    {

        $data = $request->validate([

            'nama' => [
                'required',
                'string',
                'max:100'
            ],

            'email' => [
                'required',
                'string',
                'email',
                'max:254'
            ],

            'pesan' => [
                'required',
                'string',
                'max:5000'
            ],

        ]);


        DB::table('contact_messages')->insert([

            ...$data,

            'created_at' => now(),

            'updated_at' => now(),

        ]);


        return response()->json([

            'message' => 'Pesan berhasil dikirim.'

        ], 201);

    }


    // =====================================
    // HAPUS SATU PESAN
    // =====================================

    public function destroy(Request $request, int $id)
    {

        $deleted = DB::table('contact_messages')
            ->where('id', $id)
            ->delete();


        // Menghitung jumlah pesan tersisa

        $total = DB::table('contact_messages')
            ->count();


        // Menyesuaikan halaman setelah penghapusan

        $last = max(
            1,
            (int) ceil($total / 5)
        );

        $page = max(
            1,
            min(
                $last,
                $request->integer('halaman_pesan', 1)
            )
        );


        $url = route('admin.dashboard', [
            'halaman_pesan' => $page
        ]);


        return redirect($url . '#pesan-masuk')
            ->with(
                'info_pesan',

                $deleted
                    ? 'Pesan berhasil dihapus.'
                    : 'Pesan sudah tidak ada.'
            );

    }


    // =====================================
    // HAPUS SEMUA PESAN
    // =====================================

    public function destroyAll(Request $request)
    {

        $data = $request->validate([

            'konfirmasi' => [
                'required',
                'accepted'
            ],

            'sampai_id' => [
                'required',
                'integer',
                'min:1'
            ],

        ]);


        $deleted = DB::table('contact_messages')

            ->where(
                'id',
                '<=',
                $data['sampai_id']
            )

            ->delete();


        return redirect(
            route('admin.dashboard') . '#pesan-masuk'
        )

        ->with(
            'info_pesan',
            "$deleted pesan dihapus."
        );

    }

}