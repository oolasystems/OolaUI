<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_design_token_exports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('token_set_id')->constrained('studio_design_token_sets')->cascadeOnDelete();
            $table->foreignId('theme_id')->nullable()->constrained('studio_design_themes')->nullOnDelete();
            $table->string('format', 20);
            $table->string('file_name', 180);
            $table->string('framework', 30)->default('agnostic');
            $table->string('status', 20)->default('generated');
            $table->json('metadata')->nullable();
            $table->foreignId('created_by')->nullable()->constrained('identity_users')->nullOnDelete();
            $table->timestamps();
            $table->index(['token_set_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_design_token_exports');
    }
};
