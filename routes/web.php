<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\Api\MapRouteController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard page
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // ===============================
    // Map Routes (CRUD - AJAX)
    // ===============================
    Route::get('/map-routes', [MapRouteController::class, 'index']);
    Route::post('/map-routes', [MapRouteController::class, 'store']);
    Route::put('/map-routes/{mapRoute}', [MapRouteController::class, 'update']);
    Route::delete('/map-routes/{mapRoute}', [MapRouteController::class, 'destroy']);
    Route::post('/map-routes/bulk-delete', [MapRouteController::class, 'bulkDestroy']);
});

require __DIR__.'/settings.php';
