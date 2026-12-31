<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('kind', 32)->default('enquiry'); // enquiry | checklist | employer
            $table->string('name', 120);
            $table->string('email', 190)->nullable();
            $table->string('phone', 40)->nullable();
            $table->string('current_country', 80)->nullable();
            $table->string('destination_area', 80)->nullable();
            $table->string('target_date', 40)->nullable();
            $table->string('household_size', 40)->nullable();
            $table->string('service', 60)->nullable();
            $table->string('rent_budget', 40)->nullable();
            $table->string('heard_about', 80)->nullable();
            $table->text('message')->nullable();
            $table->string('source_path', 190)->nullable();
            $table->boolean('consent')->default(false);
            $table->string('ip_hash', 64)->nullable();
            $table->boolean('delivered_email')->default(false);
            $table->boolean('delivered_webhook')->default(false);
            $table->timestamps();
            $table->index(['kind', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('enquiries');
    }
};
