<?php

/*
|--------------------------------------------------------------------------
| Setudown business facts
|--------------------------------------------------------------------------
|
| Every public page reads its contact details, hours, links and proof points
| from here, so a fact is changed once and is identical on every page.
| Values read from env can be overridden per environment without a code change.
|
*/

return [
    'name' => 'Setudown',
    'legal_name' => 'Setudown Ltd',
    'rc_number' => env('SETUDOWN_RC_NUMBER', '8788565'),
    'tagline' => 'Settle in Lagos with ease',
    'city' => 'Lagos',
    'country' => 'Nigeria',

    // Contact (verified on the live site, December 2026)
    'phone_e164' => env('SETUDOWN_PHONE', '+2348165608778'),
    'phone_display' => env('SETUDOWN_PHONE_DISPLAY', '+234 816 560 8778'),
    'whatsapp_number' => env('SETUDOWN_WHATSAPP', '2348165608778'),
    'whatsapp_message' => 'Hello Setudown, I am planning a move to Lagos and would like to talk about ',
    'email' => env('SETUDOWN_EMAIL', 'inquiries@setudown.com'),
    'enquiry_notify_email' => env('SETUDOWN_ENQUIRY_EMAIL', 'inquiries@setudown.com'),

    // Booking and proof links
    'calendly_url' => env('SETUDOWN_CALENDLY_URL', 'https://calendly.com/inquiries-setudown/30min'),
    'google_maps_url' => env('SETUDOWN_GOOGLE_MAPS_URL', 'https://maps.app.goo.gl/KRdnXdk9DZXqDcDB6'),
    'google_review_url' => env('SETUDOWN_GOOGLE_REVIEW_URL', 'https://g.page/r/CdlsafcodpR3EBI/review'),

    // Hours and service promise (the only promise the business makes)
    'hours' => [
        'summary' => '8am to 6pm Lagos time, Monday to Saturday',
        'days' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'opens' => '08:00',
        'closes' => '18:00',
        'timezone' => 'Africa/Lagos',
    ],
    'reply_promise' => 'Replies within 2 working hours, 8am to 6pm, Monday to Saturday.',

    // Founder (named person on the site; photos in public/images, supplied December 2026)
    'founder' => [
        'name' => env('SETUDOWN_FOUNDER_NAME', 'Samson Popoola'),
        'role' => 'Founder',
        'photo' => env('SETUDOWN_FOUNDER_PHOTO', '/images/founder.jpg'),
        'portrait' => '/images/founder-portrait.jpg',
        'linkedin' => 'https://www.linkedin.com/in/popoolasamson/',
        // Facts supplied by the founder, December 2026.
        'credentials' => [
            'Chartered Member, Chartered Institute of Project Managers of Nigeria',
            'Operations, project and learning-experience roles at Zino Aviation, Lagos, since 2022',
            'B.Sc. (Ed), University of Lagos; registered teacher',
            'Master\'s degree in educational technology in progress',
            'Founder of Sourcereflect (2018), free community training reaching more than 1,500 learners',
        ],
    ],

    'social' => [
        'instagram' => 'https://www.instagram.com/setudown',
        'tiktok' => 'https://www.tiktok.com/@setu_down',
        'facebook' => 'https://www.facebook.com/share/1DCADDViy3/?mibextid=wwXIfr',
        'x' => 'https://x.com/setudown1',
        'linkedin' => 'https://www.linkedin.com/in/popoolasamson/',
    ],

    /*
    | Google reviews, read from Google on 31 December 2026 (5.0 from 3 reviews).
    | Names are as Google shows them; quotes are verbatim excerpts of the
    | public review text. Empty quotes are not rendered.
    */
    'reviews' => [
        'rating' => env('SETUDOWN_GOOGLE_RATING', '5.0'),
        'count' => (int) env('SETUDOWN_GOOGLE_REVIEW_COUNT', 3),
        'checked_on' => '31 December 2026',
        'items' => [
            [
                'name' => 'Edeoghogho Emovon',
                'quote' => 'Every single item arrived safely and in perfect condition, nothing was missing or damaged. The driver and the entire team were professional, courteous, and extremely helpful throughout the process. Despite the rain, they handled everything with care and ensured my belongings were delivered safely and on time.',
                'service' => 'Transport of household items',
            ],
            [
                'name' => 'Armtol Professionals',
                'quote' => 'I booked their service for a relocation movement and it was stressfree, they moved the items without supervision and they delivered in safe and complete condition.',
                'service' => 'Household move',
            ],
            [
                'name' => 'Bensah Kingingking',
                'quote' => 'Their team handled everything with professionalism — from logistics coordination to event planning and venue sourcing. They provided timely information, managed every detail efficiently, and ensured that the entire process was smooth and stress-free. Thanks to SetuDown, my wedding in Lagos was a complete success!',
                'service' => 'Relocation and wedding logistics',
            ],
        ],
    ],

    // Pricing basis shown next to every dollar figure
    'pricing' => [
        'usd_rate' => 1400,
        'usd_note' => 'Naira is the base price. Dollar figures are a convenience at a planning rate of about ₦1,400 to $1 plus card and exchange costs, and are reviewed on the first of each month. Dollar quotes are valid for 14 days.',
    ],

    // Analytics and lead delivery
    'ga_measurement_id' => env('GA_MEASUREMENT_ID', 'G-MS092MBH34'),
    'leads_webhook_url' => env('LEADS_WEBHOOK_URL'),
    // Set WEB3FORMS_ACCESS_KEY in .env on the server; no default is kept in code.
    'web3forms_access_key' => env('WEB3FORMS_ACCESS_KEY'),

    // Referral partner for visa and immigration questions; unset until Setudown names one
    'immigration_partner' => env('SETUDOWN_IMMIGRATION_PARTNER'),

    'og_image' => '/images/og-default.png',

    // Public self-registration is off: the founder creates accounts from the admin panel.
    'allow_registration' => (bool) env('ALLOW_REGISTRATION', false),
];
