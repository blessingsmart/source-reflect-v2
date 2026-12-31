<?php

use App\Models\Enquiry;
use Illuminate\Support\Facades\Http;

uses(\Illuminate\Foundation\Testing\RefreshDatabase::class);

beforeEach(function () {
    Http::fake();
});

function validEnquiry(array $overrides = []): array
{
    return array_merge([
        'kind' => 'enquiry',
        'name' => 'Ada Test',
        'email' => 'ada@example.com',
        'phone' => '+44 7700 900000',
        'current_country' => 'United Kingdom',
        'destination_area' => 'Lekki',
        'target_date' => 'In 1 to 3 months',
        'household_size' => 'Family with children',
        'service' => 'home-finder',
        'rent_budget' => '₦4m to ₦10m a year',
        'heard_about' => 'Google search',
        'message' => 'We are moving back in March.',
        'consent' => true,
        'source_path' => '/contact',
        'started_at' => now()->subSeconds(30)->getTimestampMs(),
    ], $overrides);
}

test('a valid enquiry is stored and acknowledged', function () {
    $this->postJson('/enquiry', validEnquiry())
        ->assertOk()
        ->assertJson(['ok' => true]);

    expect(Enquiry::count())->toBe(1);
    expect(Enquiry::first()->service)->toBe('home-finder');
});

test('validation errors are returned for a bad enquiry', function () {
    $this->postJson('/enquiry', validEnquiry(['email' => 'not-an-email', 'name' => 'A', 'consent' => false]))
        ->assertStatus(422)
        ->assertJsonValidationErrors(['email', 'name', 'consent']);

    expect(Enquiry::count())->toBe(0);
});

test('the honeypot rejects bots', function () {
    $this->postJson('/enquiry', validEnquiry(['website' => 'http://spam.example']))
        ->assertStatus(422);

    expect(Enquiry::count())->toBe(0);
});

test('forms submitted too quickly are swallowed without storing', function () {
    $this->postJson('/enquiry', validEnquiry(['started_at' => now()->getTimestampMs()]))
        ->assertStatus(202);

    expect(Enquiry::count())->toBe(0);
});

test('the checklist request needs only a name and phone', function () {
    $this->postJson('/enquiry', [
        'kind' => 'checklist',
        'name' => 'Tunde',
        'phone' => '08012345678',
        'consent' => true,
        'started_at' => now()->subSeconds(10)->getTimestampMs(),
    ])->assertOk();

    expect(Enquiry::where('kind', 'checklist')->count())->toBe(1);
});

test('unknown services are rejected', function () {
    $this->postJson('/enquiry', validEnquiry(['service' => 'visa-processing']))
        ->assertStatus(422)
        ->assertJsonValidationErrors(['service']);
});
