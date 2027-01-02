<?php

namespace Tests\Feature\Identity;

use App\Models\Identity\IdentityUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\URL;
use Tests\TestCase;

class AuthenticationApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_cannot_access_authenticated_studio_endpoints(): void
    {
        $this->getJson('/api/v1/auth/me')->assertUnauthorized();
        $this->getJson('/api/v1/templates')->assertUnauthorized();
    }

    public function test_user_can_login_and_read_own_profile(): void
    {
        $user = IdentityUser::factory()->create([
            'email' => 'studio@example.com',
            'password' => 'secret-password',
        ]);

        $this->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/v1/auth/login', [
                'email' => $user->email,
                'password' => 'secret-password',
            ])
            ->assertOk()
            ->assertJsonPath('data.user.id', $user->id);

        $this->withHeader('Origin', 'http://localhost:5173')
            ->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('data.user.email', $user->email);
    }

    public function test_login_issues_a_bearer_token_with_a_configured_expiry(): void
    {
        config(['sanctum.personal_access_token_expiration_days' => 30]);
        $user = IdentityUser::factory()->create([
            'email' => 'expiry@example.com',
            'password' => 'secret-password',
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => $user->email, 'password' => 'secret-password',
        ])->assertOk()->assertJsonPath('data.token_type', 'Bearer');

        $token = $user->tokens()->latest('id')->firstOrFail();
        $this->assertNotNull($token->expires_at);
        $this->assertTrue($token->expires_at->between(now()->addDays(29), now()->addDays(31)));
    }

    public function test_invalid_credentials_are_rejected(): void
    {
        IdentityUser::factory()->create([
            'email' => 'studio@example.com',
            'password' => 'correct-password',
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => 'studio@example.com',
            'password' => 'incorrect-password',
        ])->assertUnprocessable()->assertJsonValidationErrors('email');
    }

    public function test_authenticated_user_can_logout(): void
    {
        $user = IdentityUser::factory()->create();

        $this->actingAs($user)
            ->withHeader('Origin', 'http://localhost:5173')
            ->postJson('/api/v1/auth/logout')
            ->assertOk()
            ->assertJsonPath('message', 'Signed out successfully.');
    }

    public function test_guest_can_register_and_receives_email_verification_notification(): void
    {
        Notification::fake();

        $response = $this->postJson('/api/v1/auth/register', [
            'name' => 'New Studio User',
            'email' => 'new-user@example.com',
            'password' => 'secure-password-123',
            'password_confirmation' => 'secure-password-123',
        ]);

        $response->assertCreated()
            ->assertJsonPath('message', 'Your account has been created. Please check your email and verify your address to activate your account.');

        $user = IdentityUser::query()->where('email', 'new-user@example.com')->firstOrFail();
        $this->assertNull($user->email_verified_at);
        Notification::assertSentTo($user, VerifyEmail::class);
    }

    public function test_unverified_user_cannot_login(): void
    {
        $user = IdentityUser::factory()->unverified()->create([
            'email' => 'pending@example.com',
            'password' => 'secure-password-123',
        ]);

        $this->postJson('/api/v1/auth/login', [
            'email' => $user->email,
            'password' => 'secure-password-123',
        ])->assertUnprocessable()->assertJsonValidationErrors('email');
    }

    public function test_signed_verification_link_activates_account(): void
    {
        $user = IdentityUser::factory()->unverified()->create();
        $url = URL::temporarySignedRoute(
            'verification.verify',
            now()->addMinutes(60),
            ['id' => $user->id, 'hash' => sha1($user->getEmailForVerification())],
        );

        $this->get($url)->assertRedirect('https://oolaui.oolasystems.com/login?verified=1');
        $this->assertNotNull($user->fresh()->email_verified_at);
    }

    public function test_registration_rejects_duplicate_email_and_mismatched_password_confirmation(): void
    {
        IdentityUser::factory()->create(['email' => 'existing@example.com']);

        $this->postJson('/api/v1/auth/register', [
            'name' => 'Duplicate User',
            'email' => 'existing@example.com',
            'password' => 'secure-password-123',
            'password_confirmation' => 'secure-password-123',
        ])->assertUnprocessable()->assertJsonValidationErrors('email');

        $this->postJson('/api/v1/auth/register', [
            'name' => 'New User',
            'email' => 'new@example.com',
            'password' => 'secure-password-123',
            'password_confirmation' => 'different-password',
        ])->assertUnprocessable()->assertJsonValidationErrors('password');
    }
}
