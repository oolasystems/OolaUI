<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_projects', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('identity_users')->cascadeOnDelete();
            $table->foreignId('template_id')->nullable()->constrained('studio_templates')->nullOnDelete();
            $table->foreignId('application_shell_id')->nullable()->constrained('studio_application_shells')->nullOnDelete();
            $table->string('name', 120);
            $table->string('slug', 140);
            $table->string('project_type', 30)->default('web');
            $table->string('language', 40)->default('TypeScript');
            $table->string('framework', 60)->default('React + Vite');
            $table->json('tech_stack')->nullable();
            $table->json('shell_layout')->nullable();
            $table->text('description')->nullable();
            $table->string('workspace_path', 500);
            $table->string('status', 20)->default('active');
            $table->timestamps();
            $table->unique(['user_id', 'slug'], 'studio_projects_user_slug_unique');
            $table->index(['user_id', 'updated_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_projects');
    }
};
