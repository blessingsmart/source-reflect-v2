import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import { useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function CtaBand({
    title = 'Tell us about your move. A real person replies within 2 working hours.',
    text,
    topic = 'my move to Lagos',
    showForm = true,
}: {
    title?: ReactNode;
    text?: ReactNode;
    topic?: string;
    showForm?: boolean;
}) {
    const site = useSite();
    return (
        <section className="bg-brand-ink relative overflow-hidden text-white">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="bg-brand-gold/10 absolute -right-32 -bottom-40 h-[520px] w-[520px] rounded-full blur-3xl" />
            </div>
            <div className="wrap relative py-20 text-center">
                <h2 className="mx-auto max-w-3xl text-3xl font-semibold !text-white md:text-4xl">{title}</h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
                    {text ?? <>The first 20-minute call is free and carries no obligation. {site.hours}.</>}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <BookCallButton location="cta-band" />
                    <WhatsAppButton variant="ghost-light" location="cta-band" topic={topic} />
                </div>
                {showForm && (
                    <p className="mt-6 text-sm text-white/60">
                        Prefer to write?{' '}
                        <Link href="/contact" className="text-brand-gold-bright font-medium underline underline-offset-4">
                            Send the enquiry form
                        </Link>
                    </p>
                )}
            </div>
        </section>
    );
}
