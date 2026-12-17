<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();

            $table->foreignId('project_category_id')
                ->constrained('project_categories')
                ->restrictOnDelete();

            $table->string('code')->unique();

            $table->string('title');

            $table->text('description')->nullable();

            $table->string('image')->nullable();

            $table->json('tags')->nullable();

            $table->text('github_url')->nullable();

            $table->text('demo_url')->nullable();

            $table->unsignedTinyInteger('variant')->default(1);

            $table->unsignedInteger('sort_order')->default(0);

            $table->boolean('is_active')->default(true);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};