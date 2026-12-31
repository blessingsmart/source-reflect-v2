import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import CtaBand from '@/components/site/CtaBand';
import { FounderAvatar } from '@/components/site/FounderNote';
import GuideCard from '@/components/site/GuideCard';
import { Breadcrumbs } from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import { formatDate, useSite } from '@/lib/site';
import type { PostSummary, SharedData } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { Clock, Pencil, Trash2 } from 'lucide-react';

interface PostData {
    id: number;
    title: string;
    slug: string;
    description: string;
    image: string | null;
    status: string;
    created_at: string | null;
    updated_at: string | null;
    tags: string[];
    user?: { id: number; name: string } | null;
}

interface Props {
    post: PostData;
    morearticles: PostSummary[];
    readingTime: number;
}

function cleanHtml(html?: string): string {
    if (!html) return '';
    return html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/\son[a-z]+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, '')
        .replace(/position\s*:\s*fixed/gi, 'position: absolute');
}

export default function Post({ post, morearticles, readingTime }: Props) {
    const site = useSite();
    const { auth } = usePage<SharedData>().props;
    const canEdit = Boolean(auth?.user && post.user && auth.user.id === post.user.id);

    const remove = () => {
        if (confirm('Delete this guide? This cannot be undone.')) {
            router.delete(`/post/${post.slug}`);
        }
    };

    const published = formatDate(post.created_at);
    const updated = post.updated_at && post.updated_at !== post.created_at ? formatDate(post.updated_at) : null;

    return (
        <GuestLayout>
            <article>
                <header className="bg-brand-ink relative overflow-hidden text-white">
                    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                        <div className="bg-brand-green/15 absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full blur-3xl" />
                    </div>
                    <div className="wrap relative py-12 md:py-16">
                        <Breadcrumbs
                            tone="dark"
                            items={[
                                { title: 'Home', href: '/' },
                                { title: 'Guides', href: '/guides' },
                                { title: post.title, href: `/post/${post.slug}` },
                            ]}
                        />
                        <div className="mt-6 max-w-3xl">
                            {post.tags.length > 0 && (
                                <ul className="flex flex-wrap gap-2" aria-label="Topics">
                                    {post.tags.map((t) => (
                                        <li key={t}>
                                            <Link
                                                href={`/hashtag/${t}`}
                                                className="hover:border-brand-gold-bright hover:text-brand-gold-bright rounded-full border border-white/20 px-3 py-1 text-xs font-semibold tracking-wide text-white/85 uppercase"
                                            >
                                                #{t}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <h1 className="mt-5 text-3xl leading-tight font-semibold !text-white md:text-5xl">{post.title}</h1>
                            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/80">
                                <div className="flex items-center gap-3">
                                    <FounderAvatar size="h-10 w-10" />
                                    <div>
                                        <p className="font-semibold text-white">{site.founder.name}</p>
                                        <p className="text-xs">
                                            {site.founder.role}, {site.name}
                                        </p>
                                    </div>
                                </div>
                                {published && <span>Published {published}</span>}
                                {updated && <span>Updated {updated}</span>}
                                <span className="inline-flex items-center gap-1.5">
                                    <Clock className="h-4 w-4" aria-hidden="true" />
                                    {readingTime} min read
                                </span>
                            </div>
                            {canEdit && (
                                <div className="mt-6 flex flex-wrap gap-2 text-sm">
                                    <Link href={`/post/edit/${post.slug}`} className="btn-ghost-light !min-h-[40px] !px-4 !py-2 text-sm">
                                        <Pencil className="h-4 w-4" aria-hidden="true" />
                                        Edit
                                    </Link>
                                    <button type="button" onClick={remove} className="btn-ghost-light !min-h-[40px] !px-4 !py-2 text-sm">
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                        Delete
                                    </button>
                                    {post.status !== 'published' && (
                                        <span className="bg-brand-gold text-brand-ink self-center rounded-full px-3 py-1 text-xs font-semibold">
                                            Draft: only you can see this
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <div className="bg-brand-cream">
                    <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_300px]">
                        <div>
                            {post.image && (
                                <figure className="border-brand-line mb-10 overflow-hidden rounded-2xl border bg-white">
                                    <img src={post.image} alt="" className="max-h-[480px] w-full object-cover" loading="eager" />
                                </figure>
                            )}
                            <div
                                className="prose-article border-brand-line rounded-2xl border bg-white p-6 md:p-10"
                                dangerouslySetInnerHTML={{ __html: cleanHtml(post.description) }}
                            />
                            <p className="text-brand-muted mt-6 text-sm">
                                Written by {site.founder.name}, {site.founder.role.toLowerCase()} of {site.legalName}. Prices, rules and providers in
                                Lagos change often; figures are correct at the date shown and should be checked before you rely on them. Nothing here
                                is legal, tax or immigration advice.
                            </p>
                        </div>

                        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                            <div className="card p-6">
                                <h2 className="text-lg font-semibold">Moving to Lagos?</h2>
                                <p className="text-brand-muted mt-2 text-sm leading-relaxed">
                                    Setudown meets you at the airport, finds and checks your home, and gets you set up, for a fixed fee agreed before
                                    you pay for anything else.
                                </p>
                                <div className="mt-4 flex flex-col gap-2">
                                    <WhatsAppButton className="w-full" location="guide-sidebar" topic={`your guide “${post.title}”`}>
                                        Ask a question
                                    </WhatsAppButton>
                                    <BookCallButton variant="outline" className="w-full" location="guide-sidebar">
                                        Book a free call
                                    </BookCallButton>
                                </div>
                                <Link
                                    href="/packages"
                                    className="text-brand-green-deep mt-4 block text-center text-sm font-semibold underline underline-offset-4"
                                >
                                    See all packages and prices
                                </Link>
                            </div>
                            <div className="card p-6">
                                <h2 className="text-lg font-semibold">Free: the Lagos Landing Checklist</h2>
                                <p className="text-brand-muted mt-2 text-sm leading-relaxed">
                                    34 things to sort before and after you land, in order.
                                </p>
                                <Link href="/lagos-landing-checklist" className="btn-gold mt-4 w-full">
                                    Get the checklist
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>

                {morearticles.length > 0 && (
                    <section className="bg-white" aria-labelledby="more-guides">
                        <div className="wrap py-16">
                            <div className="mb-8 flex items-end justify-between gap-4">
                                <h2 id="more-guides" className="text-2xl font-semibold md:text-3xl">
                                    More guides
                                </h2>
                                <Link href="/guides" className="text-brand-green-deep text-sm font-semibold underline underline-offset-4">
                                    All guides
                                </Link>
                            </div>
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {morearticles.slice(0, 3).map((p) => (
                                    <GuideCard key={p.id} post={p} />
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </article>
            <CtaBand />
        </GuestLayout>
    );
}
