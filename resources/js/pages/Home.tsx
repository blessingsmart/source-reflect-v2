import { ActionLink, BookCallButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import FaqList from '@/components/site/FaqList';
import FounderNote from '@/components/site/FounderNote';
import GoogleReviews from '@/components/site/GoogleReviews';
import { GuidesPreview } from '@/components/site/GuideCard';
import HowItWorks from '@/components/site/HowItWorks';
import MoneyRule from '@/components/site/MoneyRule';
import PackageCard from '@/components/site/PackageCard';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import GuestLayout from '@/layouts/guest-layout';
import { useSite } from '@/lib/site';
import type { Faq, Package, PostSummary } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowRight, BadgeCheck, Eye, MapPin, Wallet } from 'lucide-react';

interface Props {
    packages: Package[];
    moneyRule: string[];
    faqs: Faq[];
    latestPosts: PostSummary[];
}

const promises = [
    {
        icon: <MapPin className="h-6 w-6" aria-hidden="true" />,
        title: 'One person you can reach',
        text: 'A named founder who has seen the property, met the landlord and will be at the airport. Not a call centre, not a form that goes nowhere.',
    },
    {
        icon: <Wallet className="h-6 w-6" aria-hidden="true" />,
        title: 'A price before you commit',
        text: 'Six fixed fees published in naira with dollar equivalents. Vendor costs such as rent, car hire and movers are itemised separately, at cost.',
    },
    {
        icon: <Eye className="h-6 w-6" aria-hidden="true" />,
        title: 'Checked before you pay',
        text: 'Video viewings in daylight, agent registration and landlord identity checks, a first-year cost sheet and a lease reviewed with a partner lawyer.',
    },
    {
        icon: <BadgeCheck className="h-6 w-6" aria-hidden="true" />,
        title: 'Your money stays yours',
        text: 'Setudown never holds rent or deposits. Vendors are paid by you directly, or from funds you can see, with receipts.',
    },
];

const audiences = [
    {
        title: 'Moving back from the UK, US or Canada',
        text: 'You are planning the return within the next year, often with family, and you need someone neutral on the ground who is not a relative.',
        href: '/moving-to-lagos',
        cta: 'Start with Moving to Lagos',
    },
    {
        title: 'Coming for a long stay',
        text: 'December, summer, a wedding or a trial run before moving. You want the airport, a checked short-let and transport handled.',
        href: '/lagos-landing',
        cta: 'See Lagos Landing',
    },
    {
        title: 'Relocating to Lagos for work',
        text: "From Abuja, Port Harcourt, Ibadan or abroad, with a few weeks' notice and no time to view flats or vet movers.",
        href: '/home-search-lagos',
        cta: 'See Home Finder',
    },
];

export default function Home({ packages, moneyRule, faqs, latestPosts }: Props) {
    const site = useSite();

    return (
        <GuestLayout>
            {/* Hero */}
            <section className="bg-brand-ink relative overflow-hidden text-white">
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <div className="bg-brand-green/20 absolute -top-48 -right-40 h-[640px] w-[640px] rounded-full blur-3xl" />
                    <div className="bg-brand-gold/10 absolute -bottom-56 -left-40 h-[560px] w-[560px] rounded-full blur-3xl" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(11,23,18,0.6))]" />
                </div>
                <div className="wrap relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:items-center">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85">
                            <span className="bg-brand-green h-2 w-2 rounded-full" aria-hidden="true" />
                            Based in Lagos · Replies within 2 working hours
                        </span>
                        <h1 className="mt-6 text-4xl font-semibold !text-white md:text-5xl lg:text-[3.6rem] lg:leading-[1.06]">
                            Moving to Lagos? One person on the ground gets you landed, housed and settled, for a fixed fee.
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
                            For Nigerians moving back from abroad and professionals relocating to Lagos. Airport arrival, a verified home search and
                            your set-up, with the price agreed before you pay for anything else.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <BookCallButton location="hero" />
                            <ActionLink href="/packages" variant="ghost-light">
                                See packages and prices
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </ActionLink>
                        </div>
                        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                            <li>Fees from ₦80,000 to ₦550,000</li>
                            <li>Rent never passes through Setudown</li>
                            <li>Setudown Ltd, RC {site.rcNumber}</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <FounderNote tone="dark" />
                        <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                            <p className="text-brand-gold-bright text-xs font-semibold tracking-wider uppercase">Most requested</p>
                            <h2 className="mt-2 text-2xl font-semibold !text-white">Home Finder</h2>
                            <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                                A shortlist with video, accompanied viewings, landlord and agent checks, a first-year cost sheet and a lawyer-reviewed
                                lease. From ₦150,000 by rent band.
                            </p>
                            <Link href="/home-search-lagos" className="text-brand-gold-bright mt-4 inline-flex items-center gap-1.5 font-semibold">
                                How Home Finder works
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who it is for */}
            <section className="bg-white" aria-labelledby="who-title">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="Who Setudown is for"
                        title={<span id="who-title">Built for the person paying personally, from a distance</span>}
                        lead="Moving companies move boxes. Corporate providers serve employers. Setudown is for the individual who needs someone trustworthy in Lagos before they arrive."
                    />
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {audiences.map((a, i) => (
                            <Reveal key={a.title} delay={i * 0.06} className="card flex flex-col p-6 md:p-7">
                                <h3 className="text-xl font-semibold">{a.title}</h3>
                                <p className="text-brand-muted mt-2 flex-1 text-[15px] leading-relaxed">{a.text}</p>
                                <Link href={a.href} className="text-brand-green-deep mt-5 inline-flex items-center gap-1.5 font-semibold">
                                    {a.cta}
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="bg-brand-cream" aria-labelledby="services-title">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="Four core services, fixed fees"
                        title={<span id="services-title">Pick the part you need, or all of it</span>}
                        lead="Prices are the same on every page and on your quote. Vendor costs are shown separately and paid by you to the vendor."
                    />
                    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {packages.map((p) => (
                            <PackageCard key={p.slug} pkg={p} />
                        ))}
                    </div>
                    <p className="text-brand-muted mt-8 text-center text-sm">
                        Also available: Visit and Event Concierge in season, and a Corporate Settling-In pilot for employers.{' '}
                        <Link href="/packages" className="text-brand-green-deep font-semibold underline underline-offset-4">
                            All six packages and prices
                        </Link>
                    </p>
                </div>
            </section>

            {/* Promises */}
            <section className="bg-white" aria-labelledby="promises-title">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="Why people trust it"
                        title={<span id="promises-title">What makes Setudown different from an agent or a relative</span>}
                    />
                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {promises.map((p, i) => (
                            <Reveal key={p.title} delay={i * 0.05} className="border-brand-line bg-brand-cream rounded-2xl border p-6">
                                <span className="bg-brand-green/10 text-brand-green-deep flex h-12 w-12 items-center justify-center rounded-xl">
                                    {p.icon}
                                </span>
                                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                                <p className="text-brand-muted mt-2 text-[15px] leading-relaxed">{p.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <HowItWorks />
            <GoogleReviews />
            <MoneyRule rules={moneyRule} compact />

            {/* FAQ */}
            <section className="bg-brand-cream" aria-labelledby="faq-title">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Good questions" title={<span id="faq-title">Before you ask</span>} />
                    <div className="mx-auto mt-10 max-w-3xl">
                        <FaqList faqs={faqs} />
                        <p className="text-brand-muted mt-6 text-center text-sm">
                            <Link href="/faq" className="text-brand-green-deep font-semibold underline underline-offset-4">
                                All questions and answers
                            </Link>
                        </p>
                    </div>
                </div>
            </section>

            <GuidesPreview posts={latestPosts} />

            <CtaBand />
        </GuestLayout>
    );
}
