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
        Schema::create('maintenance_tickets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('rental_order_id')
                ->constrained('rental_orders')
                ->cascadeOnDelete();

            $table->foreignId('inventory_unit_id')
                ->constrained('inventory_units')
                ->cascadeOnDelete();

            $table->text('problem_description');

            $table->enum('status', [
                'pending',
                'approved',
                'rejected',
                'in_progress',
                'resolved'
            ])->default('pending');

            $table->text('admin_note')->nullable();

            $table->foreignId('handled_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('resolved_at')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maintenance_tickets');
    }
};
