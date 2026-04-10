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
        Schema::create('rental_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('package_id')
                ->constrained('rental_packages');

            $table->integer('units');

            $table->decimal('monthly_price', 10, 2);
            $table->decimal('security_deposit', 10, 2);

            $table->decimal('total_amount', 10, 2);

            $table->enum('status', [
                'draft',
                'payment_completed',
                'approved',
                'installed',
                'active',
                'completed',
                'cancelled',
                'rejected'
            ])->default('draft');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rental_orders');
    }
};
