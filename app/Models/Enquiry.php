<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    protected $fillable = [
        'kind',
        'name',
        'email',
        'phone',
        'current_country',
        'destination_area',
        'target_date',
        'household_size',
        'service',
        'rent_budget',
        'heard_about',
        'message',
        'source_path',
        'consent',
        'ip_hash',
        'delivered_email',
        'delivered_webhook',
    ];

    protected $casts = [
        'consent' => 'boolean',
        'delivered_email' => 'boolean',
        'delivered_webhook' => 'boolean',
    ];
}
