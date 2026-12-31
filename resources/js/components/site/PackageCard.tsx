import type { Package } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';

export default function PackageCard({ pkg, compact = false }: { pkg: Package; compact?: boolean }) {
    const href = pkg.path;
    return (
        <article
            className={`card hover:shadow-lift relative flex h-full flex-col p-6 transition hover:-translate-y-1 md:p-7 ${pkg.popular ? 'ring-brand-green ring-2' : ''}`}
        >
            {pkg.popular && (
                <span className="bg-brand-green absolute -top-3 left-6 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
                    Most requested
                </span>
            )}
            <div className="flex items-start justify-between gap-3">
                <div>
                    <span className="text-brand-green-deep text-xs font-semibold tracking-wider uppercase">
                        {pkg.tier === 'Core' ? 'Fixed fee' : pkg.tier}
                    </span>
                    <h3 className="mt-1 text-2xl font-semibold">{pkg.name}</h3>
                </div>
            </div>
            <p className="text-brand-muted mt-3 text-[15px] leading-relaxed">{pkg.short}</p>

            <div className="border-brand-line mt-5 border-t pt-5">
                <div className="text-brand-ink font-serif text-[1.75rem] leading-none font-semibold">{pkg.fee_label}</div>
                <div className="text-brand-muted mt-1.5 text-sm">
                    {pkg.fee_usd !== 'Naira only' ? `About ${pkg.fee_usd}. ` : ''}
                    {pkg.fee_note}
                </div>
            </div>

            {!compact && (
                <ul className="mt-5 flex-1 space-y-2.5">
                    {pkg.included.slice(0, 4).map((item) => (
                        <li key={item} className="text-brand-text/90 flex items-start gap-2.5 text-[15px]">
                            <Check className="text-brand-green mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                            <span>{item}</span>
                        </li>
                    ))}
                    {pkg.included.length > 4 && (
                        <li className="text-brand-muted text-sm">+ {pkg.included.length - 4} more, listed on the service page</li>
                    )}
                </ul>
            )}

            <Link
                href={href}
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3 text-[15px] font-semibold transition ${pkg.popular ? 'btn-primary' : 'btn-outline'}`}
            >
                {pkg.tier === 'Core' ? 'See what is included' : 'Details'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
        </article>
    );
}
