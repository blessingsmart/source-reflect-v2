/**
 * Thin wrapper around gtag. Events named here should be marked as key events
 * in Google Analytics 4: whatsapp_click, phone_click, calendly_click,
 * enquiry_submit, checklist_request.
 */
type GtagFn = (...args: unknown[]) => void;

declare global {
    interface Window {
        gtag?: GtagFn;
        dataLayer?: unknown[];
    }
}

export type TrackEvent = 'whatsapp_click' | 'phone_click' | 'calendly_click' | 'enquiry_submit' | 'checklist_request' | 'email_click';

export function track(event: TrackEvent, params: Record<string, string | number | boolean | undefined> = {}): void {
    if (typeof window === 'undefined') return;
    const payload = { ...params, page_path: window.location.pathname };
    if (typeof window.gtag === 'function') {
        window.gtag('event', event, payload);
    } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event, ...payload });
    }
}

export function grantAnalyticsConsent(): void {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem('sd_consent', 'granted');
    } catch {
        /* storage unavailable */
    }
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
}

export function denyAnalyticsConsent(): void {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem('sd_consent', 'denied');
    } catch {
        /* storage unavailable */
    }
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
}
