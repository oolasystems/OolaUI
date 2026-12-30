<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_design_themes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('token_set_id')->constrained('studio_design_token_sets')->cascadeOnDelete();
            $table->string('name', 120);
            $table->string('slug', 140);
            $table->string('mode', 20)->default('light');
            $table->text('description')->nullable();
            $table->boolean('is_system')->default(false);
            $table->boolean('is_default')->default(false);
            $table->timestamps();
            $table->unique(['token_set_id', 'slug'], 'sdt_theme_set_slug_unique');
            $table->index(['token_set_id', 'mode']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_design_themes');
    }
};
