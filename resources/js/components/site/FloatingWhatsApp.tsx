import { WhatsAppIcon } from '@/components/site/Buttons';
import { track } from '@/lib/analytics';
import { useSite, whatsappUrl } from '@/lib/site';

/** Fixed WhatsApp button with a pre-filled first message. Two taps from any page to a chat. */
export default function FloatingWhatsApp() {
    const site = useSite();
    return (
        <a
            href={whatsappUrl(site, 'my move to Lagos')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { location: 'floating' })}
            aria-label="Chat with Setudown on WhatsApp"
            className="text-brand-ink fixed right-4 bottom-4 z-[90] flex h-14 items-center gap-2 rounded-full bg-[#25D366] pr-5 pl-4 text-[15px] font-semibold shadow-[0_16px_30px_-12px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] sm:right-6 sm:bottom-6"
        >
            <WhatsAppIcon className="h-7 w-7" />
            <span className="hidden sm:inline">WhatsApp</span>
        </a>
    );
}
