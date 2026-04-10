<?php

use App\Http\Controllers\User\KycController;
use App\Http\Controllers\User\ProfileController;

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\User\HomeController;
use App\Http\Controllers\User\CheckoutController;
use App\Http\Controllers\User\ProductController;
use App\Http\Controllers\User\MaintenanceTicketController;
use App\Http\Controllers\User\PayoutDetailController;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/services', [HomeController::class, 'services'])->name('services');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::get('/terms', function () {
    return Inertia::render('TermCondition');
})->name('terms');

Route::get('/refund-policy', function () {
    return Inertia::render('RefundPolicy');
})->name('refund');

Route::get('/cancellation-policy', function () {
    return Inertia::render('CancelationPolicy');
})->name('cancellation');

Route::get('/privacy-policy', function () {
    return Inertia::render('PrivacyPolicy');
})->name('privacy');

Route::get('/faq', function () {
    return Inertia::render('Faq');
})->name('faq');



Route::get('/product/{slug}', [ProductController::class, 'show'])->name('product.details');

Route::middleware(['auth'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'index'])->name('profile');
    Route::patch('/profile', [ProfileController::class, 'update'])
        ->middleware('throttle:sensitive')
        ->name('profile.update');
    Route::get('/profile/personal', [ProfileController::class, 'personal'])->name('profile.personal');
    Route::get('/profile/address', [ProfileController::class, 'address'])->name('profile.address');
    Route::post('/profile/address', [ProfileController::class, 'storeAddress'])
        ->middleware('throttle:sensitive')
        ->name('profile.address.store');
    Route::patch('/profile/address/{address}', [ProfileController::class, 'updateAddress'])
        ->middleware('throttle:sensitive')
        ->name('profile.address.update');
    Route::delete('/profile/address/{address}', [ProfileController::class, 'deleteAddress'])->name('profile.address.destroy');
    Route::patch('/profile/address/{address}/default', [ProfileController::class, 'setDefaultAddress'])->name('profile.address.default');
    Route::get('/profile/kyc', [ProfileController::class, 'kyc'])->name('profile.kyc');
    Route::post('/profile/kyc', [KycController::class, 'store'])
        ->middleware('throttle:sensitive')
        ->name('profile.kyc.store');
    Route::get('/profile/kyc-document/{document}', [KycController::class, 'serve'])->name('kyc.serve');
    Route::get('/profile/rentals', [ProfileController::class, 'rentals'])->name('profile.rentals');
    Route::get('/profile/settings', [ProfileController::class, 'settings'])->name('profile.settings');

    Route::get('/profile/payout', [PayoutDetailController::class, 'index'])->name('profile.payout');
    Route::post('/profile/payout', [PayoutDetailController::class, 'store'])
        ->middleware('throttle:sensitive')
        ->name('profile.payout.store');
    Route::patch('/profile/payout/{payoutDetail}', [PayoutDetailController::class, 'update'])
        ->middleware('throttle:sensitive')
        ->name('profile.payout.update');
    Route::delete('/profile/payout/{payoutDetail}', [PayoutDetailController::class, 'destroy'])->name('profile.payout.destroy');
    Route::patch('/profile/payout/{payoutDetail}/default', [PayoutDetailController::class, 'setDefault'])->name('profile.payout.default');

    Route::get('/profile/maintenance', [MaintenanceTicketController::class, 'index'])->name('profile.maintenance.index');
    Route::get('/profile/maintenance/create', [MaintenanceTicketController::class, 'create'])->name('profile.maintenance.create');
    Route::post('/profile/maintenance', [MaintenanceTicketController::class, 'store'])
        ->middleware('throttle:sensitive')
        ->name('profile.maintenance.store');
    Route::get('/profile/maintenance/{ticket}', [MaintenanceTicketController::class, 'show'])->name('profile.maintenance.show');
    Route::get('/profile/maintenance-media/{media}', [MaintenanceTicketController::class, 'serve'])->name('profile.maintenance.serve');

    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout');
    Route::post('/checkout', [CheckoutController::class, 'store'])
        ->middleware('throttle:sensitive')
        ->name('order.store');
    Route::get('/checkout/order/{order_no}', [CheckoutController::class, 'receipt'])->name('order.receipt');
    Route::post('/checkout/order/{order_no}/cancel', [CheckoutController::class, 'cancel'])->name('order.cancel');
    Route::post('/checkout/order/{order}/discard', [CheckoutController::class, 'discardPendingOrder'])->name('order.discard');
    Route::post('/checkout/payment/{payment}/send-otp', [CheckoutController::class, 'sendPaymentOtp'])
        ->middleware('throttle:sensitive')
        ->name('payment.otp.send');
    Route::post('/checkout/payment/{payment}/verify-otp', [CheckoutController::class, 'verifyPaymentOtp'])
        ->middleware('throttle:sensitive')
        ->name('payment.otp.verify');

    Route::get('/cashfree/return', [CheckoutController::class, 'cashfreeReturn'])
    ->name('cashfree.return');
});



require __DIR__ . '/admin.php';
require __DIR__ . '/auth.php';
