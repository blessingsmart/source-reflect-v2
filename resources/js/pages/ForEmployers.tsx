import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import EnquiryForm from '@/components/site/EnquiryForm';
import FaqList from '@/components/site/FaqList';
import FounderNote from '@/components/site/FounderNote';
import MoneyRule from '@/components/site/MoneyRule';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import GuestLayout from '@/layouts/guest-layout';
import type { Faq, Package } from '@/types';
import { Check, X } from 'lucide-react';

interface Props {
    package: Package;
    faqs: Faq[];
    moneyRule: string[];
}

const fits = [
    {
        title: 'Who it suits',
        items: [
            'Small and mid-sized employers without a mobility department',
            'Schools, hospitals, NGOs and start-ups hiring from abroad or another state',
            'One assignee at a time, with a start date four or more weeks away',
        ],
    },
    {
        title: 'What HR gets',
        items: [
            'A single named contact for the whole assignment',
            'A weekly update by WhatsApp or email',
            'A day-30 report: what was done, what was spent, what is still open',
            'Purchase order and invoice, payable within 14 days',
        ],
    },
    {
        title: 'What it is not',
        items: [
            'Not bulk or group relocation',
            'Not 24/7 cover or a dedicated account team',
            'Not work permits, immigration, tax or payroll advice',
            'Not a provider of its own housing stock',
        ],
    },
];

export default function ForEmployers({ package: pkg, faqs, moneyRule }: Props) {
    return (
        <GuestLayout>
            <PageHero
                eyebrow="For employers · pilot"
                title="Your new hire housed and settled in Lagos, so they are productive in week two, not month two."
                lead="A fixed fee per assignee that covers arrival, a verified home search and set-up, with a weekly update to HR and a day-30 report. Founder-led, one assignee at a time, and honest about what it does not cover."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'For employers', href: '/for-employers' },
                ]}
                aside={
                    <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                        <p className="text-brand-gold-bright text-xs font-semibold tracking-wider uppercase">Per assignee</p>
                        <p className="mt-2 font-serif text-4xl font-semibold text-white">{pkg.fee_label}</p>
                        <p className="mt-1 text-sm text-white/75">
                            About {pkg.fee_usd}. {pkg.fee_note}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-white/75">{pkg.payment}</p>
                        <div className="mt-5 flex flex-col gap-2">
                            <BookCallButton location="employers-hero" className="w-full">
                                Book a 20-minute call
                            </BookCallButton>
                            <WhatsAppButton variant="ghost-light" location="employers-hero" topic="relocating a new hire" className="w-full">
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

            <section className="bg-white" aria-labelledby="fit">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="Honest scope"
                        title={<span id="fit">A small, well-run pilot, not a corporate mobility department</span>}
                        lead="One person who does this job well for one employee at a time is worth more to a small employer than a team promise that cannot be kept."
                    />
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {fits.map((f, i) => (
                            <Reveal key={f.title} delay={i * 0.06} className="card p-6">
                                <h3 className="text-xl font-semibold">{f.title}</h3>
                                <ul className="mt-4 space-y-2.5">
                                    {f.items.map((item) => (
                                        <li key={item} className="text-brand-text/90 flex items-start gap-2.5 text-[15px] leading-relaxed">
                                            {f.title === 'What it is not' ? (
                                                <X className="text-brand-muted mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                            ) : (
                                                <Check className="text-brand-green mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                            )}
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-brand-cream-light" aria-labelledby="scope">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Corporate Settling-In" title={<span id="scope">What the fee covers</span>} />
                    <div className="mt-12 grid gap-6 lg:grid-cols-2">
                        <div className="card p-6 md:p-8">
                            <h3 className="text-brand-green-deep text-xl font-semibold">Included</h3>
                            <ul className="mt-5 space-y-3">
                                {pkg.included.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed">
                                        <Check className="text-brand-green mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                        {item}
                                    </li>
                                ))}
                                <li className="flex items-start gap-3 text-[15px] leading-relaxed">
                                    <Check className="text-brand-green mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                    Everything listed under Lagos Landing and Home Finder: airport meeting, short-stay shortlist, SIM, property
                                    shortlist with video, viewings, verification, cost sheet, negotiation, lawyer-reviewed lease and move-in
                                    inspection
                                </li>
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
                                <strong className="text-brand-ink">Payment:</strong> {pkg.payment} Rent and vendor costs are paid by the employee or
                                the employer directly.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <MoneyRule rules={moneyRule} compact />

            <section className="bg-brand-cream" aria-labelledby="employer-faq">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Questions from HR" title={<span id="employer-faq">Straight answers</span>} />
                    <div className="mx-auto mt-10 max-w-3xl">
                        <FaqList faqs={faqs} />
                    </div>
                </div>
            </section>

            <section className="bg-white" aria-labelledby="employer-enquire">
                <div className="wrap py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                        <div>
                            <span className="eyebrow">Request the one-page outline</span>
                            <h2 id="employer-enquire" className="mt-3 text-3xl font-semibold md:text-4xl">
                                Tell us about the hire
                            </h2>
                            <p className="text-brand-muted mt-4 text-lg leading-relaxed">
                                Where they are coming from, the start date and whether housing is needed. You will receive a one-page outline and a
                                quote on purchase-order terms.
                            </p>
                        </div>
                        <EnquiryForm
                            kind="employer"
                            defaultService="corporate-settling-in"
                            title="Employer enquiry"
                            intro="For one new hire at a time. Replies within 2 working hours."
                            submitLabel="Request the outline"
                        />
                    </div>
                </div>
            </section>

            <CtaBand
                title="Prefer to talk it through first?"
                text="A 20-minute call is usually enough to say whether the pilot fits your hire and your dates."
                topic="relocating a new hire"
                showForm={false}
            />
        </GuestLayout>
    );
}
