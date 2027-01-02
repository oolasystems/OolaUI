<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Identity\IdentityUser;
use App\Models\Identity\IdentityRole;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\PersonalAccessToken;

class AuthController extends Controller
{
    /**
     * Register a new Studio account and send its email verification notification.
     */
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:identity_users,email'],
            'password' => ['required', 'string', Password::min(8), 'confirmed'],
        ]);

        $user = IdentityUser::query()->create([
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'password' => $validated['password'],
        ]);

        $defaultRole = IdentityRole::query()->where('name', 'studio-user')->first();
        if ($defaultRole) {
            $user->assignedRoles()->syncWithoutDetaching([$defaultRole->getKey()]);
        }

        event(new Registered($user));

        return response()->json([
            'message' => 'Your account has been created. Please check your email and verify your address to activate your account.',
        ], 201);
    }

    /**
     * Verify an email address through a signed, expiring link sent by email.
     */
    public function verifyEmail(Request $request, int $id, string $hash)
    {
        abort_unless($request->hasValidSignature(), 403, 'This verification link is invalid or has expired.');

        $user = IdentityUser::query()->findOrFail($id);
        abort_unless(hash_equals(sha1($user->getEmailForVerification()), $hash), 403, 'This verification link is invalid.');

        if (! $user->hasVerifiedEmail()) {
            $user->markEmailAsVerified();
        }

        $frontend = rtrim((string) config('app.frontend_url', 'https://oolaui.oolasystems.com'), '/');

        return redirect()->away($frontend.'/login?verified=1');
    }

    /**
     * Authenticate an API client and issue a Sanctum personal access token.
     */
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
            'remember' => ['sometimes', 'boolean'],
        ]);

        if (! Auth::guard('web')->once([
            'email' => $credentials['email'],
            'password' => $credentials['password'],
        ])) {
            throw ValidationException::withMessages([
                'email' => [
                    'The supplied credentials could not be verified.',
                ],
            ]);
        }

        $user = Auth::guard('web')->user();

        if (! $user instanceof IdentityUser) {
            throw new \RuntimeException(
                'The authentication provider must return an IdentityUser model.'
            );
        }

        if (! $user->hasVerifiedEmail()) {
            throw ValidationException::withMessages([
                'email' => ['Please verify your email address before signing in. Check your inbox for the activation link.'],
            ]);
        }

        $tokenExpirationDays = max(1, (int) config('sanctum.personal_access_token_expiration_days', 30));
        $token = $user->createToken(
            'oolaui-api',
            ['*'],
            now()->addDays($tokenExpirationDays),
        )->plainTextToken;

        return response()->json([
            'message' => 'Authenticated successfully.',
            'data' => [
                'user' => $user,
                'token' => $token,
                'token_type' => 'Bearer',
            ],
        ]);
    }

    /**
     * Return the authenticated user for a valid Bearer token.
     */
    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'data' => [
                'user' => $request->user(),
            ],
        ]);
    }


    /**
     * Update the authenticated user's basic profile details.
     */
    public function updateProfile(Request $request): JsonResponse
    {
        /** @var IdentityUser $user */
        $user = $request->user();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:identity_users,email,'.$user->getKey()],
        ]);

        $user->fill($validated);
        $user->save();

        return response()->json([
            'message' => 'Profile updated successfully.',
            'data' => ['user' => $user->fresh()],
        ]);
    }

    /**
     * Change the authenticated user's password.
     */
    public function updatePassword(Request $request): JsonResponse
    {
        /** @var IdentityUser $user */
        $user = $request->user();

        $validated = $request->validate([
            'current_password' => ['required', 'string', 'current_password'],
            'password' => ['required', 'string', Password::min(8), 'confirmed'],
        ]);

        $user->forceFill([
            'password' => $validated['password'],
        ])->save();

        return response()->json([
            'message' => 'Password changed successfully.',
        ]);
    }

    /**
     * Store or replace the authenticated user's profile photo.
     */
    public function updateProfilePhoto(Request $request): JsonResponse
    {
        /** @var IdentityUser $user */
        $user = $request->user();

        $validated = $request->validate([
            'photo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $oldPath = $user->avatar_path;
        $path = $validated['photo']->store('profile-photos/'.$user->getKey(), 'public');

        $user->forceFill(['avatar_path' => $path])->save();

        if ($oldPath && $oldPath !== $path) {
            Storage::disk('public')->delete($oldPath);
        }

        return response()->json([
            'message' => 'Profile photo updated successfully.',
            'data' => ['user' => $user->fresh()],
        ]);
    }

    /**
     * Remove the authenticated user's profile photo.
     */
    public function removeProfilePhoto(Request $request): JsonResponse
    {
        /** @var IdentityUser $user */
        $user = $request->user();

        if ($user->avatar_path) {
            Storage::disk('public')->delete($user->avatar_path);
            $user->forceFill(['avatar_path' => null])->save();
        }

        return response()->json([
            'message' => 'Profile photo removed successfully.',
            'data' => ['user' => $user->fresh()],
        ]);
    }

    /**
     * Revoke the current Sanctum personal access token.
     */
    public function logout(Request $request): JsonResponse
    {
        $user = $request->user();

        $currentToken = $user?->currentAccessToken();

        if ($currentToken instanceof PersonalAccessToken) {
            $currentToken->delete();
        }

        return response()->json([
            'message' => 'Signed out successfully.',
        ]);
    }
}
