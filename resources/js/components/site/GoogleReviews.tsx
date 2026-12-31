import SectionHeading from '@/components/site/SectionHeading';
import { useSite } from '@/lib/site';
import { ExternalLink, Star } from 'lucide-react';

function Stars() {
    return (
        <span className="text-brand-gold flex gap-0.5" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
            ))}
        </span>
    );
}

/**
 * Shows only what can be proved: the Google rating and count as last checked,
 * and quotes only where the real review text has been entered in config.
 */
export default function GoogleReviews({ compact = false }: { compact?: boolean }) {
    const site = useSite();
    const { rating, count, checked_on, items } = site.reviews;
    const quotes = items.filter((r) => r.quote && r.name);

    return (
        <section className="bg-brand-cream-light" aria-labelledby="reviews-title">
            <div className={`wrap ${compact ? 'py-14' : 'py-20'}`}>
                <SectionHeading
                    eyebrow="Real reviews only"
                    title={<span id="reviews-title">What clients say on Google</span>}
                    lead="Every review shown here is public on Google Maps, with the reviewer's name as Google shows it. Nothing is quoted that cannot be checked."
                />

                <div className="border-brand-line shadow-card mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 rounded-2xl border bg-white p-6 text-center sm:flex-row sm:justify-between sm:text-left">
                    <div className="flex items-center gap-4">
                        <div className="text-brand-ink font-serif text-5xl font-semibold">{rating}</div>
                        <div>
                            <Stars />
                            <p className="text-brand-muted mt-1 text-sm">
                                Google rating from {count} {count === 1 ? 'review' : 'reviews'}, checked {checked_on}
                            </p>
                        </div>
                    </div>
                    <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-[44px] !px-5 !py-2 text-sm">
                        Read our Google reviews
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                </div>

                {quotes.length > 0 && (
                    <ul className="mt-10 grid gap-6 md:grid-cols-3">
                        {quotes.map((r) => (
                            <li key={r.name + r.quote.slice(0, 12)} className="card flex flex-col p-6">
                                <Stars />
                                <blockquote className="text-brand-text mt-4 flex-1 text-[15px] leading-relaxed">“{r.quote}”</blockquote>
                                <footer className="border-brand-line mt-5 border-t pt-4">
                                    <p className="text-brand-ink font-semibold">{r.name}</p>
                                    {r.service && <p className="text-brand-muted text-xs">{r.service} · Google review, excerpt</p>}
                                </footer>
                            </li>
                        ))}
                    </ul>
                )}

                <p className="text-brand-muted mt-8 text-center text-sm">
                    Worked with Setudown?{' '}
                    <a
                        href={site.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-green-deep font-medium underline underline-offset-4"
                    >
                        Leave a review on Google
                    </a>
                    . It is how other people moving to Lagos decide whether to trust us.
                </p>
            </div>
        </section>
    );
}
