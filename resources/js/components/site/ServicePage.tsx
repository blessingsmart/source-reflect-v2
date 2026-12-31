import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import EnquiryForm from '@/components/site/EnquiryForm';
import FaqList from '@/components/site/FaqList';
import FounderNote from '@/components/site/FounderNote';
import { GuidesPreview } from '@/components/site/GuideCard';
import MoneyRule from '@/components/site/MoneyRule';
import PackageCard from '@/components/site/PackageCard';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import GuestLayout from '@/layouts/guest-layout';
import type { Faq, Package, PostSummary } from '@/types';
import { Check, X } from 'lucide-react';
import type { ReactNode } from 'react';

export interface ServiceStep {
    title: string;
    text: string;
}

export interface ServicePageProps {
    package: Package;
    related: Package[];
    moneyRule: string[];
    faqs: Faq[];
    latestPosts: PostSummary[];
}

export default function ServicePage({
    data,
    eyebrow,
    headline,
    lead,
    whoFor,
    steps,
    extra,
    whatsappTopic,
}: {
    data: ServicePageProps;
    eyebrow: string;
    headline: ReactNode;
    lead: ReactNode;
    whoFor: { title: string; text: string }[];
    steps: ServiceStep[];
    extra?: ReactNode;
    whatsappTopic: string;
}) {
    const pkg = data.package;
    const crumbs = [
        { title: 'Home', href: '/' },
        { title: 'Packages', href: '/packages' },
        { title: pkg.name, href: pkg.path },
    ];

    return (
        <GuestLayout>
            <PageHero
                eyebrow={eyebrow}
                title={headline}
                lead={lead}
                crumbs={crumbs}
                aside={
                    <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                        <p className="text-brand-gold-bright text-xs font-semibold tracking-wider uppercase">Setudown fee</p>
                        <p className="mt-2 font-serif text-3xl font-semibold text-white md:text-4xl">{pkg.fee_label}</p>
                        <p className="mt-1 text-sm text-white/75">
                            {pkg.fee_usd !== 'Naira only' ? `About ${pkg.fee_usd}. ` : ''}
                            {pkg.fee_note}
                        </p>
                        {pkg.bands && (
                            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10 text-sm">
                                {pkg.bands.map((b) => (
                                    <li key={b.label} className="flex items-center justify-between py-2">
                                        <span className="text-white/80">{b.label}</span>
                                        <span className="font-semibold text-white">
                                            {b.fee} <span className="font-normal text-white/60">({b.usd})</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <p className="mt-4 text-sm leading-relaxed text-white/75">{pkg.payment}</p>
                        <div className="mt-5 flex flex-col gap-2">
                            <BookCallButton location="service-hero" className="w-full" />
                            <WhatsAppButton variant="ghost-light" location="service-hero" topic={whatsappTopic} className="w-full">
                                Ask on WhatsApp
                            </WhatsAppButton>
                        </div>
                    </div>
                }
            >
                <div className="w-full max-w-md">
                    <FounderNote tone="dark" />
                </div>
            </PageHero>

            {/* Who it is for */}
            <section className="bg-white" aria-labelledby="who-for">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Who it is for" title={<span id="who-for">{pkg.audience}</span>} lead={pkg.problem} />
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {whoFor.map((w, i) => (
                            <Reveal key={w.title} delay={i * 0.06} className="card p-6">
                                <h3 className="text-xl font-semibold">{w.title}</h3>
                                <p className="text-brand-muted mt-2 text-[15px] leading-relaxed">{w.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Included / excluded */}
            <section className="bg-brand-cream-light" aria-labelledby="scope">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="Exactly what you get"
                        title={<span id="scope">Included, and not included</span>}
                        lead="Both lists appear on your quote and in the agreement, so the scope never drifts."
                    />
                    <div className="mt-12 grid gap-6 lg:grid-cols-2">
                        <div className="card p-6 md:p-8">
                            <h3 className="text-brand-green-deep text-xl font-semibold">Included in the fee</h3>
                            <ul className="mt-5 space-y-3">
                                {pkg.included.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed">
                                        <Check className="text-brand-green mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="card p-6 md:p-8">
                            <h3 className="text-brand-ink text-xl font-semibold">Not included</h3>
                            <ul className="mt-5 space-y-3">
                                {pkg.excluded.map((item) => (
                                    <li key={item} className="text-brand-text/90 flex items-start gap-3 text-[15px] leading-relaxed">
                                        <X className="text-brand-muted mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="bg-brand-cream-light text-brand-muted mt-6 rounded-xl p-4 text-sm leading-relaxed">
                                <strong className="text-brand-ink">Payment:</strong> {pkg.payment}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Steps */}
            <section className="bg-white" aria-labelledby="steps">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="What happens, in order" title={<span id="steps">How {pkg.name} works</span>} />
                    <ol className="mx-auto mt-12 max-w-3xl space-y-4">
                        {steps.map((s, i) => (
                            <Reveal
                                key={s.title}
                                as="li"
                                delay={i * 0.05}
                                className="border-brand-line shadow-card flex gap-5 rounded-2xl border bg-white p-5"
                            >
                                <span className="bg-brand-green/10 text-brand-green-deep flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold">
                                    {i + 1}
                                </span>
                                <div>
                                    <h3 className="text-lg font-semibold">{s.title}</h3>
                                    <p className="text-brand-muted mt-1 text-[15px] leading-relaxed">{s.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {extra}

            <MoneyRule rules={data.moneyRule} compact />

            {data.faqs.length > 0 && (
                <section className="bg-brand-cream" aria-labelledby="service-faq">
                    <div className="wrap py-20">
                        <SectionHeading eyebrow="Questions" title={<span id="service-faq">{pkg.name} questions, answered</span>} />
                        <div className="mx-auto mt-10 max-w-3xl">
                            <FaqList faqs={data.faqs} />
                        </div>
                    </div>
                </section>
            )}

            {/* Enquiry */}
            <section className="bg-brand-cream-light" aria-labelledby="enquire">
                <div className="wrap py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                        <div>
                            <span className="eyebrow">Next step</span>
                            <h2 id="enquire" className="mt-3 text-3xl font-semibold md:text-4xl">
                                Request {pkg.name}
                            </h2>
                            <p className="text-brand-muted mt-4 text-lg leading-relaxed">
                                Send the form or book the free 20-minute call. Either way you get a written quote the same day as the call, valid for
                                14 days, before any payment.
                            </p>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                                <BookCallButton location="service-enquire" />
                                <WhatsAppButton variant="outline" location="service-enquire" topic={whatsappTopic} />
                            </div>
                        </div>
                        <EnquiryForm defaultService={pkg.slug} title={`Enquire about ${pkg.name}`} />
                    </div>
                </div>
            </section>

            {/* Related */}
            <section className="bg-white" aria-labelledby="related">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Other services" title={<span id="related">Often booked alongside</span>} />
                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {data.related.map((p) => (
                            <PackageCard key={p.slug} pkg={{ ...p, popular: false }} compact />
                        ))}
                    </div>
                </div>
            </section>

            <GuidesPreview posts={data.latestPosts} />
            <CtaBand topic={whatsappTopic} />
        </GuestLayout>
    );
}
