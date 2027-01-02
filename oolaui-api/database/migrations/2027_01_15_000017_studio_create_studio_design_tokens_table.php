<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_design_tokens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('token_set_id')->constrained('studio_design_token_sets')->cascadeOnDelete();
            $table->foreignId('group_id')->nullable()->constrained('studio_design_token_groups')->nullOnDelete();
            $table->foreignId('reference_token_id')->nullable()->constrained('studio_design_tokens')->restrictOnDelete();
            $table->string('token_key', 160);
            $table->string('label', 160);
            $table->string('layer', 20)->default('primitive');
            $table->string('token_type', 40)->default('string');
            $table->longText('value')->nullable();
            $table->text('description')->nullable();
            $table->json('metadata')->nullable();
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->unique(['token_set_id', 'token_key'], 'sdt_token_set_key_unique');
            $table->index(['token_set_id', 'layer', 'token_type']);
            $table->index(['group_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_design_tokens');
    }
};
