<?php

namespace App\Content;

class Faqs
{
    /** General questions shown on the home page and /faq. */
    public static function general(): array
    {
        return [
            [
                'q' => 'What exactly does Setudown do?',
                'a' => 'Setudown is a settling-in service for people moving to Lagos. One named person meets you at the airport, finds and checks a home for you, coordinates your move and gets you set up, for a fixed fee agreed before you pay for anything else. Setudown does not file visas, hold rent or act as an estate agent.',
            ],
            [
                'q' => 'Who is Setudown for?',
                'a' => 'Mainly Nigerians living abroad who are moving back to Lagos or coming for a long stay, and professionals and families moving to or within Lagos. Small employers relocating one new hire can use the Corporate Settling-In pilot.',
            ],
            [
                'q' => 'How much does it cost?',
                'a' => 'Fees are fixed and published: Lagos Landing ₦120,000, Home Finder ₦150,000 to ₦450,000 depending on the rent band, Settle-In Complete ₦550,000, Move Coordination 12% of the mover\'s invoice with a minimum of ₦80,000. Vendor costs such as rent, car hire and movers are quoted separately and paid by you to the vendor.',
            ],
            [
                'q' => 'Can I pay in dollars or pounds?',
                'a' => 'Naira is the base price. Dollar figures are shown as a convenience at a planning rate of about ₦1,400 to $1 plus card and exchange costs. A dollar quote is valid for 14 days. International cards and bank transfers are accepted through a payment link.',
            ],
            [
                'q' => 'Does Setudown hold my rent or deposit?',
                'a' => 'No. Rent and deposits are always paid by you directly to the landlord or the landlord\'s lawyer. Setudown never pays a vendor from its own funds, and where it must pay on your behalf, the money is received first into a separate account and you receive the vendor\'s receipt.',
            ],
            [
                'q' => 'How do you check a property or a landlord?',
                'a' => 'Each shortlisted property is visited in daylight and recorded on video. The agent\'s registration and identity are checked, ownership documents are reviewed as far as they allow, and the lease is reviewed with a partner lawyer before you pay. You receive a full first-year cost sheet so there are no surprise fees.',
            ],
            [
                'q' => 'Can you help with my visa or immigration paperwork?',
                'a' => 'No. Setudown does not advise on, estimate or file visas, permits or immigration documents. Those questions are referred to a licensed immigration practitioner.',
            ],
            [
                'q' => 'Which areas of Lagos do you cover?',
                'a' => 'The Lekki to Ajah corridor, Ikoyi and Victoria Island, and Ikeja, Yaba and Gbagada on the mainland. Other Nigerian cities are handled on request through a vetted partner, and moves between cities are covered by Move Coordination.',
            ],
            [
                'q' => 'How quickly do you reply?',
                'a' => 'Within 2 working hours, 8am to 6pm Lagos time, Monday to Saturday. The fastest way to reach Setudown is WhatsApp.',
            ],
            [
                'q' => 'What happens after I send an enquiry?',
                'a' => 'You get a personal reply within 2 working hours with a few questions about where you are now, your dates and what you need. Then a free 20-minute call, a written quote the same day, and work starts once the first payment stage is received and the one-page agreement is signed.',
            ],
            [
                'q' => 'Is the first call really free?',
                'a' => 'Yes. The 20-minute consultation is free and carries no obligation. If you want a longer planning conversation before you are ready to book, the 60-minute Relocation Planning Session costs ₦25,000 and is credited against any package booked within 30 days.',
            ],
            [
                'q' => 'Is Setudown a registered company?',
                'a' => 'Yes. Setudown Ltd is registered in Nigeria with RC number 8788565 and is based in Lagos.',
            ],
        ];
    }

    public static function homeFinder(): array
    {
        return [
            ['q' => 'How long does a home search take?', 'a' => 'Most searches produce a shortlist within one to two weeks of the brief, with viewings scheduled on up to two days. Lease negotiation and the lawyer\'s review add a few days more. Dates depend on your budget and area.'],
            ['q' => 'What if I do not like any of the shortlisted properties?', 'a' => 'The brief is refined and a second shortlist is produced. The fee covers the search until a lease is signed or you decide to stop; it is not charged per viewing.'],
            ['q' => 'Do I still pay agency and legal fees?', 'a' => 'Yes. Agency and legal fees are set by the agent and the landlord\'s lawyer and are paid by you. They appear on your first-year cost sheet before you commit, and Setudown negotiates them where it can.'],
            ['q' => 'Can you guarantee the landlord will behave?', 'a' => 'No. Setudown checks identity, ownership documents and the lease as far as they allow, which removes the most common problems. It cannot guarantee a landlord\'s future conduct, and says so in writing.'],
        ];
    }

    public static function employers(): array
    {
        return [
            ['q' => 'How many employees can you relocate at once?', 'a' => 'One assignee at a time during the pilot. This is deliberate: a single founder-led service that does the job well for one person is worth more to you than a team promise that cannot be kept.'],
            ['q' => 'Do you handle work permits?', 'a' => 'No. Work permits and immigration are referred to a licensed partner. Setudown handles arrival, housing and settling-in.'],
            ['q' => 'How do we pay?', 'a' => 'A purchase order is required. 50% on order and 50% on move-in, each payable within 14 days. Rent and vendor costs are paid by the employee or the employer directly.'],
            ['q' => 'What does HR receive?', 'a' => 'A weekly WhatsApp or email update during the assignment and a day-30 report covering what was done, what was spent and what remains open.'],
        ];
    }
}
