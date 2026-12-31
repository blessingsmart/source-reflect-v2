import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import EnquiryForm from '@/components/site/EnquiryForm';
import PageHero from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import { Link } from '@inertiajs/react';
import { CheckSquare, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Group {
    title: string;
    when: string;
    items: string[];
}

const groups: Group[] = [
    {
        title: 'Four weeks before you fly',
        when: 'Documents and money',
        items: [
            'Passport valid for at least six months past your arrival, plus a photocopy and a photo of the data page on your phone',
            'Any Nigerian ID you hold (NIN slip, voter card, old driving licence): you will need a NIN for a SIM and most bank accounts',
            'Letters you may be asked for by a landlord or school: employer letter, reference, last three payslips or bank statements',
            'Tell your bank you are travelling; check your card works in Nigeria and what it charges per withdrawal',
            'Decide how you will hold naira in the first weeks: a Nigerian account you already have, a trusted relative, or a dollar card',
            'Scan every important document to a cloud folder you can open from any phone',
        ],
    },
    {
        title: 'Two weeks before',
        when: 'Where you will sleep and how you will move',
        items: [
            'Book a short stay for the first 7 to 14 nights in the area you intend to live in, not the cheapest area',
            'Confirm it has a generator or inverter, water that runs, and a gate with a guard; ask for a video, not photos',
            'Arrange airport pick-up with a named driver and a plate number, or book Lagos Landing',
            'Share your flight number and arrival time with whoever is meeting you, and a back-up contact',
            'Download the apps you will need offline: maps, a ride-hailing app, your bank, WhatsApp Business for vendors',
            'Buy a small amount of naira cash for the first day: airport trolley tips, water, a SIM',
        ],
    },
    {
        title: 'Arrival day',
        when: 'Airport to short stay',
        items: [
            'Keep your phone charged and on airplane mode with Wi-Fi until you have a local SIM',
            'Meet your driver inside the arrivals area; confirm their name and plate before getting in',
            'Buy a SIM at an official network shop or kiosk; registration requires your NIN or a passport',
            'Check in, test the water, power and locks, and photograph any damage before you unpack',
            'Send one message to family: arrived, address, driver name, next check-in time',
        ],
    },
    {
        title: 'Days 2 to 7',
        when: 'Getting functional',
        items: [
            'Set up mobile data and a bank app; register for a NIN if you do not have one',
            'Learn your area on foot and by daylight: nearest pharmacy, supermarket, cash point, fuel station, hospital',
            'Agree a weekly rate with one trusted driver, or set up ride-hailing with a saved home address',
            'Open or reactivate a Nigerian bank account; take ID, NIN, passport photos and proof of address (your short-stay booking usually works)',
            'Start your home search with a written budget for the whole first year, not just the rent',
            'Visit the areas on your shortlist at 7am and 6pm before you fall in love with a flat',
        ],
    },
    {
        title: 'Before you sign a lease',
        when: 'Renting without being cheated',
        items: [
            'Ask the agent for their LASRERA registration and the landlord for proof of ownership; walk away if either is refused',
            'See the flat in daylight, run every tap, flush every toilet, test the power with the generator off',
            'Get the full first-year cost in writing: rent, service charge, caution deposit, agency fee, legal fee, and what each covers',
            'Pay rent and deposit only to the landlord or the landlord\u2019s lawyer, with a receipt and the lease in your hands',
            'Have a lawyer read the lease; a one-day review is cheaper than a one-year mistake',
            'Photograph every room, meter reading and defect on move-in day, and send them to the landlord the same day',
        ],
    },
    {
        title: 'First month',
        when: 'Settling in',
        items: [
            'Register with a hospital or clinic near home and keep its number saved',
            'Set up power: prepaid meter token, generator fuel routine or an inverter quote',
            'Choose an internet provider for your building and a mobile data back-up',
            'Find your people: church or mosque, a gym, a parents\u2019 group, a professional association',
            'Review your first-month spend against the budget and adjust before month two',
        ],
    },
];

const STORAGE_KEY = 'sd_checklist_unlocked';

export default function Checklist() {
    const [unlocked, setUnlocked] = useState(false);
    const [checked, setChecked] = useState<Record<string, boolean>>({});

    useEffect(() => {
        try {
            if (localStorage.getItem(STORAGE_KEY) === '1') setUnlocked(true);
            const saved = localStorage.getItem('sd_checklist_state');
            if (saved) setChecked(JSON.parse(saved) as Record<string, boolean>);
        } catch {
            /* ignore storage errors */
        }
    }, []);

    const unlock = () => {
        setUnlocked(true);
        try {
            localStorage.setItem(STORAGE_KEY, '1');
        } catch {
            /* ignore */
        }
    };

    const toggle = (key: string) => {
        setChecked((prev) => {
            const next = { ...prev, [key]: !prev[key] };
            try {
                localStorage.setItem('sd_checklist_state', JSON.stringify(next));
            } catch {
                /* ignore */
            }
            return next;
        });
    };

    const total = groups.reduce((n, g) => n + g.items.length, 0);
    const done = Object.values(checked).filter(Boolean).length;

    return (
        <GuestLayout>
            <PageHero
                eyebrow="Free checklist"
                title="The Lagos Landing Checklist"
                lead="Thirty-four things to sort before and after you land in Lagos, in the order to do them. Written from real arrivals, not a template. Free, with your name and WhatsApp number so we can send you the link to keep."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'Lagos Landing Checklist', href: '/lagos-landing-checklist' },
                ]}
            />

            {!unlocked ? (
                <section className="bg-brand-cream">
                    <div className="wrap grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                        <div>
                            <h2 className="text-3xl font-semibold">What is inside</h2>
                            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                                {groups.map((g) => (
                                    <li key={g.title} className="card flex items-start gap-3 p-4">
                                        <CheckSquare className="text-brand-green mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                                        <div>
                                            <p className="font-semibold">{g.title}</p>
                                            <p className="text-brand-muted text-sm">
                                                {g.when} · {g.items.length} items
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-brand-muted mt-6 text-[15px] leading-relaxed">
                                The checklist is a web page you can tick off on your phone and print. After you submit, it opens immediately on this
                                page, and we send the same link to your WhatsApp during working hours so you can find it again. One message, no spam,
                                and you can say stop at any time.
                            </p>
                        </div>
                        <EnquiryForm
                            kind="checklist"
                            title="Get the checklist"
                            intro="Your first name and WhatsApp number. That is all."
                            submitLabel="Open the checklist"
                            onSuccess={unlock}
                        />
                    </div>
                </section>
            ) : (
                <section className="bg-brand-cream">
                    <div className="wrap max-w-3xl py-14">
                        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
                            <p className="text-brand-muted text-sm font-medium" aria-live="polite">
                                {done} of {total} done. Your ticks are saved on this device.
                            </p>
                            <button type="button" onClick={() => window.print()} className="btn-outline !min-h-[42px] !px-4 !py-2 text-sm">
                                <Printer className="h-4 w-4" aria-hidden="true" />
                                Print or save as PDF
                            </button>
                        </div>
                        <div className="space-y-8">
                            {groups.map((g) => (
                                <section key={g.title} className="card p-6 print:border print:shadow-none">
                                    <h2 className="text-2xl font-semibold">{g.title}</h2>
                                    <p className="text-brand-green-deep mt-1 text-sm font-medium tracking-wide uppercase">{g.when}</p>
                                    <ul className="mt-5 space-y-3">
                                        {g.items.map((item, i) => {
                                            const key = `${g.title}-${i}`;
                                            return (
                                                <li key={key}>
                                                    <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
                                                        <input
                                                            type="checkbox"
                                                            checked={!!checked[key]}
                                                            onChange={() => toggle(key)}
                                                            className="border-brand-line text-brand-green focus:ring-brand-gold mt-1 h-5 w-5 shrink-0 rounded"
                                                        />
                                                        <span className={checked[key] ? 'text-brand-muted line-through' : ''}>{item}</span>
                                                    </label>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </section>
                            ))}
                        </div>
                        <div className="card bg-brand-ink mt-10 p-7 text-white print:hidden">
                            <h2 className="text-2xl font-semibold !text-white">Would rather someone did this with you?</h2>
                            <p className="mt-3 text-white/80">
                                <Link href="/lagos-landing" className="text-brand-gold-bright font-semibold underline underline-offset-4">
                                    Lagos Landing
                                </Link>{' '}
                                covers the airport, the short stay, the SIM and the first week for a fixed ₦120,000.{' '}
                                <Link href="/home-search-lagos" className="text-brand-gold-bright font-semibold underline underline-offset-4">
                                    Home Finder
                                </Link>{' '}
                                handles the renting section for you, including the verification.
                            </p>
                            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                                <BookCallButton location="checklist" />
                                <WhatsAppButton variant="ghost-light" location="checklist" topic="the Lagos Landing Checklist" />
                            </div>
                        </div>
                        <p className="text-brand-muted mt-8 text-sm">
                            Reviewed December 2026. Requirements such as SIM registration and bank account opening change; check the current rules
                            with the provider before you rely on them.
                        </p>
                    </div>
                </section>
            )}
        </GuestLayout>
    );
}
