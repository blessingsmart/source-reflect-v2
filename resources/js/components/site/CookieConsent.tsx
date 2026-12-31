import { denyAnalyticsConsent, grantAnalyticsConsent } from '@/lib/analytics';
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        try {
            if (!localStorage.getItem('sd_consent')) setVisible(true);
        } catch {
            /* storage blocked: keep the banner hidden, analytics stays denied */
        }
        const reopen = () => setVisible(true);
        window.addEventListener('sd:cookie-settings', reopen);
        return () => window.removeEventListener('sd:cookie-settings', reopen);
    }, []);

    if (!visible) return null;

    return (
        <div
            role="region"
            aria-label="Cookie notice"
            className="border-brand-line shadow-lift fixed inset-x-3 bottom-20 z-[95] mx-auto max-w-xl rounded-2xl border bg-white p-4 sm:inset-x-6 sm:bottom-24 sm:p-5"
        >
            <p className="text-brand-text text-sm leading-relaxed">
                This site uses essential cookies to work and, with your permission, Google Analytics to understand which pages help people. No
                advertising cookies. See the{' '}
                <Link href="/privacy#cookies" className="text-brand-green-deep font-medium underline underline-offset-2">
                    privacy notice
                </Link>
                .
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => {
                        grantAnalyticsConsent();
                        setVisible(false);
                    }}
                    className="btn-primary !min-h-[42px] !px-4 !py-2 text-sm"
                >
                    Allow analytics
                </button>
                <button
                    type="button"
                    onClick={() => {
                        denyAnalyticsConsent();
                        setVisible(false);
                    }}
                    className="btn-outline !min-h-[42px] !px-4 !py-2 text-sm"
                >
                    Essential only
                </button>
            </div>
        </div>
    );
}
