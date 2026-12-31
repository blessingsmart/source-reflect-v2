<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Props shared with every page. `site` carries the business facts that
     * header, footer, forms and calls to action read, so a phone number or
     * link is changed once in config/setudown.php.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $site = config('setudown');

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'site' => [
                'name' => $site['name'],
                'legalName' => $site['legal_name'],
                'rcNumber' => $site['rc_number'],
                'phoneE164' => $site['phone_e164'],
                'phoneDisplay' => $site['phone_display'],
                'whatsappNumber' => $site['whatsapp_number'],
                'whatsappMessage' => $site['whatsapp_message'],
                'email' => $site['email'],
                'calendlyUrl' => $site['calendly_url'],
                'googleMapsUrl' => $site['google_maps_url'],
                'googleReviewUrl' => $site['google_review_url'],
                'hours' => $site['hours']['summary'],
                'replyPromise' => $site['reply_promise'],
                'founder' => $site['founder'],
                'social' => $site['social'],
                'reviews' => $site['reviews'],
                'usdNote' => $site['pricing']['usd_note'],
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'ziggy' => fn (): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
