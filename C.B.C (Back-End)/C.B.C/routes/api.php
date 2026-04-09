<?php

use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\RatingController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\WishlistsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
    // -------------------------------------ratings-----------------------------------------------------------------------------
    Route::controller(RatingController::class)->group(function () {
        Route::post('/rate', 'store')->name('rate.add');
        Route::get('/rate/{id}', 'show')->name('rate.show');
        Route::get('/can-rate/{id}', [RatingController::class, 'canRate']);
    });

    // -------------------------------------cart-----------------------------------------------------------------------------
    Route::controller(CartController::class)->group(function () {
        Route::get('/cart', 'getCart')->name('cart');
        Route::post('/cart/add/{product_id}', 'addToCart')->name('cart.add');
        Route::put('/cart/update/{id}', 'updateCart')->name('cart.update');
        Route::post('/cart/merge', 'mergeCart')->name('cart.merge');
        Route::delete('/cart/delete/{id}', 'removeItem')->name('cart.delete');
        Route::delete('/cart/deleteCart', 'deleteAll')->name('cart.clear');
    });

    // -------------------------------------wishlist-----------------------------------------------------------------------------
    Route::controller(WishlistsController::class)->group(function () {
        Route::get('/wishlists', 'index')->name('wishlist');
        Route::post('/wishlist/add/{id}', 'store')->name('wishlist.add');
        Route::delete('/wishlist/delete/{id}', 'delete')->name('wishlist.delete');
        Route::post('/wishlist/toggle', 'toggle')->name('wishlist.toggle');
    });

    // -------------------------------------orders-----------------------------------------------------------------------------
    Route::controller(OrderController::class)->group(function () {
        Route::get('/orders', 'index')->name('orders.index');
        Route::post('/orders/checkout', 'checkout')->name('orders.checkout');
        Route::get('/orders/{id}', 'show')->name('orders.show');
        Route::delete('/orders/delete/{id}', 'delete')->name('orders.delete');
    });
});

// -------------------------------------products----------------------------------------------------------------------------
Route::controller(ProductController::class)->group(function () {
    Route::get('/products', 'index')->name('products.index');
    Route::get('/products/category/{id}', 'getByCategory')->name('products.category');
    Route::get('/products/men', 'getMenProducts')->name('products.men');
    Route::get('/products/women', 'getWomenProducts')->name('products.women');
    Route::get('/products/unisex', 'getunisexProducts')->name('products.unisex');
    Route::get('/product/{product}', 'show')->name('products.show');
    Route::get('/products/best-sellers', 'bestSellers')->name('products.bestSellers');
});

// -------------------------------------categories----------------------------------------------------------------------------
Route::controller(CategoryController::class)->group(function () {
    Route::get('/categories ', 'getCategories')->name('categories');
    Route::get('/categories/{id}', 'getCategory')->name('categories.show');
});



// -------------------------------------auth--------------------------------------------------------------------------------
Route::controller(AuthController::class)->group(function () {
    Route::post('register',  'register')->middleware('guest')->name('register');
    Route::post('login',  'Login')->middleware('guest')->name('login');
    Route::post('logout', 'logout')->middleware('auth:sanctum')->name('logout');
});
