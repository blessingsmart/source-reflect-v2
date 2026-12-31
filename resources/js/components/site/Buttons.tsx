import { track } from '@/lib/analytics';
import { useSite, whatsappUrl } from '@/lib/site';
import { Link } from '@inertiajs/react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost-light' | 'whatsapp';

const variantClass: Record<Variant, string> = {
    primary: 'btn-primary',
    gold: 'btn-gold',
    outline: 'btn-outline',
    'ghost-light': 'btn-ghost-light',
    whatsapp: 'btn-whatsapp',
};

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
            <path d="M16.004 3C8.83 3 3 8.74 3 15.82c0 2.6.78 5.03 2.13 7.06L3.1 29l6.34-2.04A13.1 13.1 0 0 0 16.004 28.6C23.18 28.6 29 22.86 29 15.8 29 8.74 23.18 3 16.004 3Zm0 23.4c-2.02 0-3.98-.56-5.68-1.6l-.4-.24-3.76 1.2 1.22-3.6-.26-.38a10.44 10.44 0 0 1-1.66-5.96c0-5.82 4.82-10.56 10.54-10.56 5.8 0 10.52 4.74 10.52 10.56 0 5.84-4.72 10.58-10.52 10.58Zm5.78-7.9c-.32-.16-1.88-.92-2.16-1.02-.3-.1-.5-.16-.72.16-.2.32-.82 1.02-1 1.24-.18.2-.38.24-.7.08-.32-.16-1.34-.5-2.56-1.58-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.48.14-.64.14-.14.32-.38.48-.56.16-.2.2-.32.32-.54.1-.2.04-.4-.02-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.54-.72-.54h-.6c-.2 0-.54.08-.82.4-.28.32-1.08 1.06-1.08 2.58s1.1 3 1.26 3.2c.16.2 2.18 3.32 5.28 4.66.74.32 1.32.5 1.76.64.74.24 1.42.2 1.96.12.6-.08 1.88-.76 2.14-1.5.26-.74.26-1.36.18-1.5-.08-.12-.28-.2-.6-.36Z" />
        </svg>
    );
}

export function WhatsAppButton({
    topic,
    children = 'Chat on WhatsApp',
    variant = 'whatsapp',
    className = '',
    location = 'body',
}: {
    topic?: string;
    children?: ReactNode;
    variant?: Variant;
    className?: string;
    location?: string;
}) {
    const site = useSite();
    return (
        <a
            href={whatsappUrl(site, topic)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { location, topic: topic ?? 'general' })}
            className={`${variantClass[variant]} ${className}`}
        >
            <WhatsAppIcon />
            {children}
        </a>
    );
}

export function BookCallButton({
    children = 'Book a free 20-minute call',
    variant = 'gold',
    className = '',
    location = 'body',
}: {
    children?: ReactNode;
    variant?: Variant;
    className?: string;
    location?: string;
}) {
    const site = useSite();
    return (
        <a
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('calendly_click', { location })}
            className={`${variantClass[variant]} ${className}`}
        >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            {children}
        </a>
    );
}

export function PhoneLink({ className = '', location = 'body', children }: { className?: string; location?: string; children?: ReactNode }) {
    const site = useSite();
    return (
        <a href={`tel:${site.phoneE164}`} onClick={() => track('phone_click', { location })} className={className}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            {children ?? site.phoneDisplay}
        </a>
    );
}

export function EmailLink({ className = '', location = 'body' }: { className?: string; location?: string }) {
    const site = useSite();
    return (
        <a href={`mailto:${site.email}`} onClick={() => track('email_click', { location })} className={className}>
            {site.email}
        </a>
    );
}

export function ActionLink({
    href,
    children,
    variant = 'primary',
    className = '',
}: {
    href: string;
    children: ReactNode;
    variant?: Variant;
    className?: string;
}) {
    return (
        <Link href={href} className={`${variantClass[variant]} ${className}`}>
            {children}
        </Link>
    );
}

export { MessageCircle };
