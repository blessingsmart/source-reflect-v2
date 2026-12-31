import CtaBand from '@/components/site/CtaBand';
import GuideCard from '@/components/site/GuideCard';
import PageHero from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import type { PostSummary } from '@/types';
import { Link, router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface Group {
    key: string;
    label: string;
    posts: PostSummary[];
}

interface Props {
    groups: Group[];
    posts: PostSummary[];
    tags: { id: number; name: string; posts_count: number }[];
    search: string;
    activeTag: string | null;
}

export default function Guides({ groups, posts, tags, search, activeTag }: Props) {
    const [query, setQuery] = useState(search ?? '');
    const filtering = Boolean(search) || Boolean(activeTag);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const q = query.trim();
        router.get('/guides', q ? { search: q } : {}, { preserveState: true, preserveScroll: true });
    };

    return (
        <GuestLayout>
            <PageHero
                eyebrow="Guides"
                title={activeTag ? `Guides tagged #${activeTag}` : 'Practical guides to moving to and living in Lagos.'}
                lead="Written by the founder from real moves, dated, and updated when the facts change. No sponsored listings, no immigration advice, no fluff."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'Guides', href: '/guides' },
                    ...(activeTag ? [{ title: `#${activeTag}`, href: `/hashtag/${activeTag}` }] : []),
                ]}
            >
                <form onSubmit={submit} role="search" className="flex w-full max-w-xl gap-2">
                    <label htmlFor="guides-search" className="sr-only">
                        Search guides
                    </label>
                    <div className="relative flex-1">
                        <Search
                            className="text-brand-ink/50 pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2"
                            aria-hidden="true"
                        />
                        <input
                            id="guides-search"
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search, for example “Lekki rent” or “airport”"
                            className="field-input !text-brand-ink !bg-white !pl-12"
                        />
                    </div>
                    <button type="submit" className="btn-gold">
                        Search
                    </button>
                </form>
            </PageHero>

            <section className="bg-brand-cream">
                <div className="wrap py-14">
                    {tags.length > 0 && (
                        <nav aria-label="Topics" className="mb-10 flex flex-wrap items-center gap-2">
                            <Link
                                href="/guides"
                                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${!filtering ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-line text-brand-text hover:border-brand-green bg-white'}`}
                            >
                                All guides
                            </Link>
                            {tags.map((t) => (
                                <Link
                                    key={t.id}
                                    href={`/hashtag/${t.name}`}
                                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${activeTag === t.name ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-line text-brand-text hover:border-brand-green bg-white'}`}
                                >
                                    #{t.name}
                                </Link>
                            ))}
                        </nav>
                    )}

                    {filtering ? (
                        <>
                            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                                <h2 className="text-2xl font-semibold">
                                    {posts.length} {posts.length === 1 ? 'guide' : 'guides'}
                                    {search ? ` matching “${search}”` : ''}
                                </h2>
                                <Link
                                    href="/guides"
                                    className="text-brand-green-deep inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4"
                                >
                                    <X className="h-4 w-4" aria-hidden="true" />
                                    Clear
                                </Link>
                            </div>
                            {posts.length ? (
                                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {posts.map((p) => (
                                        <GuideCard key={p.id} post={p} />
                                    ))}
                                </div>
                            ) : (
                                <p className="card text-brand-muted p-8 text-center">
                                    Nothing matched. Try a shorter word, or ask the question on WhatsApp and it may become the next guide.
                                </p>
                            )}
                        </>
                    ) : groups.length ? (
                        <div className="space-y-16">
                            {groups.map((g) => (
                                <section key={g.key} aria-labelledby={`group-${g.key}`}>
                                    <div className="mb-6 flex items-end justify-between gap-4">
                                        <h2 id={`group-${g.key}`} className="text-2xl font-semibold md:text-3xl">
                                            {g.label}
                                        </h2>
                                        <span className="text-brand-muted text-sm">
                                            {g.posts.length} {g.posts.length === 1 ? 'guide' : 'guides'}
                                        </span>
                                    </div>
                                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                        {g.posts.map((p) => (
                                            <GuideCard key={p.id} post={p} />
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                    ) : (
                        <p className="card text-brand-muted p-8 text-center">Guides are being published. Check back shortly.</p>
                    )}
                </div>
            </section>

            <CtaBand
                title="Have a question a guide has not answered?"
                text="Ask it on WhatsApp. Real questions from real moves are where every guide here started."
            />
        </GuestLayout>
    );
}
