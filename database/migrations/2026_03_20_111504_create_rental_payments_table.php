<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rental_payments', function (Blueprint $table) {
            $table->id();

            // Relation with rental_orders
            $table->foreignId('rental_order_id')
                  ->constrained('rental_orders')
                  ->onDelete('cascade');

            // Payment info
            $table->decimal('amount', 10, 2);

            // booking = initial payment, monthly = installments
            $table->enum('type', ['booking', 'monthly']);

            // which month installment (1,2,3...)
            $table->integer('month_number')->nullable();

            // payment dates
            $table->date('due_date');
            $table->timestamp('paid_at')->nullable();

            // payment status
            $table->enum('status', ['pending', 'paid', 'failed', 'overdue'])
                  ->default('pending');

            // payment gateway reference (later use)
            $table->string('order_id')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rental_payments');
    }
};