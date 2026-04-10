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
            $table->timestamp('draft_at')->nullable()->after('status');
            $table->timestamp('approved_at')->nullable()->after('draft_at');
            $table->timestamp('installed_at')->nullable()->after('approved_at');
            $table->timestamp('active_at')->nullable()->after('installed_at');
            $table->timestamp('completed_at')->nullable()->after('active_at');
            $table->timestamp('cancelled_at')->nullable()->after('completed_at');
            $table->timestamp('rejected_at')->nullable()->after('cancelled_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('rental_orders', function (Blueprint $table) {
            $table->dropColumn([
                'draft_at',
                'approved_at',
                'installed_at',
                'active_at',
                'completed_at',
                'cancelled_at',
                'rejected_at'
            ]);
        });
    }
};
