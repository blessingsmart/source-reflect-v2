<?php

uses(\Illuminate\Foundation\Testing\RefreshDatabase::class);

test('public registration is hidden when disabled', function () {
    config(['setudown.allow_registration' => false]);

    $this->get('/register')->assertNotFound();
    $this->post('/register', [
        'name' => 'Nobody',
        'email' => 'nobody@example.com',
        'password' => 'password-123',
        'password_confirmation' => 'password-123',
    ])->assertNotFound();
});
