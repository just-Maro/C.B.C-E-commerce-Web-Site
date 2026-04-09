<?php

use App\Http\Controllers\admin\CategoryController;
use App\Http\Controllers\admin\HomeController;
use App\Http\Controllers\admin\OrderController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\admin\ProductController;
use App\Http\Controllers\admin\UserController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::middleware(['auth:sanctum', 'is_admin'])->group(function () {
    Route::redirect('settings/profile', 'settings/profile');
    Route::get('/home', [HomeController::class, 'index'])->name('admin.home');

    // --------------------------------category----------------------------------
    Route::controller(CategoryController::class)->group(function () {
        Route::get('category', 'index')->name('category');
        Route::get('category-create', 'create')->name('create-category');
        Route::post('category-store', 'store')->name('store-category');
        Route::get('editCategory/{id}', 'edit')->name('edit-category');
        Route::post('updateCategory/{id}', 'update')->name('update-category');
        Route::get('deleteCategory/{id}', 'delete')->name('delete-category');
    });

    // --------------------------------products------------------------------------
    Route::controller(ProductController::class)->group(function () {
        Route::get('product', 'index')->name('product');
        Route::get('product-create', 'create')->name('create-product');
        Route::post('product-store', 'store')->name('store-product');
        Route::get('editProduct/{id}', 'edit')->name('edit-product');
        Route::get('/showProduct/{product}', 'show')->name('showProduct');
        Route::post('updateProduct/{id}', 'update')->name('update-product');
        Route::get('deleteProduct/{id}', 'delete')->name('delete-product');
    });

    // --------------------------------users------------------------------------
    Route::controller(UserController::class)->group(function () {
        Route::get('user', 'index')->name('user');
        Route::get('user-create', 'create')->name('create-user');
        Route::post('user-store', 'store')->name('store-user');
        Route::get('editUser/{id}', 'edit')->name('edit-user');
        Route::post('updateUser/{id}', 'update')->name('update-user');
        Route::get('deleteUser/{id}', 'delete')->name('delete-user');
    });

    // --------------------------------orders------------------------------------
    Route::controller(AdminOrderController::class)->group(function () {
        Route::get('orders', 'index')->name('orders');
        Route::get('editOrder/{order}', 'edit')->name('edit-order');
        Route::post('updateOrder/{order}', 'update')->name('update-order');
        Route::get('deleteOrder/{id}', 'destroy')->name('delete-order');
    });

    Route::livewire('settings/profile', 'pages::settings.profile')->name('profile.edit');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::livewire('settings/password', 'pages::settings.password')->name('user-password.edit');
    Route::livewire('settings/appearance', 'pages::settings.appearance')->name('appearance.edit');

    Route::livewire('settings/two-factor', 'pages::settings.two-factor')
        ->middleware(
            when(
                Features::canManageTwoFactorAuthentication()
                    && Features::optionEnabled(Features::twoFactorAuthentication(), 'confirmPassword'),
                ['password.confirm'],
                [],
            ),
        )
        ->name('two-factor.show');
});
