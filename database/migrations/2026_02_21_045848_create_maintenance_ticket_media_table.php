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
        Schema::create('maintenance_ticket_media', function (Blueprint $table) {
            $table->id();
            $table->foreignId('maintenance_ticket_id')
                ->constrained('maintenance_tickets')
                ->cascadeOnDelete();

            $table->string('file_path');
            $table->string('mime_type')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maintenance_ticket_media');
    }
};
