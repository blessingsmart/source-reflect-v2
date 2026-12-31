<?php

namespace App\Support;

use App\Content\Faqs;
use Illuminate\Support\Str;

/**
 * Builds the `seo` prop that app.blade.php renders server-side (title,
 * description, canonical, Open Graph, Twitter and JSON-LD), so every public
 * page has a correct snippet and share preview without client rendering.
 */
class Seo
{
    public static function page(string $title, string $description, string $path = '/', array $options = []): array
    {
        $site = config('setudown');
        $base = rtrim(config('app.url'), '/');
        $canonical = $base.($path === '/' ? '' : $path);
        $image = $options['image'] ?? $site['og_image'];
        $image = Str::startsWith($image, 'http') ? $image : $base.$image;

        $schema = [self::organization(), self::website()];

        if (! empty($options['breadcrumbs'])) {
            $schema[] = self::breadcrumbs($options['breadcrumbs']);
        }
        if (! empty($options['faqs'])) {
            $schema[] = self::faqPage($options['faqs']);
        }
        foreach ($options['schema'] ?? [] as $extra) {
            $schema[] = $extra;
        }

        return [
            'title' => Str::limit($title, 70, ''),
            'description' => Str::limit(trim(preg_replace('/\s+/', ' ', strip_tags($description))), 160, ''),
            'canonical' => $canonical,
            'image' => $image,
            'type' => $options['type'] ?? 'website',
            'robots' => $options['robots'] ?? 'index, follow, max-image-preview:large',
            'published' => $options['published'] ?? null,
            'modified' => $options['modified'] ?? null,
            'schema' => $schema,
        ];
    }

    public static function organization(): array
    {
        $site = config('setudown');
        $base = rtrim(config('app.url'), '/');

        return [
            '@context' => 'https://schema.org',
            '@type' => ['LocalBusiness', 'ProfessionalService'],
            '@id' => $base.'/#business',
            'name' => $site['name'],
            'legalName' => $site['legal_name'],
            'url' => $base,
            'logo' => $base.'/logo.svg',
            'image' => $base.$site['og_image'],
            'description' => 'Settling-in and relocation support for people moving to Lagos: airport arrival, a verified home search, move coordination and set-up, for a fixed fee agreed before you pay for anything else.',
            'telephone' => $site['phone_e164'],
            'email' => $site['email'],
            'priceRange' => '₦80,000 - ₦550,000',
            'currenciesAccepted' => 'NGN, USD',
            'paymentAccepted' => 'Bank transfer, Card',
            'areaServed' => [
                ['@type' => 'City', 'name' => 'Lagos'],
                ['@type' => 'Country', 'name' => 'Nigeria'],
            ],
            'address' => [
                '@type' => 'PostalAddress',
                'addressLocality' => 'Lagos',
                'addressCountry' => 'NG',
            ],
            'founder' => [
                '@type' => 'Person',
                'name' => $site['founder']['name'],
                'jobTitle' => 'Founder',
                'image' => $base.$site['founder']['photo'],
                'url' => $base.'/about',
                'sameAs' => $site['founder']['linkedin'],
                'alumniOf' => ['@type' => 'CollegeOrUniversity', 'name' => 'University of Lagos'],
                'memberOf' => ['@type' => 'Organization', 'name' => 'Chartered Institute of Project Managers of Nigeria'],
            ],
            'openingHoursSpecification' => [[
                '@type' => 'OpeningHoursSpecification',
                'dayOfWeek' => $site['hours']['days'],
                'opens' => $site['hours']['opens'],
                'closes' => $site['hours']['closes'],
            ]],
            'sameAs' => array_values($site['social']),
            'hasMap' => $site['google_maps_url'],
            'identifier' => [
                '@type' => 'PropertyValue',
                'name' => 'CAC RC number',
                'value' => $site['rc_number'],
            ],
        ];
    }

    public static function website(): array
    {
        $base = rtrim(config('app.url'), '/');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            '@id' => $base.'/#website',
            'url' => $base,
            'name' => config('setudown.name'),
            'publisher' => ['@id' => $base.'/#business'],
            'potentialAction' => [
                '@type' => 'SearchAction',
                'target' => $base.'/guides?search={search_term_string}',
                'query-input' => 'required name=search_term_string',
            ],
        ];
    }

    public static function breadcrumbs(array $items): array
    {
        $base = rtrim(config('app.url'), '/');
        $list = [];
        foreach (array_values($items) as $i => $item) {
            $list[] = [
                '@type' => 'ListItem',
                'position' => $i + 1,
                'name' => $item['title'],
                'item' => $base.($item['href'] === '/' ? '' : $item['href']),
            ];
        }

        return [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => $list,
        ];
    }

    public static function faqPage(array $faqs): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => array_map(fn ($f) => [
                '@type' => 'Question',
                'name' => $f['q'],
                'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['a']],
            ], $faqs),
        ];
    }

    public static function service(array $package): array
    {
        $base = rtrim(config('app.url'), '/');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'Service',
            'name' => $package['name'],
            'serviceType' => 'Relocation and settling-in service',
            'description' => $package['short'],
            'provider' => ['@id' => $base.'/#business'],
            'areaServed' => ['@type' => 'City', 'name' => 'Lagos'],
            'url' => $base.Str::before($package['path'], '#'),
            'offers' => [
                '@type' => 'Offer',
                'priceCurrency' => 'NGN',
                'price' => preg_replace('/[^0-9]/', '', explode('/', $package['fee_label'])[0]) ?: null,
                'description' => $package['fee_label'].' ('.$package['fee_usd'].'). '.$package['fee_note'],
                'availability' => 'https://schema.org/InStock',
            ],
        ];
    }

    public static function article(array $post, string $description, string $image): array
    {
        $base = rtrim(config('app.url'), '/');
        $site = config('setudown');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'Article',
            'headline' => Str::limit($post['title'], 110, ''),
            'description' => $description,
            'image' => $image,
            'datePublished' => $post['created_at'],
            'dateModified' => $post['updated_at'],
            'author' => [
                '@type' => 'Person',
                'name' => $site['founder']['name'],
                'url' => $base.'/about',
            ],
            'publisher' => ['@id' => $base.'/#business'],
            'mainEntityOfPage' => $base.'/post/'.$post['slug'],
        ];
    }

    public static function generalFaqs(): array
    {
        return Faqs::general();
    }
}
