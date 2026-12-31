import ServicePage, { type ServicePageProps } from '@/components/site/ServicePage';

export default function SettleIn(props: ServicePageProps) {
    return (
        <ServicePage
            data={props}
            eyebrow="Settle-In Complete"
            headline="Your first 30 days in Lagos, handled."
            lead="Lagos Landing and Home Finder together, plus utilities and internet, NIN and bank appointments, school visits and a month of support. One fee of ₦550,000, with a day-30 review call."
            whatsappTopic="Settle-In Complete"
            whoFor={[
                {
                    title: 'Families moving back',
                    text: 'Parents with school-age children who need a home, schools, power and internet to line up in the same month, without one of them taking a month off work to do it.',
                },
                {
                    title: 'Returnees starting from scratch',
                    text: 'No NIN, no Nigerian bank account, no idea which internet provider works in which estate. You want the admin sequenced and someone to go with you.',
                },
                {
                    title: 'Professionals with a start date',
                    text: 'A new role begins in weeks. You want to arrive, move in and be working, with the domestic set-up quietly done around you.',
                },
            ]}
            steps={[
                {
                    title: 'One plan for the month',
                    text: 'A 30-day checklist built around your arrival date, with each task owned, dated and visible to you on WhatsApp.',
                },
                {
                    title: 'Arrival and short stay',
                    text: 'Everything in Lagos Landing: the planning call, airport meeting, a checked short-stay shortlist, SIM and data, and the first-week guide.',
                },
                {
                    title: 'The home',
                    text: 'Everything in Home Finder at the middle rent band: shortlist with video, viewings, verification, cost sheet, negotiation, lawyer-reviewed lease and move-in inspection.',
                },
                {
                    title: 'Utilities and internet',
                    text: 'Power, water and internet set-up coordinated for the new home, with the providers that actually serve your estate.',
                },
                {
                    title: 'NIN, bank and schools',
                    text: 'Guidance and appointment support for your NIN and a bank account. Where there are children, a school shortlist and three accompanied visits.',
                },
                {
                    title: 'Domestic set-up and day 30',
                    text: 'Introductions for domestic help, a cleaner, an electrician and a handyman, then a day-30 review call to close anything still open.',
                },
            ]}
        />
    );
}
