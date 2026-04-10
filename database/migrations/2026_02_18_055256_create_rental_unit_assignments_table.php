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
        Schema::create('rental_unit_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('rental_order_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('inventory_unit_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->date('assigned_at');
            $table->date('returned_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rental_unit_assignments');
    }
};
