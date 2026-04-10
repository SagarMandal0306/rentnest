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
        Schema::create('inventory_units', function (Blueprint $table) {
            $table->id();
            $table->foreignId('variant_id')
                ->constrained('rental_product_variants')
                ->cascadeOnDelete();

            $table->string('serial_number')->unique();
            $table->string('brand')->nullable(); // LG, Voltas etc
            $table->string('model_number')->nullable();

            $table->enum('condition', [
                'new',
                'good',
                'needs_service',
                'damaged'
            ])->default('good');

            $table->enum('status', [
                'available',
                'reserved',
                'rented',
                'maintenance',
                'retired'
            ])->default('available');

            $table->date('purchase_date')->nullable();
            $table->decimal('purchase_cost', 10, 2)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_units');
    }
};
