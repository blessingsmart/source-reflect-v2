<?php

namespace App\Content;

/**
 * The six fixed-fee services. This is the only place a price is written,
 * so the figure is identical on every page and in structured data.
 */
class Packages
{
    public static function all(): array
    {
        return [
            [
                'slug' => 'lagos-landing',
                'name' => 'Lagos Landing',
                'tier' => 'Core',
                'path' => '/lagos-landing',
                'short' => 'Airport, a checked short stay and your first week in Lagos, handled by one person you can reach.',
                'audience' => 'Diaspora Nigerians and first-time arrivals landing in Lagos for a move or a stay of two weeks or more.',
                'problem' => 'You land tired, with luggage, and every decision in the first week carries a risk of being overcharged or misled.',
                'fee_label' => '₦120,000',
                'fee_usd' => '$95',
                'fee_note' => 'Fixed fee, paid in full before arrival.',
                'included' => [
                    '30-minute pre-arrival planning call',
                    'Arrival-day airport meeting and transfer coordination',
                    'Shortlist of three checked short-stay options and booking support',
                    'SIM and data set-up',
                    'A "First 7 days in Lagos" guide',
                    'WhatsApp support for 7 days, 8am to 8pm',
                ],
                'excluded' => [
                    'The cost of the car, accommodation, SIM and data',
                    'Security escort',
                    'Support after day 7 (extra weeks available at ₦40,000 each)',
                ],
                'payment' => 'Fixed fee, paid in full before arrival. Vendor costs are shown on the same quote and paid by you to the vendor.',
                'popular' => false,
            ],
            [
                'slug' => 'home-finder',
                'name' => 'Home Finder',
                'tier' => 'Core',
                'path' => '/home-search-lagos',
                'short' => 'A verified long-term rental in Lagos, found and checked for you, with a full first-year cost sheet before you pay.',
                'audience' => 'Returnees, expatriates and relocating professionals who need a long-term rental in Lagos and cannot spend weeks viewing.',
                'problem' => 'Viewing from abroad is impossible, agents are unregulated, and a bad landlord costs a year of rent paid in advance.',
                'fee_label' => '₦150,000 / ₦300,000 / ₦450,000',
                'fee_usd' => '$115 / $230 / $345',
                'fee_note' => 'By annual rent band: up to ₦4m, ₦4m to ₦10m, above ₦10m.',
                'bands' => [
                    ['label' => 'Annual rent up to ₦4m', 'fee' => '₦150,000', 'usd' => '$115'],
                    ['label' => 'Annual rent ₦4m to ₦10m', 'fee' => '₦300,000', 'usd' => '$230'],
                    ['label' => 'Annual rent above ₦10m', 'fee' => '₦450,000', 'usd' => '$345'],
                ],
                'included' => [
                    'Needs brief and area recommendation',
                    'Shortlist of 5 to 8 properties with photos and video',
                    'Up to two days of accompanied or live-video viewings',
                    'Identity and ownership checks on landlord and agent, as far as documents allow',
                    'A full first-year cost sheet: rent, service charge, caution deposit, agency and legal fees',
                    'Negotiation on your behalf',
                    'Lease review coordinated with a partner lawyer',
                    'Move-in inspection with dated photos',
                ],
                'excluded' => [
                    'Rent, deposits, agency and legal fees, and the lawyer\'s own fee',
                    'Any guarantee of a landlord\'s future conduct',
                    'Property management after move-in',
                ],
                'payment' => '50% to start the search, 50% on a signed lease. If a listing agent shares commission with Setudown, you are told in writing.',
                'popular' => true,
            ],
            [
                'slug' => 'settle-in-complete',
                'name' => 'Settle-In Complete',
                'tier' => 'Core',
                'path' => '/settle-in-lagos',
                'short' => 'Everything in Lagos Landing and Home Finder, plus utilities, schools, admin appointments and 30 days of support.',
                'audience' => 'Families and returnees who want everything handled over their first 30 days in Lagos.',
                'problem' => 'A family move has twenty moving parts at once: a home, schools, power, internet, bank and paperwork, all in a city you no longer know day to day.',
                'fee_label' => '₦550,000',
                'fee_usd' => '$425',
                'fee_note' => 'Add ₦150,000 where annual rent is above ₦10m.',
                'included' => [
                    'Lagos Landing and Home Finder (middle rent band)',
                    'Utilities and internet set-up coordination',
                    'Guidance and appointment support for NIN and a bank account',
                    'School shortlist and three visits where there are children',
                    'Introductions for domestic set-up',
                    '30 days of WhatsApp support',
                    'A day-30 review call',
                ],
                'excluded' => [
                    'All third-party costs',
                    'School fees',
                    'Immigration filings of any kind',
                    'Employing domestic staff on your behalf',
                ],
                'payment' => '60% on booking, 40% at lease signing.',
                'popular' => false,
            ],
            [
                'slug' => 'move-coordination',
                'name' => 'Move Coordination',
                'tier' => 'Core',
                'path' => '/moving-within-nigeria',
                'short' => 'Three vetted mover quotes, a video inventory and someone supervising move day in Lagos.',
                'audience' => 'Households moving within Lagos or between Nigerian cities, and Home Finder clients moving into their new home.',
                'problem' => 'Movers quote by phone, turn up late, and disputes over damage are hard to win without a record.',
                'fee_label' => '12% of the mover\'s invoice',
                'fee_usd' => 'Naira only',
                'fee_note' => 'Minimum ₦80,000.',
                'included' => [
                    'Inventory by video, with fragile and high-value items listed',
                    'Three written quotes from vetted movers with goods-in-transit cover',
                    'Booking and confirmation',
                    'Move-day supervision in Lagos',
                    'A snag list agreed with you and the mover the same day',
                    'Handling any dispute with the mover',
                ],
                'excluded' => [
                    'The mover\'s charges',
                    'Packing materials',
                    'Insurance premium',
                    'Storage',
                ],
                'payment' => 'Paid before move day. You pay the mover directly.',
                'popular' => false,
            ],
            [
                'slug' => 'visit-and-event-concierge',
                'name' => 'Visit and Event Concierge',
                'tier' => 'Seasonal',
                'path' => '/packages#visit-and-event-concierge',
                'short' => 'Accommodation, transport and vendor coordination for a December or summer stay, a wedding or a family event.',
                'audience' => 'Diaspora visitors coming to Lagos for December or summer stays, weddings and family events.',
                'problem' => 'A short visit has no room for error: the short-let, the driver and the vendors all need to be right first time.',
                'fee_label' => 'From ₦180,000',
                'fee_usd' => 'From $140',
                'fee_note' => 'Quoted per brief. Available November to January.',
                'included' => [
                    'A logistics plan for the stay',
                    'Accommodation and transport sourcing',
                    'Vendor shortlist and coordination for one event',
                    'One day on site',
                ],
                'excluded' => [
                    'Vendor costs',
                    'Full wedding planning (referred to a planner)',
                ],
                'payment' => 'Quoted per brief. Full payment before the event week.',
                'popular' => false,
            ],
            [
                'slug' => 'corporate-settling-in',
                'name' => 'Corporate Settling-In',
                'tier' => 'Pilot',
                'path' => '/for-employers',
                'short' => 'Lagos Landing and Home Finder for one new hire, with a weekly update to HR and a day-30 report.',
                'audience' => 'Small and mid-sized employers, schools, hospitals, NGOs and start-ups hiring from abroad or another state, with no mobility department.',
                'problem' => 'A new hire who spends their first month house-hunting is not productive, and HR has no time to vet agents.',
                'fee_label' => '₦450,000 per assignee',
                'fee_usd' => '$345',
                'fee_note' => 'One assignee at a time. Purchase order required.',
                'included' => [
                    'Lagos Landing and Home Finder for the employee',
                    'A weekly update to HR',
                    'A day-30 report',
                ],
                'excluded' => [
                    'Work permits and immigration (referred to a partner)',
                    'Rent and all third-party costs',
                    'Tax advice',
                ],
                'payment' => 'Purchase order required. 50% on order, 50% on move-in, payable within 14 days.',
                'popular' => false,
            ],
        ];
    }

    public static function core(): array
    {
        return array_values(array_filter(self::all(), fn ($p) => $p['tier'] === 'Core'));
    }

    public static function find(string $slug): ?array
    {
        foreach (self::all() as $package) {
            if ($package['slug'] === $slug) {
                return $package;
            }
        }

        return null;
    }

    public static function addons(): array
    {
        return [
            ['name' => 'Relocation Planning Session', 'price' => '₦25,000 / $20', 'detail' => 'A 60-minute call for people who want advice before they are ready to book. Credited against any package booked within 30 days.'],
            ['name' => 'Extra support week', 'price' => '₦40,000', 'detail' => 'Extends Lagos Landing WhatsApp support by seven days.'],
            ['name' => 'Utilities and internet set-up', 'price' => '₦60,000', 'detail' => 'Coordination of power, water and internet connections after a Home Finder move-in.'],
            ['name' => 'School shortlist and three visits', 'price' => '₦100,000', 'detail' => 'For Home Finder clients with children.'],
        ];
    }

    public static function moneyRule(): array
    {
        return [
            'Setudown never pays a vendor from its own funds. You pay vendors directly wherever possible.',
            'Where Setudown must pay on your behalf, the full amount is received first into an account used for nothing else, you receive the vendor\'s receipt, and any balance is returned within 3 working days.',
            'Rent and deposits are always paid by you straight to the landlord or the landlord\'s lawyer. They never pass through Setudown.',
            'Every quote has three lines: the Setudown fee, vendor costs itemised at cost, and a coordination charge of 10% (minimum ₦10,000) only where Setudown buys on your behalf.',
            'No work starts before the agreed payment stage, and no cash is handled.',
        ];
    }
}
