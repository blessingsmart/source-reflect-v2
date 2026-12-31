import SectionHeading from '@/components/site/SectionHeading';
import ServicePage, { type ServicePageProps } from '@/components/site/ServicePage';
import { FileCheck2, Landmark, Scale, ScanSearch } from 'lucide-react';

const checks = [
    {
        icon: <ScanSearch className="h-6 w-6" aria-hidden="true" />,
        title: 'The property, in daylight',
        text: 'Every shortlisted property is visited and recorded on video: water pressure, power supply arrangements, the generator, the road in the rain, the neighbours, the gate rules.',
    },
    {
        icon: <Landmark className="h-6 w-6" aria-hidden="true" />,
        title: 'The agent',
        text: 'Only agents registered with the Lagos State Real Estate Regulatory Authority (LASRERA), with identity confirmed. Any commission shared with Setudown is disclosed to you in writing.',
    },
    {
        icon: <FileCheck2 className="h-6 w-6" aria-hidden="true" />,
        title: 'The landlord and the title',
        text: 'Identity and ownership checks as far as the documents allow, with a clear note of what could and could not be verified before you commit.',
    },
    {
        icon: <Scale className="h-6 w-6" aria-hidden="true" />,
        title: 'The lease and the fees',
        text: 'A first-year cost sheet covering rent, service charge, caution deposit, agency and legal fees, then a lease reviewed with a partner property lawyer before any money moves.',
    },
];

export default function HomeFinder(props: ServicePageProps) {
    return (
        <ServicePage
            data={props}
            eyebrow="Home Finder"
            headline="Rent a home in Lagos from abroad without being cheated."
            lead="A shortlist with video, accompanied or live viewings, landlord and agent checks, a first-year cost sheet and a lawyer-reviewed lease. One fixed fee by rent band, half to start and half when the lease is signed."
            whatsappTopic="Home Finder"
            whoFor={[
                {
                    title: 'The planned returnee',
                    text: 'You are moving back within the year, perhaps with children, and cannot fly in for weeks of viewings. You want the home found, checked and negotiated before you arrive.',
                },
                {
                    title: 'The relocating professional',
                    text: 'A job in Lagos starts in a few weeks. You need a decent flat near work, a clear picture of the real first-year cost, and no agent games.',
                },
                {
                    title: 'The family upgrading',
                    text: 'Already in Lagos but short of time and tired of viewings that do not match the photos. You want someone to do the legwork and the checks.',
                },
            ]}
            steps={[
                {
                    title: 'Brief and area recommendation',
                    text: 'A call to understand budget, commute, schools, lifestyle and must-haves, then a frank recommendation of two or three areas that fit, with realistic rent ranges.',
                },
                {
                    title: 'Shortlist with photos and video',
                    text: 'Five to eight properties from registered agents, each visited by Setudown in daylight and sent to you with video, notes and the full cost of each.',
                },
                {
                    title: 'Viewings, in person or live',
                    text: 'Up to two days of accompanied viewings if you are in Lagos, or live video viewings on WhatsApp if you are abroad, planned by area so time is not lost in traffic.',
                },
                {
                    title: 'Verification before any payment',
                    text: 'Agent registration, landlord identity and ownership documents checked as far as they allow, and a first-year cost sheet so there are no surprise fees.',
                },
                {
                    title: 'Negotiation and lease review',
                    text: "Rent and terms negotiated on your behalf. The lease is reviewed with a partner lawyer, whose fee is quoted separately. You pay the landlord or the landlord's lawyer directly.",
                },
                {
                    title: 'Move-in inspection',
                    text: 'A dated photo inventory at handover, meter readings recorded, and keys handed to you. Move Coordination can take it from here if you have belongings to bring.',
                },
            ]}
            extra={
                <section className="bg-brand-cream-light" aria-labelledby="checks-title">
                    <div className="wrap py-20">
                        <SectionHeading
                            eyebrow="Verification is the service"
                            title={<span id="checks-title">What is checked before you pay a kobo</span>}
                            lead="Housing is the biggest and riskiest purchase a newcomer makes. A search fee of ₦150,000 to ₦450,000 is a small fraction of a year's rent paid in advance."
                        />
                        <div className="mt-12 grid gap-6 sm:grid-cols-2">
                            {checks.map((c) => (
                                <div key={c.title} className="card flex gap-4 p-6">
                                    <span className="bg-brand-green/10 text-brand-green-deep flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                                        {c.icon}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold">{c.title}</h3>
                                        <p className="text-brand-muted mt-1.5 text-[15px] leading-relaxed">{c.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            }
        />
    );
}
