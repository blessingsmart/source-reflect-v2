import { ActionLink, BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import EnquiryForm from '@/components/site/EnquiryForm';
import FounderNote from '@/components/site/FounderNote';
import GoogleReviews from '@/components/site/GoogleReviews';
import { GuidesPreview } from '@/components/site/GuideCard';
import HowItWorks from '@/components/site/HowItWorks';
import MoneyRule from '@/components/site/MoneyRule';
import PackageCard from '@/components/site/PackageCard';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import GuestLayout from '@/layouts/guest-layout';
import type { Package, PostSummary } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

interface Props {
    packages: Package[];
    moneyRule: string[];
    latestPosts: PostSummary[];
}

const worries = [
    {
        title: '"Where do I stay first?"',
        text: "Stay short, then choose slowly. Lagos Landing gives you a checked short-let for the first weeks so you are not signing a year's lease from a hotel room.",
        href: '/lagos-landing',
    },
    {
        title: '"How do I avoid a bad landlord or a fake agent?"',
        text: 'Registered agents only, landlord identity and ownership checks, a video of every property, and a lease reviewed with a lawyer before you pay.',
        href: '/home-search-lagos',
    },
    {
        title: '"What will it really cost?"',
        text: 'A first-year cost sheet before you commit: rent, service charge, caution deposit, agency and legal fees. Rent is only part of the bill.',
        href: '/home-search-lagos',
    },
    {
        title: '"Which area suits my family?"',
        text: 'A frank recommendation based on commute, schools and budget, not on where an agent has stock. Lekki, Ikoyi, Victoria Island, Ikeja, Yaba and Gbagada are covered.',
        href: '/guides',
    },
    {
        title: '"Who do I trust with my money from 5,000 km away?"',
        text: "Nobody has to hold it. You pay the landlord, the host and the mover directly. Setudown's fee is fixed and published.",
        href: '/packages',
    },
    {
        title: '"Power, water, internet, NIN, bank: where do I start?"',
        text: 'Settle-In Complete sequences all of it over 30 days, with someone going with you to the appointments that need a body in the room.',
        href: '/settle-in-lagos',
    },
];

const areas = [
    {
        name: 'Lekki Phase 1 and the Lekki–Ajah corridor',
        text: 'Where most returnees look first. Newer estates, long commutes to the island at peak times, a wide range of rents by estate.',
    },
    {
        name: 'Ikoyi and Victoria Island',
        text: 'Premium and close to business. Shorter commutes for island jobs, the highest rents in the city, strong short-let supply.',
    },
    {
        name: 'Ikeja and Ikeja GRA',
        text: 'The mainland option near the airport. Established, well connected and considerably cheaper than the island for comparable space.',
    },
    {
        name: 'Yaba and Gbagada',
        text: 'Value on the mainland for younger professionals, with good access to both the island bridges and the airport road.',
    },
];

export default function MovingToLagos({ packages, moneyRule, latestPosts }: Props) {
    return (
        <GuestLayout>
            <PageHero
                eyebrow="Moving to Lagos"
                title="Coming back to Lagos, or coming for the first time? Start here."
                lead="For Nigerians returning from the UK, US or Canada, long-stay visitors and professionals relocating for work. One named person in Lagos who answers before you arrive, meets you when you land and checks everything before you pay."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'Moving to Lagos', href: '/moving-to-lagos' },
                ]}
                aside={
                    <div className="space-y-4">
                        <FounderNote tone="dark" />
                        <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-[15px] leading-relaxed text-white/85">
                            <p className="text-brand-gold-bright text-xs font-semibold tracking-wider uppercase">In one line</p>
                            <p className="mt-2">
                                Lagos Landing for the arrival. Home Finder for the home. Settle-In Complete for everything over 30 days. Each has a
                                published fixed fee.
                            </p>
                        </div>
                    </div>
                }
            >
                <BookCallButton location="mtl-hero" />
                <WhatsAppButton variant="ghost-light" location="mtl-hero" topic="moving to Lagos" />
            </PageHero>

            <section className="bg-white" aria-labelledby="worries">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="The questions everyone asks"
                        title={<span id="worries">The six worries, and what Setudown does about each</span>}
                    />
                    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {worries.map((w, i) => (
                            <Reveal key={w.title} delay={i * 0.05} className="card flex flex-col p-6">
                                <h3 className="font-serif text-xl font-semibold">{w.title}</h3>
                                <p className="text-brand-muted mt-2 flex-1 text-[15px] leading-relaxed">{w.text}</p>
                                <Link href={w.href} className="text-brand-green-deep mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                                    How this is handled
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-brand-cream" aria-labelledby="mtl-services">
                <div className="wrap py-20">
                    <SectionHeading eyebrow="Services for this move" title={<span id="mtl-services">Book one part, or the whole first month</span>} />
                    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {packages.map((p) => (
                            <PackageCard key={p.slug} pkg={p} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white" aria-labelledby="areas">
                <div className="wrap py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
                        <div>
                            <span className="eyebrow">Where Setudown works</span>
                            <h2 id="areas" className="mt-3 text-3xl font-semibold md:text-4xl">
                                Four parts of Lagos, known street by street
                            </h2>
                            <p className="text-brand-muted mt-4 text-lg leading-relaxed">
                                One city, so every vendor is checked in person and no viewing is a guess. Other Nigerian cities are handled on request
                                through a vetted partner.
                            </p>
                            <ActionLink href="/guides" variant="outline" className="mt-6">
                                Read the area guides
                            </ActionLink>
                        </div>
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {areas.map((a) => (
                                <li key={a.name} className="border-brand-line bg-brand-cream rounded-2xl border p-5">
                                    <h3 className="text-lg font-semibold">{a.name}</h3>
                                    <p className="text-brand-muted mt-1.5 text-[15px] leading-relaxed">{a.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <HowItWorks showCta={false} />
            <GoogleReviews compact />
            <MoneyRule rules={moneyRule} compact />

            <section className="bg-brand-cream-light" aria-labelledby="mtl-enquire">
                <div className="wrap py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                        <div>
                            <span className="eyebrow">Start the conversation</span>
                            <h2 id="mtl-enquire" className="mt-3 text-3xl font-semibold md:text-4xl">
                                Tell us about the move
                            </h2>
                            <p className="text-brand-muted mt-4 text-lg leading-relaxed">
                                Where you are, when you are coming, who is coming with you and what you need. You get a personal reply within 2
                                working hours and a free 20-minute call.
                            </p>
                        </div>
                        <EnquiryForm />
                    </div>
                </div>
            </section>

            <GuidesPreview posts={latestPosts} />
            <CtaBand topic="moving to Lagos" showForm={false} />
        </GuestLayout>
    );
}
