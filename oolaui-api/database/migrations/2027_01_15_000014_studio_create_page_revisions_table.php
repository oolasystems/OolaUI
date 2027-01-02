<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_page_revisions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('page_id')->constrained('studio_pages')->cascadeOnDelete();
            $table->unsignedInteger('revision_number');
            $table->json('content');
            $table->foreignId('created_by')->nullable()->constrained('identity_users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['page_id', 'revision_number'], 'studio_page_revisions_page_revision_unique');
            $table->index(['page_id', 'created_at'], 'studio_page_revisions_page_created_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_page_revisions');
    }
};
