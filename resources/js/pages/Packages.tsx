import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import EnquiryForm from '@/components/site/EnquiryForm';
import MoneyRule from '@/components/site/MoneyRule';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import GuestLayout from '@/layouts/guest-layout';
import type { Addon, Package } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowRight, Check, X } from 'lucide-react';

interface Props {
    packages: Package[];
    addons: Addon[];
    moneyRule: string[];
    usdNote: string;
}

function PackageDetail({ pkg }: { pkg: Package }) {
    const hasPage = !pkg.path.includes('#');
    return (
        <Reveal as="article" className={`card scroll-mt-28 p-6 md:p-8 ${pkg.popular ? 'ring-brand-green ring-2' : ''}`}>
            <div id={pkg.slug} className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-brand-green/10 text-brand-green-deep rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide uppercase">
                            {pkg.tier === 'Core' ? 'Core service' : pkg.tier}
                        </span>
                        {pkg.popular && (
                            <span className="bg-brand-green rounded-full px-2.5 py-1 text-xs font-semibold text-white uppercase">Most requested</span>
                        )}
                    </div>
                    <h2 className="mt-3 text-3xl font-semibold">{pkg.name}</h2>
                    <p className="text-brand-muted mt-2 text-[15px] leading-relaxed">{pkg.short}</p>

                    <div className="bg-brand-cream-light mt-5 rounded-2xl p-5">
                        <p className="text-brand-muted text-xs font-semibold tracking-wider uppercase">Setudown fee</p>
                        <p className="text-brand-ink mt-1 font-serif text-3xl font-semibold">{pkg.fee_label}</p>
                        <p className="text-brand-muted mt-1 text-sm">
                            {pkg.fee_usd !== 'Naira only' ? `About ${pkg.fee_usd}. ` : ''}
                            {pkg.fee_note}
                        </p>
                        {pkg.bands && (
                            <ul className="divide-brand-line border-brand-line mt-3 divide-y border-y text-sm">
                                {pkg.bands.map((b) => (
                                    <li key={b.label} className="flex items-center justify-between py-2">
                                        <span className="text-brand-muted">{b.label}</span>
                                        <span className="text-brand-ink font-semibold">
                                            {b.fee} <span className="text-brand-muted font-normal">({b.usd})</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <p className="text-brand-text mt-3 text-sm leading-relaxed">
                            <strong>Payment:</strong> {pkg.payment}
                        </p>
                    </div>

                    <p className="mt-5 text-[15px] leading-relaxed">
                        <strong className="text-brand-ink">For:</strong> <span className="text-brand-muted">{pkg.audience}</span>
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        {hasPage ? (
                            <Link href={pkg.path} className="btn-primary">
                                Full details
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        ) : (
                            <BookCallButton variant="primary" location={`packages-${pkg.slug}`}>
                                Ask about dates
                            </BookCallButton>
                        )}
                        <WhatsAppButton variant="outline" topic={pkg.name} location={`packages-${pkg.slug}`}>
                            Ask on WhatsApp
                        </WhatsAppButton>
                    </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                    <div>
                        <h3 className="text-brand-green-deep text-base font-semibold">Included</h3>
                        <ul className="mt-3 space-y-2">
                            {pkg.included.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed">
                                    <Check className="text-brand-green mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-brand-ink text-base font-semibold">Not included</h3>
                        <ul className="mt-3 space-y-2">
                            {pkg.excluded.map((item) => (
                                <li key={item} className="text-brand-text/85 flex items-start gap-2.5 text-[15px] leading-relaxed">
                                    <X className="text-brand-muted mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </Reveal>
    );
}

export default function Packages({ packages, addons, moneyRule, usdNote }: Props) {
    const core = packages.filter((p) => p.tier === 'Core');
    const others = packages.filter((p) => p.tier !== 'Core');

    return (
        <GuestLayout>
            <PageHero
                eyebrow="Packages and prices"
                title="Six services. Six fixed fees. Nothing hidden in the small print."
                lead="Every fee below is the same on every page of this site and on your quote. Vendor costs such as rent, car hire, movers and lawyers are itemised separately, at cost, and paid by you to the vendor."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'Packages', href: '/packages' },
                ]}
            >
                <BookCallButton location="packages-hero" />
                <WhatsAppButton variant="ghost-light" location="packages-hero" topic="which package fits my move" />
            </PageHero>

            {/* Summary table */}
            <section className="bg-white" aria-labelledby="summary">
                <div className="wrap py-14">
                    <h2 id="summary" className="sr-only">
                        Price summary
                    </h2>
                    <div className="border-brand-line overflow-x-auto rounded-2xl border">
                        <table className="w-full min-w-[640px] text-left text-[15px]">
                            <thead className="bg-brand-cream-light text-brand-muted text-xs tracking-wider uppercase">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Service</th>
                                    <th className="px-5 py-3 font-semibold">Setudown fee</th>
                                    <th className="px-5 py-3 font-semibold">Dollar guide</th>
                                    <th className="px-5 py-3 font-semibold">Paid</th>
                                </tr>
                            </thead>
                            <tbody className="divide-brand-line divide-y">
                                {packages.map((p) => (
                                    <tr key={p.slug} className="hover:bg-brand-cream/60">
                                        <td className="px-5 py-3.5">
                                            <a href={`#${p.slug}`} className="text-brand-ink hover:text-brand-green-deep font-semibold">
                                                {p.name}
                                            </a>
                                            <span className="text-brand-muted block text-xs">{p.tier === 'Core' ? 'Core' : p.tier}</span>
                                        </td>
                                        <td className="text-brand-ink px-5 py-3.5 font-semibold">{p.fee_label}</td>
                                        <td className="text-brand-muted px-5 py-3.5">{p.fee_usd}</td>
                                        <td className="text-brand-muted px-5 py-3.5">{p.payment.split('.')[0]}.</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-brand-muted mt-4 text-sm leading-relaxed">{usdNote}</p>
                </div>
            </section>

            {/* Core detail */}
            <section className="bg-brand-cream" aria-labelledby="core">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Core services" title={<span id="core">The four services most people book</span>} />
                    <div className="mt-12 space-y-8">
                        {core.map((p) => (
                            <PackageDetail key={p.slug} pkg={p} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Seasonal and pilot */}
            <section className="bg-white" aria-labelledby="others">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="Seasonal and pilot"
                        title={<span id="others">Available in season, or for one employer at a time</span>}
                        lead="Visit and Event Concierge runs from November to January. The Corporate Settling-In pilot takes one assignee at a time."
                    />
                    <div className="mt-12 space-y-8">
                        {others.map((p) => (
                            <PackageDetail key={p.slug} pkg={p} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Add-ons */}
            <section className="bg-brand-cream-light" aria-labelledby="addons">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Add-ons" title={<span id="addons">Small extras, priced in advance</span>} />
                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {addons.map((a) => (
                            <div key={a.name} className="card p-5">
                                <p className="text-brand-ink font-serif text-xl font-semibold">{a.price}</p>
                                <h3 className="mt-1 text-base font-semibold">{a.name}</h3>
                                <p className="text-brand-muted mt-2 text-sm leading-relaxed">{a.detail}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-brand-muted mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed">
                        No discounts: if a fee is more than you want to spend, scope is removed instead. The only reductions are a 10% credit for a
                        referral that books, and a 10% founding-client price for the first five clients who agree to a review and a short case study.
                    </p>
                </div>
            </section>

            <MoneyRule rules={moneyRule} />

            <section className="bg-brand-cream" aria-labelledby="enquire">
                <div className="wrap py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                        <div>
                            <span className="eyebrow">Not sure which one?</span>
                            <h2 id="enquire" className="mt-3 text-3xl font-semibold md:text-4xl">
                                Tell us the move and we will recommend one package
                            </h2>
                            <p className="text-brand-muted mt-4 text-lg leading-relaxed">
                                One package, not an upsell. If a cheaper option covers what you need, that is the one you will be quoted.
                            </p>
                        </div>
                        <EnquiryForm title="Which package fits my move?" />
                    </div>
                </div>
            </section>

            <CtaBand showForm={false} />
        </GuestLayout>
    );
}
