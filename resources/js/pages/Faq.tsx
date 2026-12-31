import CtaBand from '@/components/site/CtaBand';
import FaqList from '@/components/site/FaqList';
import PageHero from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import type { Faq as FaqItem } from '@/types';
import { Link } from '@inertiajs/react';

export default function Faq({ faqs }: { faqs: FaqItem[] }) {
    return (
        <GuestLayout>
            <PageHero
                eyebrow="FAQ"
                title="Questions people ask before they book."
                lead="Prices, payment, how properties are checked, what Setudown does not do, and what happens after you enquire. If yours is not here, ask on WhatsApp."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'FAQ', href: '/faq' },
                ]}
            />
            <section className="bg-brand-cream">
                <div className="wrap max-w-3xl py-16">
                    <FaqList faqs={faqs} />
                    <p className="text-brand-muted mt-10 text-center text-[15px]">
                        Full details of every service are on the{' '}
                        <Link href="/packages" className="text-brand-green-deep font-semibold underline underline-offset-4">
                            packages page
                        </Link>
                        . The legal terms are in the{' '}
                        <Link href="/terms" className="text-brand-green-deep font-semibold underline underline-offset-4">
                            terms of service
                        </Link>
                        .
                    </p>
                </div>
            </section>
            <CtaBand
                title="Still have a question?"
                text="Send it on WhatsApp or book a call. You get an honest answer, including when the answer is that Setudown is not the right fit."
            />
        </GuestLayout>
    );
}
