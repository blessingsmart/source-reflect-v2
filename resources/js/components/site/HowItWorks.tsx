import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';

const steps = [
    {
        n: '1',
        title: 'Tell us about the move',
        text: 'Message on WhatsApp or send the enquiry form. You get a personal reply within 2 working hours with five short questions: where you are, when, who is coming, what you need and, if housing is involved, your rent budget.',
    },
    {
        n: '2',
        title: 'A free 20-minute call',
        text: 'We listen first, then recommend one package, say plainly what it includes and excludes, and give you the fee. If Setudown is not the right fit, you are told so and pointed to someone who is.',
    },
    {
        n: '3',
        title: 'A written quote the same day',
        text: 'Three lines: the Setudown fee, vendor costs at cost, and any coordination charge. Valid for 14 days. Work starts when the first payment stage is received and the one-page agreement is signed.',
    },
    {
        n: '4',
        title: 'Delivered to a checklist, with updates',
        text: 'Every package follows a written checklist. You get an update the same day as every viewing, arrival or move, and a short feedback form at the end.',
    },
];

export default function HowItWorks({ heading = 'How it works', showCta = true }: { heading?: string; showCta?: boolean }) {
    return (
        <section id="how-it-works" className="bg-white" aria-labelledby="how-it-works-title">
            <div className="wrap py-20">
                <SectionHeading
                    eyebrow="The process"
                    title={<span id="how-it-works-title">{heading}</span>}
                    lead="No work before a price is agreed, and no surprises after."
                />
                <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, i) => (
                        <Reveal key={step.n} as="li" delay={i * 0.06} className="card relative p-6">
                            <span className="bg-brand-green flex h-11 w-11 items-center justify-center rounded-xl font-serif text-xl font-semibold text-white">
                                {step.n}
                            </span>
                            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                            <p className="text-brand-muted mt-2 text-[15px] leading-relaxed">{step.text}</p>
                        </Reveal>
                    ))}
                </ol>
                {showCta && (
                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <BookCallButton location="how-it-works" />
                        <WhatsAppButton variant="outline" location="how-it-works" topic="my move to Lagos" />
                    </div>
                )}
            </div>
        </section>
    );
}
