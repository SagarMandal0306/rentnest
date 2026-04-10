<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('payment_transactions', function (Blueprint $table) {
            $table->id();

            $table->foreignId('rental_order_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // Link with your existing rental_payments table
            $table->foreignId('rental_payment_id')->nullable()->constrained('rental_payments')->nullOnDelete();

            $table->string('order_no'); // your internal order number

            $table->enum('flow', ['in', 'out']); // in = user pays, out = refund

            $table->string('gateway')->default('cashfree');

            $table->decimal('amount', 10, 2);

            // Cashfree fields
            $table->string('cf_order_id')->nullable();
            $table->string('cf_payment_id')->nullable();
            $table->string('payment_session_id')->nullable();

            $table->enum('status', ['pending', 'success', 'failed'])->default('pending');

            $table->json('meta')->nullable();

            $table->timestamp('paid_at')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payment_transactions');
    }
};
