<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ShowController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});

// به دلیل پروژه هامون از api استفاده میکنم برای ارسا داده برای همین از 
//resource هم استفاده میکنیم بجای get

// Route::resource('products', ProductController::class);
// Route::resource('categories', CategoryController::class);


// نمایش فرم آپلود محصول
Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');

// ذخیره محصول
Route::post('/products/store', [ProductController::class, 'store'])->name('store');


