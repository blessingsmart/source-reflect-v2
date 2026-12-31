import type { Faq } from '@/types';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FaqList({ faqs, defaultOpen = 0 }: { faqs: Faq[]; defaultOpen?: number | null }) {
    const [open, setOpen] = useState<number | null>(defaultOpen);
    return (
        <div className="divide-brand-line border-brand-line divide-y rounded-2xl border bg-white">
            {faqs.map((faq, i) => {
                const isOpen = open === i;
                const id = `faq-${i}`;
                return (
                    <div key={faq.q}>
                        <h3>
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`${id}-panel`}
                                id={`${id}-button`}
                                onClick={() => setOpen(isOpen ? null : i)}
                                className="text-brand-ink hover:bg-brand-cream/60 flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-semibold transition md:px-6 md:text-[17px]"
                            >
                                {faq.q}
                                <ChevronDown
                                    className={`text-brand-green-deep h-5 w-5 shrink-0 transition ${isOpen ? 'rotate-180' : ''}`}
                                    aria-hidden="true"
                                />
                            </button>
                        </h3>
                        <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} hidden={!isOpen} className="px-5 pb-5 md:px-6">
                            <p className="text-brand-muted text-[15px] leading-relaxed md:text-[16px]">{faq.a}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
