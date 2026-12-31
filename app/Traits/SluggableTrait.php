<?php

namespace App\Traits;

use App\Models\Post;

trait SluggableTrait
{
    /**
     * Return the slug itself when it is free, otherwise the first free "-2", "-3", ... variant.
     */
    public function create(string $slug): string
    {
        $slug = $slug !== '' ? $slug : 'post';
        $candidate = $slug;
        $count = 2;

        while (Post::query()->where('slug', $candidate)->exists()) {
            $candidate = $slug.'-'.$count++;
        }

        return $candidate;
    }
}
