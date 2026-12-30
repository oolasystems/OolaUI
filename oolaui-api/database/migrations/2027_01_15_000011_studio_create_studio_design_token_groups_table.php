<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('studio_design_token_groups', function (Blueprint $table) {
            $table->id();
            $table->foreignId('token_set_id')->constrained('studio_design_token_sets')->cascadeOnDelete();
            $table->foreignId('parent_id')->nullable()->constrained('studio_design_token_groups')->nullOnDelete();
            $table->string('group_key', 100);
            $table->string('label', 120);
            $table->text('description')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->unique(['token_set_id', 'group_key'], 'sdtg_set_group_unique');
            $table->index(['token_set_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('studio_design_token_groups');
    }
};
