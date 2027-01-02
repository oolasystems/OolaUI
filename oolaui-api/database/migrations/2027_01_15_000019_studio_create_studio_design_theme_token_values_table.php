<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_design_theme_token_values', function (Blueprint $table) {
            $table->id();
            $table->foreignId('theme_id')->constrained('studio_design_themes')->cascadeOnDelete();
            $table->foreignId('token_id')->constrained('studio_design_tokens')->cascadeOnDelete();
            $table->longText('value')->nullable();
            $table->timestamps();
            $table->unique(['theme_id', 'token_id'], 'sdt_theme_token_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_design_theme_token_values');
    }
};
