<?php

namespace App\Http\Controllers;

use App\Models\Hashtag;
use App\Models\Post;
use App\Support\Seo;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The guides library (formerly /blog): published posts grouped by audience.
 */
class GuidesController extends Controller
{
    /** Audience groups, matched against post hashtags in order. */
    public const GROUPS = [
        'returning' => ['label' => 'Returning from abroad', 'tags' => ['returnees', 'moving-back', 'diaspora', 'uk', 'usa', 'canada', 'returnee']],
        'renting' => ['label' => 'Renting and choosing an area', 'tags' => ['renting', 'lagos-areas', 'housing', 'rent', 'lekki', 'ikoyi', 'ikeja', 'areas']],
        'first-weeks' => ['label' => 'Your first weeks in Lagos', 'tags' => ['arrival', 'first-weeks', 'settling-in', 'airport', 'checklist']],
        'within-nigeria' => ['label' => 'Moving within Nigeria', 'tags' => ['moving-within-nigeria', 'movers', 'abuja', 'port-harcourt', 'domestic-move']],
        'employers' => ['label' => 'For employers', 'tags' => ['employers', 'hr', 'corporate', 'new-hire']],
    ];

    public function index(Request $request, ?Hashtag $hashtag = null): Response
    {
        $search = trim((string) $request->get('search', ''));

        $query = Post::query()
            ->with('hashtags:id,name')
            ->where('status', 'published')
            ->latest();

        if ($hashtag) {
            $query->whereHas('hashtags', fn ($q) => $q->where('hashtags.id', $hashtag->id));
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhereHas('hashtags', fn ($h) => $h->where('name', 'like', "%{$search}%"));
            });
        }

        $posts = $query->take(80)->get()->map(fn (Post $p) => self::summarise($p));

        $groups = [];
        foreach (self::GROUPS as $key => $group) {
            $groups[$key] = ['key' => $key, 'label' => $group['label'], 'posts' => []];
        }
        $groups['more'] = ['key' => 'more', 'label' => 'More guides', 'posts' => []];

        foreach ($posts as $post) {
            $groups[self::groupFor($post['tags'])]['posts'][] = $post;
        }

        $groups = array_values(array_filter($groups, fn ($g) => count($g['posts']) > 0));

        $tags = Hashtag::query()
            ->whereHas('posts', fn ($q) => $q->where('status', 'published'))
            ->withCount(['posts' => fn ($q) => $q->where('status', 'published')])
            ->orderByDesc('posts_count')
            ->limit(20)
            ->get(['id', 'name']);

        $title = $hashtag ? "Guides tagged #{$hashtag->name} | Setudown" : 'Guides to moving to and living in Lagos | Setudown';
        $description = $hashtag
            ? "Practical guides from Setudown tagged {$hashtag->name}: moving to Lagos, renting safely, settling in."
            : 'Practical, dated guides for returnees, expatriates and professionals: moving back to Nigeria, renting in Lagos without being cheated, choosing an area, your first weeks and moving between cities.';

        return Inertia::render('Guides', [
            'groups' => $groups,
            'posts' => $posts,
            'tags' => $tags,
            'search' => $search,
            'activeTag' => $hashtag?->name,
            'seo' => Seo::page($title, $description, $hashtag ? "/hashtag/{$hashtag->name}" : '/guides', [
                'breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Guides', 'href' => '/guides']],
                'robots' => ($search !== '' || $hashtag) ? 'noindex, follow' : 'index, follow, max-image-preview:large',
            ]),
        ]);
    }

    public static function groupFor(array $tags): string
    {
        $tags = array_map(fn ($t) => Str::lower($t), $tags);
        foreach (self::GROUPS as $key => $group) {
            foreach ($group['tags'] as $match) {
                if (in_array($match, $tags, true)) {
                    return $key;
                }
            }
        }

        return 'more';
    }

    /** A light card representation of a post for listings. */
    public static function summarise(Post $post): array
    {
        $tags = $post->relationLoaded('hashtags') ? $post->hashtags->pluck('name')->all() : [];

        return [
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => self::excerpt($post->description),
            'image' => self::imageUrl($post->image_path),
            'reading_time' => self::readingTime($post->description),
            'created_at' => optional($post->created_at)->toDateString(),
            'updated_at' => optional($post->updated_at)->toDateString(),
            'tags' => $tags,
            'group' => self::groupFor($tags),
        ];
    }

    public static function excerpt(?string $html, int $limit = 160): string
    {
        if (! $html) {
            return '';
        }
        $text = html_entity_decode(strip_tags(preg_replace('/<(script|style)[^>]*>.*?<\/\1>/si', ' ', $html)), ENT_QUOTES, 'UTF-8');
        $text = preg_replace('/\s+/u', ' ', $text);
        // Skip byline and social-handle boilerplate found at the top of older posts.
        $sentences = preg_split('/(?<=[.!?])\s+/u', trim($text));
        $clean = [];
        foreach ($sentences as $sentence) {
            if (preg_match('/(^By\s|www\.|Instagram|Facebook|@|📍|📱)/u', $sentence)) {
                continue;
            }
            if (mb_strlen($sentence) < 25) {
                continue;
            }
            $clean[] = $sentence;
            if (mb_strlen(implode(' ', $clean)) >= $limit) {
                break;
            }
        }

        return Str::limit(implode(' ', $clean ?: [$text]), $limit, '…');
    }

    public static function imageUrl(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        return Str::startsWith($path, ['http://', 'https://', '/']) ? $path : '/storage/uploads/'.$path;
    }

    public static function readingTime(?string $html): int
    {
        $words = str_word_count(strip_tags((string) $html));

        return max(1, (int) ceil($words / 220));
    }
}
