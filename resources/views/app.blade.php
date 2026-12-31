<!DOCTYPE html>
@php
    $seo = $page['props']['seo'] ?? null;
    $siteName = config('setudown.name', 'Setudown');
    $gaId = config('setudown.ga_measurement_id');
    $fallbackTitle = $siteName.' | Settling-in service for people moving to Lagos';
@endphp
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title inertia>{{ $seo['title'] ?? $fallbackTitle }}</title>
        @if ($seo)
            <meta name="description" content="{{ $seo['description'] }}">
            <meta name="robots" content="{{ $seo['robots'] }}">
            <link rel="canonical" href="{{ $seo['canonical'] }}">
            <meta property="og:site_name" content="{{ $siteName }}">
            <meta property="og:type" content="{{ $seo['type'] }}">
            <meta property="og:title" content="{{ $seo['title'] }}">
            <meta property="og:description" content="{{ $seo['description'] }}">
            <meta property="og:url" content="{{ $seo['canonical'] }}">
            <meta property="og:image" content="{{ $seo['image'] }}">
            <meta property="og:image:width" content="1200">
            <meta property="og:image:height" content="630">
            <meta property="og:locale" content="en_NG">
            @if (!empty($seo['published']))
                <meta property="article:published_time" content="{{ $seo['published'] }}">
            @endif
            @if (!empty($seo['modified']))
                <meta property="article:modified_time" content="{{ $seo['modified'] }}">
            @endif
            <meta name="twitter:card" content="summary_large_image">
            <meta name="twitter:site" content="@setudown1">
            <meta name="twitter:title" content="{{ $seo['title'] }}">
            <meta name="twitter:description" content="{{ $seo['description'] }}">
            <meta name="twitter:image" content="{{ $seo['image'] }}">
            @foreach ($seo['schema'] as $schema)
                <script type="application/ld+json">{!! json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
            @endforeach
        @else
            <meta name="robots" content="noindex, nofollow">
        @endif
        <meta name="theme-color" content="#0F7A38">

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700|fraunces:500,600,700&display=swap" rel="stylesheet" />

        @if ($gaId)
            {{-- Google Analytics 4 with Consent Mode: analytics cookies only after the visitor accepts --}}
            <script>
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                (function () {
                    var stored = null;
                    try { stored = localStorage.getItem('sd_consent'); } catch (e) {}
                    gtag('consent', 'default', {
                        'ad_storage': 'denied',
                        'ad_user_data': 'denied',
                        'ad_personalization': 'denied',
                        'analytics_storage': stored === 'granted' ? 'granted' : 'denied',
                        'wait_for_update': 500
                    });
                })();
                gtag('js', new Date());
                gtag('config', '{{ $gaId }}', { 'anonymize_ip': true });
            </script>
            <script async src="https://www.googletagmanager.com/gtag/js?id={{ $gaId }}"></script>
        @endif

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
