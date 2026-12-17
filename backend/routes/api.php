<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactMessageController;

Route::post('/pesan', [
    ContactMessageController::class,
    'store'
])->middleware('throttle:5,1');