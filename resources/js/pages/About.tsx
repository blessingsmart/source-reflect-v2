import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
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
                title="The person holding the plan when you move."
                lead={`Setudown Ltd is a founder-led relocation and settling-in service registered in Nigeria (RC ${site.rcNumber}) and based in Lagos. A named person, a short list of fixed-fee services, a written plan for every move, and a rule for how your money is handled.`}
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'About', href: '/about' },
                ]}
            />

            {/* Founder */}
            <section className="bg-white" aria-labelledby="founder">
                <div className="wrap grid gap-12 py-20 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-start">
                    <Reveal className="lg:sticky lg:top-28">
                        <figure className="card overflow-hidden p-0">
                            <div className="bg-brand-cream-light relative aspect-[4/5] w-full overflow-hidden">
                                <img
                                    src={site.founder.portrait}
                                    alt={`${site.founder.name}, founder of Setudown`}
                                    width={880}
                                    height={1100}
                                    loading="eager"
                                    fetchPriority="high"
                                    className="h-full w-full object-cover object-top"
                                />
                                <div
                                    className="from-brand-ink/80 pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t to-transparent"
                                    aria-hidden="true"
                                />
                                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                                    <p className="font-serif text-2xl leading-tight font-semibold">{site.founder.name}</p>
                                    <p className="text-sm text-white/85">
                                        {site.founder.role}, {site.legalName}
                                    </p>
                                </figcaption>
                            </div>
                            <div className="p-6">
                                <ul className="text-brand-text space-y-3 text-sm leading-snug">
                                    {site.founder.credentials.map((c) => (
                                        <li key={c} className="flex gap-3">
                                            <Check className="text-brand-green mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                            <span>{c}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="border-brand-line text-brand-muted mt-6 space-y-1.5 border-t pt-5 text-sm">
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
                                <a
                                    href={site.founder.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-brand-green-deep mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
                                >
                                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                                    LinkedIn profile
                                </a>
                            </div>
                        </figure>
                    </Reveal>

                    <div className="prose-article">
                        <span className="eyebrow">From the founder</span>
                        <h2 id="founder" className="!mt-3">
                            The part of moving nobody packs for
                        </h2>
                        <p className="lead">
                            There is a moment in every relocation that no checklist covers. The flight has landed, or the truck has been unloaded, and
                            the thing you planned for months is technically done. Then the real questions start. Where do I buy what I need? Who do I
                            call when something in the house stops working? How do my children get to school on Monday? How long before this place
                            stops feeling borrowed?
                        </p>
                        <p>I am Samson Popoola, and I started Setudown for that moment.</p>

                        <h3>Two disciplines, one standard</h3>
                        <p>
                            My working life has been about making complicated things run in the right order. Since 2022 I have worked at Zino Aviation
                            in Lagos, first as Operations and Project Executive and now in learning experience design and project management. Aviation
                            training is an unforgiving place to learn coordination: a single session depends on an instructor, a simulator, a schedule
                            and a set of materials all being ready at once. When one piece slips, someone who prepared carefully is left waiting. I
                            learned to plan backwards from the person at the end of the process, and to treat “nobody told me” as a failure of the
                            system, never of the person.
                        </p>
                        <p>
                            The other half of my training is in teaching. I hold an education degree from the University of Lagos and I am a
                            registered teacher. In 2018 I founded Sourcereflect, a free training initiative that has taught practical aquaculture
                            skills to more than 1,500 students and community members. Teaching leaves you with a particular habit: you stop assuming
                            people know what you know. Someone facing an unfamiliar process does not need to be impressed. They need the next step
                            explained plainly, and they need to know someone is paying attention.
                        </p>

                        <h3>A move is a project, and a period of being a beginner</h3>
                        <p>
                            Put those two habits side by side and you have my view of relocation. A move has dependencies, deadlines, suppliers and a
                            budget. It is also a period in which a capable adult becomes, for a while, a beginner. A professional who runs a
                            department cannot yet tell which neighbourhood suits her commute. A family returning to Nigeria after years abroad finds
                            that home has changed in ways no one mentioned. A company moving an employee wants that person productive, and that
                            depends on whether their household is settled.
                        </p>
                        <p>
                            Most of the help on offer treats these needs as separate purchases. One provider finds the accommodation, another moves
                            the boxes, a third handles the paperwork. The person relocating is left to be their own project manager at exactly the
                            time they have the least local knowledge. That gap is what Setudown exists to close.
                        </p>

                        <h3>What we do, and what we do not pretend to be</h3>
                        <p>
                            Setudown supports four kinds of move: abroad, into Nigeria, within Nigeria, and relocations that organisations arrange for
                            their people. Our role is coordination. We help you plan the move, sort out accommodation and logistics, find your
                            bearings in a new place, and reach the service providers you will need once you are there. Where a specialist is required,
                            we say so and connect you to one. We do not pretend to be every profession at once.
                        </p>
                        <p>
                            The name is the brief. Arriving is an event. Settling is a process, and it is the part that decides whether the move was
                            worth it. I measure our work against one question: how soon did this place start to feel like yours?
                        </p>

                        <h3>How the business is run</h3>
                        <p>
                            That standard shapes how I am building Setudown. Plans are written down, so you can see what happens next and who is
                            responsible. Costs and limits are explained before you commit. And when something goes wrong, as it sometimes does in any
                            move, you hear it from us first, along with what we are doing about it.
                        </p>
                        <p>
                            I am a Chartered Member of the Chartered Institute of Project Managers of Nigeria, and I know exactly what that is worth
                            to you: nothing, unless it shows in the way your move is handled. I would rather earn trust one well-run relocation at a
                            time than claim it in advance.
                        </p>
                        <p>
                            If you are preparing for a move, you already carry enough. Let us carry the coordination, so that you can get on with the
                            reason you are moving in the first place.
                        </p>
                        <p className="text-brand-ink font-serif text-lg">
                            Samson Popoola
                            <br />
                            <span className="text-brand-muted font-sans text-sm">Founder, Setudown</span>
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <BookCallButton location="about" />
                            <WhatsAppButton variant="outline" location="about" topic="my move" />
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
