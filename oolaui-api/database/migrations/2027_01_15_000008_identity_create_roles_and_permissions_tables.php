<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('identity_roles', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 80)->unique();
            $table->string('label');
            $table->text('description')->nullable();
            $table->boolean('is_system')->default(false);
            $table->timestamps();
        });

        Schema::create('identity_permissions', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 120)->unique();
            $table->string('label');
            $table->string('group', 80)->index();
            $table->timestamps();
        });

        Schema::create('identity_role_user', function (Blueprint $table): void {
            $table->foreignId('role_id')->constrained('identity_roles')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('identity_users')->cascadeOnDelete();
            $table->primary(['role_id', 'user_id']);
            $table->timestamps();
        });

        Schema::create('identity_permission_role', function (Blueprint $table): void {
            $table->foreignId('permission_id')->constrained('identity_permissions')->cascadeOnDelete();
            $table->foreignId('role_id')->constrained('identity_roles')->cascadeOnDelete();
            $table->primary(['permission_id', 'role_id']);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('identity_permission_role');
        Schema::dropIfExists('identity_role_user');
        Schema::dropIfExists('identity_permissions');
        Schema::dropIfExists('identity_roles');
    }
};
