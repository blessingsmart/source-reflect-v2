import CookieConsent from '@/components/site/CookieConsent';
import FloatingWhatsApp from '@/components/site/FloatingWhatsApp';
import Footer from '@/components/site/Footer';
import Nav from '@/components/site/Nav';
import type { SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { MotionConfig } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';

interface GuestLayoutProps {
    children: ReactNode;
}

/**
 * Public site shell. The server renders every meta tag from the `seo` prop;
 * on client-side navigation this layout keeps title, description and
 * canonical in step so the document always describes the current page.
 */
export default function GuestLayout({ children }: GuestLayoutProps) {
    const { seo } = usePage<SharedData>().props;

    useEffect(() => {
        document.documentElement.classList.remove('dark');
        if (!seo) return;
        const set = (selector: string, attr: string, value: string) => {
            const el = document.head.querySelector<HTMLElement>(selector);
            if (el) el.setAttribute(attr, value);
        };
        set('meta[name="description"]', 'content', seo.description);
        set('meta[name="robots"]', 'content', seo.robots);
        set('link[rel="canonical"]', 'href', seo.canonical);
        set('meta[property="og:title"]', 'content', seo.title);
        set('meta[property="og:description"]', 'content', seo.description);
        set('meta[property="og:url"]', 'content', seo.canonical);
        set('meta[property="og:image"]', 'content', seo.image);
        set('meta[name="twitter:title"]', 'content', seo.title);
        set('meta[name="twitter:description"]', 'content', seo.description);
        set('meta[name="twitter:image"]', 'content', seo.image);
    }, [seo]);

    return (
        <MotionConfig reducedMotion="user">
            {seo && <Head title={seo.title} />}
            <a
                href="#main"
                className="focus:bg-brand-ink sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:px-4 focus:py-2 focus:text-white"
            >
                Skip to content
            </a>
            <div className="site bg-brand-cream text-brand-text flex min-h-screen flex-col">
                <Nav />
                <main id="main" className="flex-1">
                    {children}
                </main>
                <Footer />
                <FloatingWhatsApp />
                <CookieConsent />
            </div>
        </MotionConfig>
    );
}
