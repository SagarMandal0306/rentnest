<?php

use App\Http\Controllers\Admin\Auth\LoginController;
use App\Http\Controllers\Admin\Auth\RegisterController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\KycController;
use App\Http\Controllers\Admin\OrdersController;
use App\Http\Controllers\Admin\RentalCategoryController;
use App\Http\Controllers\Admin\RentalUnitsController;
use App\Http\Controllers\Admin\RentalVariantController;
use App\Http\Controllers\Admin\UsersController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\RentalChargesController;
use App\Http\Controllers\Admin\TransactionController;
use App\Http\Controllers\Admin\PayoutController;


// Admin Routes
Route::prefix('admin')->name('admin.')->group(function () {
    // Guest Routes
    Route::middleware('guest')->group(function () {
        Route::get('/login', [LoginController::class, 'create'])->name('login');
        Route::post('/login', [LoginController::class, 'store']);
        Route::get('/register', [RegisterController::class, 'create'])->name('register');
        Route::post('/register', [RegisterController::class, 'store']);
    });

    // Protected Routes
    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
        Route::resource('/users', UsersController::class);
        Route::resource('/orders', OrdersController::class);
        Route::post('/orders/{order}/assign-unit', [OrdersController::class, 'assignUnit'])->name('orders.assign_unit');
        Route::delete('/orders/{order}/unassign-unit/{assignment}', [OrdersController::class, 'unassignUnit'])->name('orders.unassign_unit');
        Route::patch('/orders/{order}/status', [OrdersController::class, 'updateStatus'])->name('orders.update_status');

        Route::get('/kyc', [KycController::class, 'index'])->name('kyc.index');
        Route::get('/kyc/{kyc}', [KycController::class, 'show'])->name('kyc.show');
        Route::get('/kyc-document/{document}', [KycController::class, 'showDocument'])->name('kyc.document.show');
        Route::patch('/kyc/{kyc}/status', [KycController::class, 'updateStatus'])->name('kyc.update_status');

        Route::resource('/rental-category', RentalCategoryController::class)->names('rentals_category');
        Route::resource('/rental-variants', RentalVariantController::class)->names('rental_variants');
        Route::patch('/rental-units/{unit}/status', [RentalUnitsController::class, 'updateStatus'])->name('rental_units.update_status');

        Route::resource('/maintenance-tickets', \App\Http\Controllers\Admin\MaintenanceTicketController::class)->names('maintenance_tickets');
        Route::get('/maintenance-tickets-media/{media}', [\App\Http\Controllers\Admin\MaintenanceTicketController::class, 'serve'])->name('maintenance_tickets.serve');


        Route::resource('/rental-charges', RentalChargesController::class)->names('rental_charges');
        Route::get('/transactions', [TransactionController::class, 'index'])->name('transactions.index');
        Route::get('/transactions/{transaction}', [TransactionController::class, 'show'])->name('transactions.show');

        Route::get('/payouts', [PayoutController::class, 'index'])->name('payouts.index');
        Route::get('/payouts/{transaction}', [PayoutController::class, 'show'])->name('payouts.show');
        Route::patch('/payouts/{transaction}/status', [PayoutController::class, 'updateStatus'])->name('payouts.update_status');
        // Profile Routes
        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
        Route::patch('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password.update');

        Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');
    });
});