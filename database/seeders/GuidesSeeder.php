<?php

namespace Database\Seeders;

use App\Models\Hashtag;
use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;

/**
 * Publishes Setudown's cornerstone guides. Safe to run repeatedly:
 * posts are matched by slug and updated in place, never duplicated.
 *
 *   php artisan db:seed --class=GuidesSeeder
 */
class GuidesSeeder extends Seeder
{
    /**
     * Each entry: slug => [title, tags[], image path or '']
     */
    public const GUIDES = [
        'best-areas-to-live-in-lagos-for-returning-families' => [
            'title' => 'Best areas to live in Lagos for returning families: a practical comparison',
            'tags' => ['lagos-areas', 'renting', 'returnees', 'housing'],
        ],
        'how-to-rent-an-apartment-in-lagos-from-abroad-without-being-cheated' => [
            'title' => 'How to rent an apartment in Lagos from abroad without being cheated',
            'tags' => ['renting', 'diaspora', 'housing', 'moving-back'],
        ],
        'the-real-first-year-cost-of-renting-in-lagos' => [
            'title' => 'The real first-year cost of renting in Lagos (it is not the rent)',
            'tags' => ['rent', 'renting', 'returnees', 'housing'],
        ],
        'your-first-7-days-in-lagos-an-arrival-checklist' => [
            'title' => 'Your first 7 days in Lagos: an arrival checklist that actually works',
            'tags' => ['arrival', 'first-weeks', 'checklist', 'settling-in'],
        ],
        'short-let-or-annual-rent-first-what-to-do-when-you-land-in-lagos' => [
            'title' => 'Short let or annual rent first? What to do when you land in Lagos',
            'tags' => ['arrival', 'renting', 'settling-in', 'first-weeks'],
        ],
        'moving-from-abuja-or-port-harcourt-to-lagos-in-two-weeks' => [
            'title' => 'Moving from Abuja or Port Harcourt to Lagos in two weeks: a day-by-day plan',
            'tags' => ['moving-within-nigeria', 'movers', 'abuja', 'port-harcourt'],
        ],
        'relocating-a-new-hire-to-lagos-what-hr-should-plan-for' => [
            'title' => 'Relocating a new hire to Lagos: what HR should plan for',
            'tags' => ['employers', 'hr', 'new-hire', 'settling-in'],
        ],
    ];

    /**
     * Existing posts (by slug) that should be filed under an audience group.
     * Only tags are added; the content is left alone.
     */
    public const RETAG = [
        'moving-back-to-nigeria-from-the-uk-what-you-need-to-know-1' => ['returnees', 'moving-back', 'uk'],
        'moving-to-nigeria-from-the-usa-step-by-step-checklist-1' => ['returnees', 'moving-back', 'usa'],
        'how-to-move-to-nigeria-without-stress-the-ultimate-guide-1' => ['returnees', 'moving-back', 'settling-in'],
    ];

    public function run(): void
    {
        // Prefer the admin account where that column exists; otherwise the first user.
        $query = User::query();
        if (Schema::hasColumn('users', 'is_admin')) {
            $query->orderByDesc('is_admin');
        }
        $author = $query->orderBy('id')->first();

        if (! $author) {
            $this->command?->warn('GuidesSeeder: no user exists to own the guides. Run AdminSeeder first.');

            return;
        }

        foreach (self::GUIDES as $slug => $guide) {
            $file = database_path("seeders/guides/{$slug}.html");

            if (! File::exists($file)) {
                $this->command?->warn("GuidesSeeder: missing {$file}, skipped.");

                continue;
            }

            $imagePath = public_path("images/guides/{$slug}.png");

            $post = Post::query()->updateOrCreate(
                ['slug' => $slug],
                [
                    'title' => $guide['title'],
                    'description' => File::get($file),
                    'image_path' => File::exists($imagePath) ? "/images/guides/{$slug}.png" : '',
                    'user_id' => $author->id,
                    'status' => 'published',
                    'allow_comments' => false,
                ]
            );

            $post->hashtags()->sync($this->tagIds($guide['tags']));
        }

        foreach (self::RETAG as $slug => $tags) {
            $post = Post::query()->where('slug', $slug)->first();

            if ($post) {
                $post->hashtags()->syncWithoutDetaching($this->tagIds($tags));
            }
        }

        $this->command?->info('GuidesSeeder: '.count(self::GUIDES).' guides published or updated.');
    }

    /**
     * @param  string[]  $names
     * @return int[]
     */
    protected function tagIds(array $names): array
    {
        return collect($names)
            ->map(fn (string $name) => Hashtag::query()->firstOrCreate(['name' => $name])->id)
            ->all();
    }
}
