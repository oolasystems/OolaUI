<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_pages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->nullable()->constrained('studio_projects')->cascadeOnDelete();
            $table->string('name', 120);
            $table->string('slug', 140);
            $table->text('description')->nullable();
            $table->foreignId('template_id')->nullable()->constrained('studio_templates')->nullOnDelete();
            $table->json('content');
            $table->foreignId('created_by')->nullable()->constrained('identity_users')->nullOnDelete();
            $table->timestamps();
            $table->index('created_by');
            $table->unique(['project_id', 'slug'], 'studio_pages_project_slug_unique');
            $table->index(['project_id', 'updated_at'], 'studio_pages_project_updated_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_pages');
    }
};
