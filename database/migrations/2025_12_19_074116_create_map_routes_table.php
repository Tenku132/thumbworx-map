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
    Schema::create('map_routes', function (Blueprint $table) {
        $table->id();

        $table->foreignId('user_id')
            ->constrained()
            ->cascadeOnDelete();

        $table->string('from_address');
        $table->string('to_address');

        $table->decimal('from_lat', 10, 7);
        $table->decimal('from_lng', 10, 7);
        $table->decimal('to_lat', 10, 7);
        $table->decimal('to_lng', 10, 7);

        // OSRM routing data
        $table->json('geometry')->nullable();   // route polyline
        $table->float('distance')->nullable();  // meters
        $table->float('duration')->nullable();  // seconds

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('map_routes');
    }
};
