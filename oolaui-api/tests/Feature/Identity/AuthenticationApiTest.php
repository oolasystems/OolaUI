<?php

namespace Tests\Feature\Identity;

use App\Models\Identity\IdentityUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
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
}
