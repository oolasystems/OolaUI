<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DesignTokenController;
use App\Http\Controllers\Api\V1\PageController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\PublicEnquiryController;
use App\Http\Controllers\Api\V1\TemplateController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    Route::post('/contact', [PublicEnquiryController::class, 'contact'])->middleware('throttle:5,1');
    Route::post('/request-demo', [PublicEnquiryController::class, 'demo'])->middleware('throttle:5,1');

    Route::prefix('auth')->middleware('throttle:5,1')->group(function (): void {
        Route::post('/register', [AuthController::class, 'register']);
        Route::get('/verify-email/{id}/{hash}', [AuthController::class, 'verifyEmail'])
            ->middleware('signed')
            ->name('verification.verify');
        Route::post('/login', [AuthController::class, 'login']);
    });

    Route::middleware('auth:sanctum')->group(function (): void {
        Route::prefix('auth')->group(function (): void {
            Route::get('/me', [AuthController::class, 'me']);
            Route::put('/profile', [AuthController::class, 'updateProfile']);
            Route::put('/password', [AuthController::class, 'updatePassword']);
            Route::post('/profile/photo', [AuthController::class, 'updateProfilePhoto']);
            Route::delete('/profile/photo', [AuthController::class, 'removeProfilePhoto']);
            Route::post('/logout', [AuthController::class, 'logout']);
        });

        Route::apiResource('projects', ProjectController::class)->except(['create','edit']);
        Route::apiResource('pages', PageController::class)->except(['create','edit']);
        Route::apiResource('templates', TemplateController::class)->except(['create','edit']);
        Route::post('/templates/{template}/duplicate', [TemplateController::class, 'duplicate']);

        Route::get('/design-token-sets', [DesignTokenController::class, 'index']);
        Route::post('/design-token-sets', [DesignTokenController::class, 'storeSet']);
        Route::post('/design-token-groups', [DesignTokenController::class, 'storeGroup']);
        Route::post('/design-tokens', [DesignTokenController::class, 'storeToken']);
        Route::put('/design-tokens/{token}', [DesignTokenController::class, 'updateToken']);
        Route::delete('/design-tokens/{token}', [DesignTokenController::class, 'destroyToken']);
        Route::post('/design-themes', [DesignTokenController::class, 'storeTheme']);
        Route::post('/design-themes/{theme}/values', [DesignTokenController::class, 'storeThemeValue']);
        Route::get('/design-themes/{theme}/export/{format}', [DesignTokenController::class, 'export']);
    });
});
