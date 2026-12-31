import ServicePage, { type ServicePageProps } from '@/components/site/ServicePage';

export default function MovingWithinNigeria(props: ServicePageProps) {
    return (
        <ServicePage
            data={props}
            eyebrow="Move Coordination"
            headline="Moving within Lagos or from another Nigerian city, without the mover roulette."
            lead="Three written quotes from vetted movers with goods-in-transit cover, a video inventory, move-day supervision in Lagos and a snag list agreed the same day. Setudown's fee is 12% of the mover's invoice, minimum ₦80,000, and you pay the mover directly."
            whatsappTopic="Move Coordination"
            whoFor={[
                {
                    title: 'Moving house across Lagos',
                    text: 'From the mainland to the island or the other way. You want the quotes compared properly, the estate gate rules sorted at both ends and someone present when the truck arrives.',
                },
                {
                    title: 'Relocating from Abuja, Port Harcourt or Ibadan',
                    text: 'A job or family move to Lagos with belongings to bring. You need movers that will turn up, insure the load and be held to a written quote.',
                },
                {
                    title: 'Home Finder clients moving in',
                    text: 'The lease is signed and the keys are in hand. Move Coordination gets your things in, and a snag list makes sure any damage is dealt with while the mover is still there.',
                },
            ]}
            steps={[
                {
                    title: 'Video inventory',
                    text: 'A walk-through on video of everything that is moving, with fragile and high-value items listed separately so quotes are comparable and claims are provable.',
                },
                {
                    title: 'Three written quotes',
                    text: 'Quotes from three vetted movers who carry goods-in-transit cover, side by side, with what each includes. Indicative Lagos charges range widely by size of home, so real quotes matter.',
                },
                {
                    title: 'Booking and confirmation',
                    text: "You choose and pay the mover's deposit directly. Setudown confirms the date, the crew size, lift access and estate gate rules at both ends, 24 hours and 2 hours before.",
                },
                {
                    title: 'Move day in Lagos',
                    text: 'Setudown is on site for loading or delivery in Lagos, with dated photos before loading and after delivery.',
                },
                {
                    title: 'Snag list, same day',
                    text: 'Any damage or missing item is listed and agreed with you and the mover before the crew leaves, and any dispute is handled by Setudown until it is resolved.',
                },
            ]}
        />
    );
}
