<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Identity\IdentityRole;
use App\Models\Identity\IdentityUser;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PlatformAccessController extends Controller
{
    public function users(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'string', 'max:120'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $users = IdentityUser::query()
            ->with('assignedRoles:id,name,label')
            ->when($validated['search'] ?? null, function ($query, string $search): void {
                $query->where(fn ($builder) => $builder
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%"));
            })
            ->orderBy('name')
            ->paginate(20);

        $users->getCollection()->transform(function (IdentityUser $user): array {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'email_verified_at' => $user->email_verified_at,
                'roles' => $user->assignedRoles->pluck('name')->values(),
                'permissions' => $user->permissions,
                'created_at' => $user->created_at,
            ];
        });

        return response()->json(['data' => $users->items(), 'meta' => [
            'current_page' => $users->currentPage(),
            'last_page' => $users->lastPage(),
            'total' => $users->total(),
        ]]);
    }

    public function roles(): JsonResponse
    {
        $roles = IdentityRole::query()->with('permissions:id,name,label,group')->orderBy('label')->get();

        return response()->json(['data' => $roles->map(fn (IdentityRole $role): array => [
            'id' => $role->id,
            'name' => $role->name,
            'label' => $role->label,
            'description' => $role->description,
            'is_system' => $role->is_system,
            'permissions' => $role->permissions->pluck('name')->values(),
        ])]);
    }

    public function updateUserRoles(Request $request, IdentityUser $user): JsonResponse
    {
        $validated = $request->validate([
            'roles' => ['required', 'array', 'max:20'],
            'roles.*' => ['integer', 'distinct', Rule::exists('identity_roles', 'id')],
        ]);

        if ($request->user()->is($user) && ! in_array(
            IdentityRole::query()->where('name', 'platform-admin')->value('id'),
            $validated['roles'],
            true,
        )) {
            return response()->json(['message' => 'You cannot remove your own platform administrator access.'], 422);
        }

        $user->assignedRoles()->sync($validated['roles']);

        return response()->json([
            'message' => 'User roles updated successfully.',
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'roles' => $user->fresh()->roles,
                    'permissions' => $user->fresh()->permissions,
                ],
            ],
        ]);
    }
}
