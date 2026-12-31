import { useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

export function FounderAvatar({ size = 'h-16 w-16', className = '' }: { size?: string; className?: string }) {
    const site = useSite();
    const [failed, setFailed] = useState(false);
    const initials = site.founder.name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2);
    if (failed || !site.founder.photo) {
        return (
            <span
                className={`${size} ${className} bg-brand-green flex items-center justify-center rounded-full font-serif text-xl font-semibold text-white`}
                aria-hidden="true"
            >
                {initials}
            </span>
        );
    }
    return (
        <img
            src={site.founder.photo}
            alt={`${site.founder.name}, founder of Setudown`}
            className={`${size} ${className} rounded-full object-cover`}
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}

export default function FounderNote({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
    const site = useSite();
    const dark = tone === 'dark';
    return (
        <div
            className={`flex items-center gap-4 rounded-2xl border p-4 ${dark ? 'border-white/15 bg-white/5 text-white' : 'border-brand-line text-brand-text shadow-card bg-white'}`}
        >
            <FounderAvatar size="h-14 w-14" className="ring-brand-gold/60 shrink-0 ring-2" />
            <div className="text-sm leading-snug">
                <p className="font-semibold">
                    {site.founder.name}, {site.founder.role.toLowerCase()}
                </p>
                <p className={dark ? 'text-white/75' : 'text-brand-muted'}>
                    I look after every enquiry personally and reply within 2 working hours.{' '}
                    <Link href="/about" className={`underline underline-offset-4 ${dark ? 'text-brand-gold-bright' : 'text-brand-green-deep'}`}>
                        About me
                    </Link>
                </p>
            </div>
        </div>
    );
}
