import ServicePage, { type ServicePageProps } from '@/components/site/ServicePage';
import { Link } from '@inertiajs/react';

export default function LagosLanding(props: ServicePageProps) {
    return (
        <ServicePage
            data={props}
            eyebrow="Lagos Landing"
            headline="Land in Lagos with someone expecting you."
            lead="Airport meeting, a checked short stay, SIM and data, and seven days of WhatsApp support, for a fixed fee of ₦120,000 paid before you fly."
            whatsappTopic="Lagos Landing"
            whoFor={[
                {
                    title: 'Returning after years away',
                    text: 'You know Lagos, but not the Lagos of today. The airport, the short-let market and transport have all changed, and the first week sets the tone for the move.',
                },
                {
                    title: 'Coming for a long stay',
                    text: 'Two weeks to three months for December, a wedding, a project or a trial run. You want the arrival and the first days handled so the visit is the visit.',
                },
                {
                    title: 'First time in Nigeria',
                    text: 'An expatriate or a professional posted to Lagos who has never arrived at Murtala Muhammed before and would rather not learn by trial and error.',
                },
            ]}
            steps={[
                {
                    title: 'Planning call, before you fly',
                    text: 'A 30-minute call to go through your flight, your luggage, where you want to stay first, your budget and anything you are worried about.',
                },
                {
                    title: 'Short-stay shortlist',
                    text: 'Three checked short-let or hotel options across Lekki, Ikoyi and Victoria Island or Ikeja, with photos, real prices and honest notes. You book and pay the host directly.',
                },
                {
                    title: 'Arrival day',
                    text: 'Your flight is tracked. A vetted driver and Setudown meet you at arrivals, and the transfer to your accommodation is coordinated end to end.',
                },
                {
                    title: 'Set-up on day one',
                    text: 'SIM card and data sorted, cash and card guidance, and a walk through the "First 7 days in Lagos" guide so you know what to do and in what order.',
                },
                {
                    title: 'Seven days of support',
                    text: 'WhatsApp support from 8am to 8pm for a week: directions, recommendations, a plumber, a pharmacy, a second opinion before you pay anyone.',
                },
            ]}
            extra={
                <section className="bg-brand-cream" aria-labelledby="checklist-cta">
                    <div className="wrap py-14">
                        <div className="card flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                            <div>
                                <span className="eyebrow">Free download</span>
                                <h2 id="checklist-cta" className="mt-2 text-2xl font-semibold">
                                    The Lagos Landing Checklist
                                </h2>
                                <p className="text-brand-muted mt-2 max-w-xl text-[15px] leading-relaxed">
                                    Everything to sort before you fly and in your first week, in order. Useful whether or not you book Lagos Landing.
                                </p>
                            </div>
                            <Link href="/lagos-landing-checklist" className="btn-outline shrink-0">
                                Get the checklist
                            </Link>
                        </div>
                    </div>
                </section>
            }
        />
    );
}
