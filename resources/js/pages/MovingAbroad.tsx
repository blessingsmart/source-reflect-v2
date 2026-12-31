import { ActionLink, WhatsAppButton } from '@/components/site/Buttons';
import PageHero from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

interface Props {
    partner: string | null;
}

export default function MovingAbroad({ partner }: Props) {
    return (
        <GuestLayout>
            <PageHero
                eyebrow="Moving abroad"
                title="Leaving Nigeria? Here is where Setudown can and cannot help."
                lead="Setudown is a settling-in service for people moving to Lagos. It does not handle visas, immigration or housing outside Nigeria, and will not pretend to."
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'Moving abroad', href: '/moving-abroad' },
                ]}
            />
            <section className="bg-white">
                <div className="wrap grid gap-10 py-20 lg:grid-cols-2">
                    <div className="card p-7 md:p-8">
                        <h2 className="text-2xl font-semibold">What Setudown does not do</h2>
                        <ul className="text-brand-text/90 mt-4 space-y-3 text-[15px] leading-relaxed">
                            <li>Advise on, estimate the chances of, or file any visa, permit or immigration application.</li>
                            <li>Prepare proof-of-funds or any document for an immigration process.</li>
                            <li>Find or check accommodation in another country. One person in Lagos cannot verify a flat in Toronto.</li>
                            <li>Act as an agent, consultant or representative for any destination country.</li>
                        </ul>
                        <p className="text-brand-muted mt-5 text-[15px] leading-relaxed">
                            Visa and immigration questions are referred to a licensed immigration practitioner
                            {partner ? <>, {partner}</> : null}. If you would like an introduction, message us on WhatsApp and say what you are
                            applying for.
                        </p>
                        <WhatsAppButton variant="outline" className="mt-6" topic="an introduction to an immigration lawyer" location="moving-abroad">
                            Ask for an introduction
                        </WhatsAppButton>
                    </div>
                    <div className="card p-7 md:p-8">
                        <h2 className="text-2xl font-semibold">Where Setudown can still help</h2>
                        <ul className="mt-4 space-y-4 text-[15px] leading-relaxed">
                            <li>
                                <strong className="text-brand-ink">Family staying behind in Lagos.</strong> Home Finder can find and check a home for
                                them, and Move Coordination can handle the move.
                            </li>
                            <li>
                                <strong className="text-brand-ink">Your own return trips.</strong> Lagos Landing handles the airport, a short stay and
                                transport whenever you come home.
                            </li>
                            <li>
                                <strong className="text-brand-ink">Moving within Nigeria before you go.</strong> Downsizing, storage quotes and a
                                supervised move day.
                            </li>
                            <li>
                                <strong className="text-brand-ink">If plans change.</strong> Many people who planned to leave decide to stay, or come
                                back sooner than expected. The guides below are written for exactly that moment.
                            </li>
                        </ul>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <ActionLink href="/packages" variant="primary">
                                See packages
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </ActionLink>
                            <Link href="/guides" className="btn-outline">
                                Read the guides
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
}
