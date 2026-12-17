<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ContentController;

use App\Http\Middleware\AdminOnly;


// HALAMAN DEFAULT LARAVEL

Route::get('/', function () {
    return view('welcome');
});


// API PUBLIK

Route::get(
    'api/portfolio',
    [ContentController::class, 'portfolio']
);

Route::get(
    'api/cv',
    [ContentController::class, 'cv']
)->name('cv');


// ADMIN

Route::prefix('admin')
    ->name('admin.')
    ->group(function () {

        // LOGIN

        Route::get(
            'login',
            [AdminController::class, 'form']
        )->name('login');

        Route::post(
            'login',
            [AdminController::class, 'login']
        )->name('login.store');


        // HALAMAN YANG MEMBUTUHKAN LOGIN

        Route::middleware([
            AdminOnly::class,
            'auth.session',
        ])->group(function () {

            // DASHBOARD

            Route::get(
                'dashboard',
                [AdminController::class, 'dashboard']
            )->name('dashboard');

            // =====================================
// HAPUS SEMUA PESAN
// =====================================

Route::delete('pesan/semua', [

    \App\Http\Controllers\ContactMessageController::class,
    'destroyAll'

])->name('pesan.destroyAll');


// =====================================
// HAPUS SATU PESAN
// =====================================

Route::delete('pesan/{id}', [

    \App\Http\Controllers\ContactMessageController::class,
    'destroy'

])->whereNumber('id')
  ->name('pesan.destroy');


            // LOGOUT

            Route::post(
                'logout',
                [AdminController::class, 'logout']
            )->name('logout');


            // PROFIL

            Route::get(
                'profil',
                [ProfileController::class, 'edit']
            )->name('profile.edit');

            Route::put(
                'profil',
                [ProfileController::class, 'update']
            )->name('profile.update');


            // SELURUH CRUD

            Route::controller(ContentController::class)
                ->prefix('konten/{section}')
                ->group(function () {

                    Route::get(
                        '{id?}',
                        'form'
                    )
                        ->whereNumber('id')
                        ->name('content');

                    Route::post(
                        '{id?}',
                        'save'
                    )
                        ->whereNumber('id')
                        ->name('save');

                    Route::patch(
                        '{id}',
                        'toggle'
                    )
                        ->whereNumber('id')
                        ->name('toggle');

                    Route::delete(
                        '{id}',
                        'destroy'
                    )
                        ->whereNumber('id')
                        ->name('destroy');

                });

        });

    });