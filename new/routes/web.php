<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProductController;

// صفحه اصلی
Route::get('/', function () {
    return view('welcome');
});

// گروه وب (برای سشن و CSRF ضروری است)
Route::middleware('web')->group(function () {

    // Sanctum CSRF Cookie
    Route::get('/sanctum/csrf-cookie', function () {
        return response()->json(['csrf' => 'ok']);
    });

    // Login
    Route::post('/login', [AuthController::class, 'login']);

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // گرفتن اطلاعات کاربر
    Route::middleware('auth:sanctum')->get('/user', function () {
        return auth()->user();
    });
});

// فرم و ذخیره محصول (اگر لازم داری)
Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');
Route::post('/products/store', [ProductController::class, 'store'])->name('store');
