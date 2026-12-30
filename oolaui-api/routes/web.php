<?php

use App\Http\Controllers\PublicEnquiryController;
use Illuminate\Support\Facades\Route;

// Public website pages remain web routes. All Studio operations are exposed via routes/api.php.
Route::view('/', 'welcome')->name('home');
Route::get('/about', [PublicEnquiryController::class, 'about'])->name('about');
Route::get('/contact', [PublicEnquiryController::class, 'contact'])->name('contact');
// Legacy HTML form handlers remain temporarily for the Laravel-hosted public pages.
Route::post('/contact', [PublicEnquiryController::class, 'submitContact'])->middleware('throttle:5,1')->name('contact.submit');
Route::get('/request-demo', [PublicEnquiryController::class, 'requestDemo'])->name('request-demo');
Route::post('/request-demo', [PublicEnquiryController::class, 'submitDemo'])->middleware('throttle:5,1')->name('request-demo.submit');
