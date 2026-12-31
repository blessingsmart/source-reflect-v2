import { formatDate } from '@/lib/site';
import type { PostSummary } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowRight, Clock } from 'lucide-react';

const groupLabels: Record<string, string> = {
    returning: 'Returning from abroad',
    renting: 'Renting and areas',
    'first-weeks': 'First weeks in Lagos',
    'within-nigeria': 'Moving within Nigeria',
    employers: 'For employers',
    more: 'Guide',
};

export default function GuideCard({ post }: { post: PostSummary }) {
    return (
        <article className="card group hover:shadow-lift flex h-full flex-col overflow-hidden transition hover:-translate-y-1">
            <Link href={`/post/${post.slug}`} className="block" tabIndex={-1} aria-hidden="true">
                {post.image ? (
                    <img src={post.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                ) : (
                    <div className="from-brand-forest via-brand-green-deep to-brand-green flex aspect-[16/9] w-full items-end bg-gradient-to-br p-5">
                        <span className="font-serif text-2xl leading-tight font-semibold text-white/90">{post.title}</span>
                    </div>
                )}
            </Link>
            <div className="flex flex-1 flex-col p-6">
                <div className="text-brand-muted flex items-center gap-3 text-xs">
                    <span className="bg-brand-green/10 text-brand-green-deep rounded-full px-2.5 py-1 font-medium">
                        {groupLabels[post.group] ?? 'Guide'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.reading_time} min read
                    </span>
                </div>
                <h3 className="mt-3 text-xl leading-snug font-semibold">
                    <Link href={`/post/${post.slug}`} className="group-hover:text-brand-green-deep transition">
                        {post.title}
                    </Link>
                </h3>
                {post.excerpt && <p className="text-brand-muted mt-2 flex-1 text-[15px] leading-relaxed">{post.excerpt}</p>}
                <div className="mt-5 flex items-center justify-between text-sm">
                    <span className="text-brand-muted">{formatDate(post.updated_at ?? post.created_at)}</span>
                    <Link href={`/post/${post.slug}`} className="text-brand-green-deep inline-flex items-center gap-1 font-semibold">
                        Read guide
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export function GuidesPreview({ posts, title = 'Guides for people moving to Lagos' }: { posts: PostSummary[]; title?: string }) {
    if (!posts.length) return null;
    return (
        <section className="bg-brand-cream" aria-labelledby="guides-preview-title">
            <div className="wrap py-20">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <span className="eyebrow">Guides</span>
                        <h2 id="guides-preview-title" className="mt-3 text-3xl font-semibold md:text-4xl">
                            {title}
                        </h2>
                        <p className="text-brand-muted mt-3 text-lg">Practical, dated and written from the ground in Lagos.</p>
                    </div>
                    <Link href="/guides" className="btn-outline self-start md:self-auto">
                        All guides
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {posts.map((p) => (
                        <GuideCard key={p.id} post={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}
