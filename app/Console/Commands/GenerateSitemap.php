<?php

namespace App\Console\Commands;

use App\Models\Post;
use Illuminate\Console\Command;
use Spatie\Sitemap\Sitemap;
use Spatie\Sitemap\Tags\Url;

class GenerateSitemap extends Command
{
    protected $signature = 'generate:sitemap';

    protected $description = 'Generate public/sitemap.xml with every public page and published guide';

    /** Public, indexable pages: path => [changefreq, priority]. */
    public const PAGES = [
        '/' => ['weekly', 1.0],
        '/packages' => ['monthly', 0.9],
        '/moving-to-lagos' => ['monthly', 0.9],
        '/lagos-landing' => ['monthly', 0.8],
        '/home-search-lagos' => ['monthly', 0.8],
        '/settle-in-lagos' => ['monthly', 0.8],
        '/moving-within-nigeria' => ['monthly', 0.7],
        '/for-employers' => ['monthly', 0.6],
        '/moving-abroad' => ['yearly', 0.3],
        '/about' => ['monthly', 0.6],
        '/contact' => ['monthly', 0.7],
        '/faq' => ['monthly', 0.6],
        '/guides' => ['weekly', 0.8],
        '/lagos-landing-checklist' => ['monthly', 0.6],
        '/privacy' => ['yearly', 0.2],
        '/terms' => ['yearly', 0.2],
    ];

    public function handle(): int
    {
        $sitemap = Sitemap::create();

        foreach (self::PAGES as $path => [$frequency, $priority]) {
            $sitemap->add(Url::create($path)->setChangeFrequency($frequency)->setPriority($priority));
        }

        Post::query()->where('status', 'published')->latest()->get()->each(function (Post $post) use ($sitemap) {
            $sitemap->add(
                Url::create("/post/{$post->slug}")
                    ->setLastModificationDate($post->updated_at)
                    ->setChangeFrequency('monthly')
                    ->setPriority(0.7)
            );
        });

        $sitemap->writeToFile(public_path('sitemap.xml'));

        $this->info('Sitemap generated successfully.');

        return self::SUCCESS;
    }
}
