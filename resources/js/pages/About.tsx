import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import { FounderAvatar } from '@/components/site/FounderNote';
import GoogleReviews from '@/components/site/GoogleReviews';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import GuestLayout from '@/layouts/guest-layout';
import { useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';
import { Check, Linkedin, X } from 'lucide-react';

const vetting = [
    {
        title: 'Identity and registration',
        text: 'A registered business or a valid ID, with phone and address confirmed. Estate agents must be registered with LASRERA.',
    },
    { title: 'Two references called', text: 'Not read, called. Previous clients or businesses who have used the vendor in the last year.' },
    {
        title: 'Cover seen',
        text: 'Movers show goods-in-transit cover. Drivers show vehicle papers. If the paperwork is not there, the vendor is not used.',
    },
    { title: 'Rates in writing', text: 'Agreed before the first job, with any referral terms disclosed to you. No surprise charges on the day.' },
    { title: 'One small test job', text: 'Every vendor does a small job for Setudown before they ever do one for a client.' },
    {
        title: 'A back-up for every category',
        text: 'Two per category, confirmed 24 hours and 2 hours before. One serious failure and a vendor is replaced.',
    },
];

const wont = [
    'File visas or give immigration advice',
    'Act as an estate agent or sell its own housing',
    'Hold rent or deposits, or pay vendors from its own money',
    'Promise 24/7 cover, a team or an office it does not have',
    'Publish a testimonial that is not a real, public review',
    'Give legal, tax or security guarantees',
];

export default function About() {
    const site = useSite();
    return (
        <GuestLayout>
            <PageHero
                eyebrow="About Setudown"
                title="The person on the ground when you move to Lagos."
                lead={`Setudown Ltd is a founder-led settling-in service registered in Nigeria (RC ${site.rcNumber}) and based in Lagos. One named person, a short list of fixed-fee services, and a rule for how your money is handled.`}
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'About', href: '/about' },
                ]}
            />

            {/* Founder */}
            <section className="bg-white" aria-labelledby="founder">
                <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr] lg:items-start">
                    <div className="card p-7 text-center">
                        <FounderAvatar size="h-40 w-40" className="ring-brand-gold/50 mx-auto ring-4" />
                        <h2 id="founder" className="mt-5 text-2xl font-semibold">
                            {site.founder.name}
                        </h2>
                        <p className="text-brand-muted">{site.founder.role}, Setudown Ltd</p>
                        <a
                            href={site.founder.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-green-deep mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
                        >
                            <Linkedin className="h-4 w-4" aria-hidden="true" />
                            LinkedIn profile
                        </a>
                        <div className="text-brand-muted mt-6 space-y-2 text-left text-sm">
                            <p>
                                <strong className="text-brand-ink">Based:</strong> Lagos, Nigeria
                            </p>
                            <p>
                                <strong className="text-brand-ink">Hours:</strong> {site.hours}
                            </p>
                            <p>
                                <strong className="text-brand-ink">Company:</strong> {site.legalName}, RC {site.rcNumber}
                            </p>
                        </div>
                    </div>
                    <div className="prose-article">
                        <span className="eyebrow">Why Setudown exists</span>
                        <h2 className="!mt-3">A business built around one problem</h2>
                        <p>
                            People who move to Lagos from a distance have the same experience again and again. They cannot view a flat themselves, so
                            they trust a photo. They cannot check a landlord, so they trust an agent. They cannot wait for an electrician, so they pay
                            whoever turns up. And the relative who offered to help has a cousin who happens to be an agent.
                        </p>
                        <p>
                            Setudown was started to be the neutral person in that picture: someone in Lagos who answers before you arrive, who has
                            seen the property in daylight, who tells you the full first-year cost before you commit, and whose fee is published so
                            there is nothing to negotiate and nothing hidden in the rent.
                        </p>
                        <p>
                            It is deliberately small. One city, four core services, a written checklist for every job and a weekly routine of
                            answering every enquiry within two working hours. The aim is not to be the biggest relocation company in Nigeria. It is to
                            be the one person you are glad you called.
                        </p>
                        <p className="note">
                            The founder's own story, in the founder's words, belongs here. Until it is written, this page says only what can be
                            proved: who runs Setudown, how it is registered, how vendors are checked and what it will not do.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <BookCallButton location="about" />
                            <WhatsAppButton variant="outline" location="about" topic="my move to Lagos" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Vetting */}
            <section className="bg-brand-cream-light" aria-labelledby="vetting">
                <div className="wrap py-20">
                    <SectionHeading
                        eyebrow="How vendors are vetted"
                        title={<span id="vetting">Every driver, host, agent and mover passes the same six checks</span>}
                        lead="Once per vendor, recorded in a register, and repeated if anything changes. This is the work you are paying for."
                    />
                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {vetting.map((v, i) => (
                            <Reveal key={v.title} delay={i * 0.05} className="card p-6">
                                <span className="bg-brand-green/10 text-brand-green-deep flex h-10 w-10 items-center justify-center rounded-full">
                                    <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                                </span>
                                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                                <p className="text-brand-muted mt-2 text-[15px] leading-relaxed">{v.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Won't do */}
            <section className="bg-white" aria-labelledby="wont">
                <div className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
                    <div>
                        <span className="eyebrow">Said plainly</span>
                        <h2 id="wont" className="mt-3 text-3xl font-semibold md:text-4xl">
                            What Setudown will not do
                        </h2>
                        <p className="text-brand-muted mt-4 text-lg leading-relaxed">
                            A short list of limits is a better trust signal than a long list of promises. If something you need is here, you will be
                            referred to someone who does it properly.
                        </p>
                        <p className="text-brand-muted mt-4 text-[15px]">
                            Questions about a specific situation?{' '}
                            <Link href="/faq" className="text-brand-green-deep font-semibold underline underline-offset-4">
                                Read the FAQ
                            </Link>
                            .
                        </p>
                    </div>
                    <ul className="space-y-3">
                        {wont.map((w) => (
                            <li
                                key={w}
                                className="border-brand-line bg-brand-cream flex items-start gap-3 rounded-xl border p-4 text-[15px] leading-relaxed"
                            >
                                <X className="text-brand-muted mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                {w}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <GoogleReviews compact />
            <CtaBand />
        </GuestLayout>
    );
}
