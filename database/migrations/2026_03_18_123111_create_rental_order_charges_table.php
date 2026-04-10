<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rental_order_charges', function (Blueprint $table) {
            $table->id();
            // Relation to rental_orders table
            $table->foreignId('rental_order_id')
                  ->constrained('rental_orders')
                  ->cascadeOnDelete();

            // Charge details
            $table->string('title'); // e.g. Pipe & Cable Kit
            $table->string('code')->nullable(); // e.g. PIPE_KIT, INSTALLATION
            $table->string('type')->nullable(); // addon, fee, discount

            // Amount
            $table->decimal('amount', 10, 2);

            // Whether included in total or just display
            $table->boolean('is_included')->default(true);

            // Optional metadata (like length: 5ft, qty, etc.)
            $table->json('meta')->nullable();

            $table->timestamps();

            // Optional index for performance
            $table->index(['rental_order_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rental_order_charges');
    }
};
