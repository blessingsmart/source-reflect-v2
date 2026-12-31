import type { ReactNode } from 'react';

export default function SectionHeading({
    eyebrow,
    title,
    lead,
    align = 'center',
    tone = 'dark',
    className = '',
}: {
    eyebrow?: string;
    title: ReactNode;
    lead?: ReactNode;
    align?: 'center' | 'left';
    tone?: 'dark' | 'light';
    className?: string;
}) {
    const alignClass = align === 'center' ? 'mx-auto text-center' : 'text-left';
    return (
        <div className={`max-w-3xl ${alignClass} ${className}`}>
            {eyebrow && <span className={`eyebrow ${tone === 'light' ? '!text-brand-gold-bright' : ''}`}>{eyebrow}</span>}
            <h2 className={`mt-3 text-3xl font-semibold md:text-4xl lg:text-[2.6rem] lg:leading-[1.12] ${tone === 'light' ? '!text-white' : ''}`}>
                {title}
            </h2>
            {lead && <p className={`mt-4 text-lg leading-relaxed ${tone === 'light' ? 'text-white/80' : 'text-brand-muted'}`}>{lead}</p>}
        </div>
    );
}
