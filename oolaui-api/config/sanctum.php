<?php

return [
    'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', 'localhost,localhost:5173,127.0.0.1,127.0.0.1:5173,::1')),
    'guard' => ['web'],
    // Sanctum's global validity window, in minutes.
    'expiration' => (int) env('SANCTUM_EXPIRATION', 43200),
    // Explicit database expires_at value assigned when issuing each API token.
    'personal_access_token_expiration_days' => (int) env('SANCTUM_TOKEN_EXPIRATION_DAYS', 30),
    'token_prefix' => env('SANCTUM_TOKEN_PREFIX', ''),
    'middleware' => [
        'authenticate_session' => Laravel\Sanctum\Http\Middleware\AuthenticateSession::class,
        'encrypt_cookies' => Illuminate\Cookie\Middleware\EncryptCookies::class,
        'validate_csrf_token' => Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class,
    ],
];
