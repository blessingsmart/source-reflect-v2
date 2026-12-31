import PageHero, { type Crumb } from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import type { ReactNode } from 'react';

export interface LegalSection {
    id: string;
    title: string;
    body: ReactNode;
}

export default function LegalPage({
    eyebrow,
    title,
    lead,
    crumbs,
    updated,
    sections,
    notice,
}: {
    eyebrow: string;
    title: string;
    lead: string;
    crumbs: Crumb[];
    updated: string;
    sections: LegalSection[];
    notice?: ReactNode;
}) {
    return (
        <GuestLayout>
            <PageHero eyebrow={eyebrow} title={title} lead={lead} crumbs={crumbs} />
            <section className="bg-brand-cream">
                <div className="wrap grid gap-10 py-14 lg:grid-cols-[260px_1fr]">
                    <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
                        <p className="text-brand-muted text-xs font-semibold tracking-wider uppercase">On this page</p>
                        <ol className="mt-3 space-y-1.5 text-sm">
                            {sections.map((s, i) => (
                                <li key={s.id}>
                                    <a
                                        href={`#${s.id}`}
                                        className="text-brand-text/85 hover:text-brand-green-deep block rounded-lg px-2 py-1 hover:bg-white"
                                    >
                                        {i + 1}. {s.title}
                                    </a>
                                </li>
                            ))}
                        </ol>
                        <p className="text-brand-muted mt-6 text-xs">Last updated: {updated}</p>
                    </nav>
                    <div className="prose-article max-w-3xl">
                        {notice}
                        {sections.map((s, i) => (
                            <section key={s.id} id={s.id} className="scroll-mt-28">
                                <h2>
                                    {i + 1}. {s.title}
                                </h2>
                                {s.body}
                            </section>
                        ))}
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
}
