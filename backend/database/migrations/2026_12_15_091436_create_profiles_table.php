<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();

            $table->string('name');
            $table->string('role');

            $table->string('photo')->nullable();
            $table->string('about_photo')->nullable();

            $table->text('description')->nullable();
            $table->longText('about')->nullable();
            $table->text('quote')->nullable();

            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('whatsapp')->nullable();
            $table->string('location')->nullable();

            $table->string('github')->nullable();
            $table->string('linkedin')->nullable();
            $table->string('instagram')->nullable();

            $table->string('availability')->nullable();
            $table->string('cv')->nullable();

            $table->json('hero_tags')->nullable();
            $table->json('about_facts')->nullable();
            $table->json('section_texts')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};