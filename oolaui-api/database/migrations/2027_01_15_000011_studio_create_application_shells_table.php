<?php
use Illuminate\Database\Migrations\Migration; use Illuminate\Database\Schema\Blueprint; use Illuminate\Support\Facades\Schema;
return new class extends Migration { public function up(): void { Schema::create('studio_application_shells', function(Blueprint $table): void {
$table->id(); $table->string('name',120); $table->string('slug',140)->unique(); $table->string('category',60)->default('Application'); $table->text('description')->nullable(); $table->json('layout'); $table->boolean('is_system')->default(false); $table->boolean('is_active')->default(true); $table->foreignId('created_by')->nullable()->constrained('identity_users')->nullOnDelete(); $table->timestamps(); $table->index(['is_system','is_active']); $table->index(['created_by','updated_at']); }); }
public function down(): void { Schema::dropIfExists('studio_application_shells'); } };
