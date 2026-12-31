<?php

namespace App\Http\Controllers;

use App\Content\Faqs;
use App\Content\Packages;
use App\Models\Post;
use App\Support\Seo;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Public marketing pages. Each action passes the page content it needs and a
 * server-rendered `seo` prop (title, description, Open Graph, JSON-LD).
 */
class SiteController extends Controller
{
    public function home(): Response
    {
        $faqs = array_slice(Faqs::general(), 0, 6);

        return Inertia::render('Home', [
            'packages' => Packages::core(),
            'moneyRule' => Packages::moneyRule(),
            'faqs' => $faqs,
            'latestPosts' => $this->latestPosts(3),
            'seo' => Seo::page(
                'Setudown | Settling-in service for people moving to Lagos',
                'Moving back to Lagos or relocating for work? Setudown meets you at the airport, finds and checks your home and gets you set up, for a fixed fee agreed before you pay for anything else. Based in Lagos.',
                '/',
                ['faqs' => $faqs]
            ),
        ]);
    }

    public function packages(): Response
    {
        $packages = Packages::all();

        return Inertia::render('Packages', [
            'packages' => $packages,
            'addons' => Packages::addons(),
            'moneyRule' => Packages::moneyRule(),
            'usdNote' => config('setudown.pricing.usd_note'),
            'seo' => Seo::page(
                'Packages and prices | Setudown relocation services in Lagos',
                'Six fixed-fee relocation services in Lagos with prices in naira and dollars: Lagos Landing ₦120,000, Home Finder from ₦150,000, Settle-In Complete ₦550,000, Move Coordination from ₦80,000.',
                '/packages',
                [
                    'breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Packages', 'href' => '/packages']],
                    'schema' => array_map(fn ($p) => Seo::service($p), $packages),
                ]
            ),
        ]);
    }

    public function movingToLagos(): Response
    {
        return Inertia::render('MovingToLagos', [
            'packages' => Packages::core(),
            'moneyRule' => Packages::moneyRule(),
            'latestPosts' => $this->latestPosts(3),
            'seo' => Seo::page(
                'Moving to Lagos: settling-in support for returnees and expatriates',
                'Returning to Nigeria from the UK, US or Canada, or relocating to Lagos for work? Get airport arrival, a verified home search and set-up handled by one named person in Lagos, at a published fixed fee.',
                '/moving-to-lagos',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Moving to Lagos', 'href' => '/moving-to-lagos']]]
            ),
        ]);
    }

    public function lagosLanding(): Response
    {
        return $this->servicePage('lagos-landing', 'LagosLanding', '/lagos-landing',
            'Lagos Landing: airport pickup and first-week support for ₦120,000',
            'Arrive in Lagos with someone expecting you: airport meeting, a checked short-stay shortlist, SIM set-up and seven days of WhatsApp support, for a fixed fee of ₦120,000 paid before arrival.'
        );
    }

    public function homeFinder(): Response
    {
        return $this->servicePage('home-finder', 'HomeFinder', '/home-search-lagos',
            'Home Finder: a verified home search in Lagos from ₦150,000',
            'Rent an apartment in Lagos from abroad without being cheated. Shortlist with video, accompanied viewings, landlord and agent checks, a first-year cost sheet and a lawyer-reviewed lease. Fixed fee by rent band.',
            Faqs::homeFinder()
        );
    }

    public function settleIn(): Response
    {
        return $this->servicePage('settle-in-complete', 'SettleIn', '/settle-in-lagos',
            'Settle-In Complete: your first 30 days in Lagos handled for ₦550,000',
            'For families and returnees who want everything handled: arrival, home search, utilities and internet, NIN and bank appointments, school visits and 30 days of support, for one fixed fee.'
        );
    }

    public function movingWithinNigeria(): Response
    {
        return $this->servicePage('move-coordination', 'MovingWithinNigeria', '/moving-within-nigeria',
            'Move Coordination: moving within Lagos or between Nigerian cities',
            'Three vetted mover quotes, a video inventory, move-day supervision in Lagos and a same-day snag list. Setudown fee is 12% of the mover\'s invoice, minimum ₦80,000. You pay the mover directly.'
        );
    }

    public function forEmployers(): Response
    {
        $package = Packages::find('corporate-settling-in');
        $faqs = Faqs::employers();

        return Inertia::render('ForEmployers', [
            'package' => $package,
            'faqs' => $faqs,
            'moneyRule' => Packages::moneyRule(),
            'seo' => Seo::page(
                'For employers: settling-in support for one new hire in Lagos',
                'Hiring from abroad or another state? Setudown handles arrival, a verified home search and set-up for one assignee at a time, with a weekly update to HR and a day-30 report. ₦450,000 per assignee.',
                '/for-employers',
                [
                    'breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'For employers', 'href' => '/for-employers']],
                    'faqs' => $faqs,
                    'schema' => [Seo::service($package)],
                ]
            ),
        ]);
    }

    public function movingAbroad(): Response
    {
        return Inertia::render('MovingAbroad', [
            'partner' => config('setudown.immigration_partner'),
            'seo' => Seo::page(
                'Moving abroad from Nigeria: where Setudown can and cannot help',
                'Setudown is a settling-in service for people moving to Lagos. If you are leaving Nigeria, this page explains what we do not do, who we refer you to, and how we can still help your family here.',
                '/moving-abroad',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Moving abroad', 'href' => '/moving-abroad']]]
            ),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('About', [
            'seo' => Seo::page(
                'About Setudown: the person on the ground when you move to Lagos',
                'Setudown Ltd (RC 8788565) is a founder-led settling-in service based in Lagos. Read who is behind it, how vendors and landlords are vetted, and what Setudown will not do.',
                '/about',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'About', 'href' => '/about']]]
            ),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('Contact', [
            'seo' => Seo::page(
                'Contact Setudown: request relocation assistance in Lagos',
                'Tell us where you are, when you are moving and what you need. You get a personal reply within 2 working hours, 8am to 6pm Lagos time, Monday to Saturday.',
                '/contact',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Contact', 'href' => '/contact']]]
            ),
        ]);
    }

    public function faq(): Response
    {
        $faqs = array_merge(Faqs::general(), Faqs::homeFinder());

        return Inertia::render('Faq', [
            'faqs' => $faqs,
            'seo' => Seo::page(
                'Frequently asked questions | Setudown',
                'Prices, payment, how properties are checked, what Setudown does not do, and what happens after you enquire.',
                '/faq',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'FAQ', 'href' => '/faq']], 'faqs' => $faqs]
            ),
        ]);
    }

    public function privacy(): Response
    {
        return Inertia::render('Privacy', [
            'seo' => Seo::page(
                'Privacy notice | Setudown',
                'How Setudown Ltd collects, uses and protects the personal information you share through this website, WhatsApp and during a relocation.',
                '/privacy',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Privacy notice', 'href' => '/privacy']]]
            ),
        ]);
    }

    public function terms(): Response
    {
        return Inertia::render('Terms', [
            'seo' => Seo::page(
                'Terms of service | Setudown',
                'The terms on which Setudown Ltd provides relocation and settling-in services, including fees, payment stages, vendor costs, cancellations and what is not included.',
                '/terms',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Terms', 'href' => '/terms']]]
            ),
        ]);
    }

    public function checklist(): Response
    {
        return Inertia::render('Checklist', [
            'seo' => Seo::page(
                'The Lagos Landing Checklist: what to sort before and after you arrive',
                'A free, practical checklist for anyone landing in Lagos: documents, money, SIM, short stay, transport, power and the first week, in the order to do them.',
                '/lagos-landing-checklist',
                ['breadcrumbs' => [['title' => 'Home', 'href' => '/'], ['title' => 'Lagos Landing Checklist', 'href' => '/lagos-landing-checklist']]]
            ),
        ]);
    }

    protected function servicePage(string $slug, string $component, string $path, string $title, string $description, array $faqs = []): Response
    {
        $package = Packages::find($slug);
        abort_if(! $package, 404);

        $options = [
            'breadcrumbs' => [
                ['title' => 'Home', 'href' => '/'],
                ['title' => 'Packages', 'href' => '/packages'],
                ['title' => $package['name'], 'href' => $path],
            ],
            'schema' => [Seo::service($package)],
        ];
        if ($faqs) {
            $options['faqs'] = $faqs;
        }

        return Inertia::render($component, [
            'package' => $package,
            'related' => array_values(array_filter(Packages::core(), fn ($p) => $p['slug'] !== $slug)),
            'moneyRule' => Packages::moneyRule(),
            'faqs' => $faqs,
            'latestPosts' => $this->latestPosts(3),
            'seo' => Seo::page($title, $description, $path, $options),
        ]);
    }

    protected function latestPosts(int $count): array
    {
        try {
            return Post::query()
                ->with('hashtags:id,name')
                ->where('status', 'published')
                ->latest()
                ->take($count)
                ->get()
                ->map(fn (Post $post) => GuidesController::summarise($post))
                ->all();
        } catch (\Throwable) {
            return [];
        }
    }
}
