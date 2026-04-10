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
        Schema::table('rental_orders', function (Blueprint $table) {
               $table->foreignId('user_address_id')
                ->constrained('user_addresses')
                ->cascadeOnDelete()
                ->after('payment_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('rental_orders', function (Blueprint $table) {
            $table->dropForeign(['user_address_id']);
            $table->dropColumn(['user_address_id']);
        });
    }
};
