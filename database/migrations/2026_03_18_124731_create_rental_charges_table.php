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
        Schema::create('rental_charges', function (Blueprint $table) {
            $table->id();
            // Basic info
            $table->string('title'); // Pipe & Cable Kit
            $table->string('code')->unique(); // PIPE_KIT, STAND

            // Type of charge
            $table->string('type')->nullable(); 
            // addon, fee, mandatory, optional

            // Pricing
            $table->string('price_type')->default('fixed'); 
            // fixed | per_unit

            $table->decimal('price', 10, 2); // 450, 1000

            // Default behavior
            $table->boolean('is_default')->default(false); 
            // auto-applied or optional

            $table->boolean('is_active')->default(true); 
            // enable/disable from admin

            // Optional metadata
            $table->json('meta')->nullable(); 
            // e.g. { "unit": "ft", "max_limit": 20 }

            $table->timestamps();

            // Index for performance
            $table->index(['code', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rental_charges');
    }
};
