import type { SharedData, Site } from '@/types';
import { usePage } from '@inertiajs/react';

/** Typed access to the business facts shared from config/setudown.php. */
export function useSite(): Site {
    return usePage<SharedData>().props.site;
}

export function whatsappUrl(site: Site, topic?: string): string {
    const text = `${site.whatsappMessage}${topic ?? 'my move'}.`;
    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const SERVICE_OPTIONS: { value: string; label: string }[] = [
    { value: 'lagos-landing', label: 'Lagos Landing: airport and first week' },
    { value: 'home-finder', label: 'Home Finder: a verified rental' },
    { value: 'settle-in-complete', label: 'Settle-In Complete: everything, 30 days' },
    { value: 'move-coordination', label: 'Move Coordination: movers and move day' },
    { value: 'visit-and-event-concierge', label: 'Visit and Event Concierge' },
    { value: 'corporate-settling-in', label: 'Corporate Settling-In (employer)' },
    { value: 'not-sure', label: 'Not sure yet' },
];

export const HOUSEHOLD_OPTIONS = ['Just me', '2 adults', 'Family with children', 'Other'];

export const RENT_BAND_OPTIONS = ['Not looking for a home', 'Up to ₦4m a year', '₦4m to ₦10m a year', 'Above ₦10m a year', 'Not sure yet'];

export const HEARD_OPTIONS = [
    'Google search',
    'Instagram or TikTok',
    'LinkedIn',
    'A friend or family member',
    'A partner (agent, host, mover)',
    'Google Maps',
    'Other',
];

export const AREA_OPTIONS = [
    'Lekki / Ajah',
    'Ikoyi / Victoria Island',
    'Ikeja',
    'Yaba / Gbagada',
    'Elsewhere in Lagos',
    'Not sure yet',
    'Another Nigerian city',
];

export const TIMEFRAME_OPTIONS = ['Within 1 month', '1 to 3 months', '3 to 6 months', '6 to 12 months', 'More than a year', 'Not fixed yet'];

export function formatDate(value: string | null | undefined): string {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
