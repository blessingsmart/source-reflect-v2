<?php

use App\Models\Hashtag;
use App\Models\Post;
use App\Models\User;

uses(\Illuminate\Foundation\Testing\RefreshDatabase::class);

dataset('public pages', [
    '/', '/packages', '/moving-to-lagos', '/lagos-landing', '/home-search-lagos', '/settle-in-lagos',
    '/moving-within-nigeria', '/for-employers', '/moving-abroad', '/about', '/contact', '/faq',
    '/privacy', '/terms', '/guides', '/lagos-landing-checklist',
]);

test('public pages render', function (string $path) {
    $this->get($path)->assertOk()->assertSee('Setudown');
})->with('public pages');

test('public pages carry server-rendered SEO tags', function () {
    $this->get('/packages')
        ->assertOk()
        ->assertSee('<link rel="canonical" href="', false)
        ->assertSee('property="og:title"', false)
        ->assertSee('application/ld+json', false);
});

test('legacy urls redirect permanently', function (string $from, string $to) {
    $this->get($from)->assertStatus(301)->assertRedirect($to);
})->with([
    ['/services', '/packages'],
    ['/corporate', '/for-employers'],
    ['/moving-to-nigeria', '/moving-to-lagos'],
    ['/blog', '/guides'],
]);

test('a published guide renders without social counters', function () {
    $user = User::factory()->create();
    $post = Post::create([
        'title' => 'Renting in Lagos: a test guide',
        'slug' => 'renting-in-lagos-a-test-guide',
        'description' => '<p>Verify the agent before you pay anything.</p>',
        'image_path' => '',
        'user_id' => $user->id,
        'status' => 'published',
    ]);
    $post->hashtags()->sync([Hashtag::create(['name' => 'renting'])->id]);

    $this->get('/post/'.$post->slug)
        ->assertOk()
        ->assertSee('Renting in Lagos: a test guide');

    $this->get('/guides')->assertOk()->assertSee('Renting in Lagos: a test guide');
    $this->get('/hashtag/renting')->assertOk()->assertSee('Renting in Lagos: a test guide');
});

test('the guides seeder publishes the cornerstone articles', function () {
    User::factory()->create();

    $this->seed(\Database\Seeders\GuidesSeeder::class);

    expect(Post::where('status', 'published')->count())->toBeGreaterThanOrEqual(5);

    $this->get('/post/how-to-rent-an-apartment-in-lagos-from-abroad-without-being-cheated')
        ->assertOk()
        ->assertSee('nobody is paid before the paperwork', false);

    // Running it twice must not duplicate anything.
    $this->seed(\Database\Seeders\GuidesSeeder::class);
    expect(Post::where('slug', 'the-real-first-year-cost-of-renting-in-lagos')->count())->toBe(1);
});

test('security headers are present', function () {
    $this->get('/')
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
});
