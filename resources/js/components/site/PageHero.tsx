import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export interface Crumb {
    title: string;
    href: string;
}

export function Breadcrumbs({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
    const base = tone === 'light' ? 'text-white/60' : 'text-brand-muted';
    const current = tone === 'light' ? 'text-white/90' : 'text-brand-ink';
    return (
        <nav aria-label="Breadcrumb" className={`text-sm ${base}`}>
            <ol className="flex flex-wrap items-center gap-1.5">
                {items.map((item, i) => {
                    const last = i === items.length - 1;
                    return (
                        <li key={item.href} className="flex items-center gap-1.5">
                            {last ? (
                                <span aria-current="page" className={current}>
                                    {item.title}
                                </span>
                            ) : (
                                <Link href={item.href} className="hover:text-brand-gold-bright transition">
                                    {item.title}
                                </Link>
                            )}
                            {!last && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

export default function PageHero({
    eyebrow,
    title,
    lead,
    crumbs,
    children,
    aside,
}: {
    eyebrow?: string;
    title: ReactNode;
    lead?: ReactNode;
    crumbs?: Crumb[];
    children?: ReactNode;
    aside?: ReactNode;
}) {
    return (
        <section className="bg-brand-ink relative overflow-hidden text-white">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="bg-brand-green/15 absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full blur-3xl" />
                <div className="bg-brand-gold/10 absolute -bottom-48 -left-32 h-[480px] w-[480px] rounded-full blur-3xl" />
            </div>
            <div className="wrap relative py-14 md:py-20">
                {crumbs && (
                    <div className="mb-6">
                        <Breadcrumbs items={crumbs} />
                    </div>
                )}
                <div className={`grid gap-10 ${aside ? 'lg:grid-cols-[1.3fr_1fr] lg:items-center' : ''}`}>
                    <div className="max-w-3xl">
                        {eyebrow && <span className="eyebrow !text-brand-gold-bright">{eyebrow}</span>}
                        <h1 className="mt-3 text-4xl font-semibold !text-white md:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">{title}</h1>
                        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{lead}</p>}
                        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
                    </div>
                    {aside}
                </div>
            </div>
        </section>
    );
}
