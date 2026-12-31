import { BookCallButton, EmailLink, PhoneLink, WhatsAppButton } from '@/components/site/Buttons';
import EnquiryForm from '@/components/site/EnquiryForm';
import PageHero from '@/components/site/PageHero';
import GuestLayout from '@/layouts/guest-layout';
import { useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';
import { CalendarDays, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export default function Contact() {
    const site = useSite();
    return (
        <GuestLayout>
            <PageHero
                eyebrow="Contact"
                title="Tell us about your move."
                lead={`${site.replyPromise}. ${site.hours}. Outside those hours, leave a message and it is the first thing answered the next working morning.`}
                crumbs={[
                    { title: 'Home', href: '/' },
                    { title: 'Contact', href: '/contact' },
                ]}
            />
            <section className="bg-brand-cream">
                <div className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.5fr] lg:items-start">
                    <div className="space-y-4">
                        <div className="card p-6">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C7E]">
                                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <h2 className="text-lg font-semibold">WhatsApp</h2>
                                    <p className="text-brand-muted text-sm">Fastest. Voice notes welcome.</p>
                                </div>
                            </div>
                            <WhatsAppButton className="mt-4 w-full" location="contact-card" topic="my move to Lagos">
                                Message {site.phoneDisplay}
                            </WhatsAppButton>
                        </div>
                        <div className="card p-6">
                            <div className="flex items-center gap-3">
                                <span className="bg-brand-gold/20 text-brand-gold-deep flex h-11 w-11 items-center justify-center rounded-full">
                                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <h2 className="text-lg font-semibold">Book a call</h2>
                                    <p className="text-brand-muted text-sm">20 minutes, free, pick a time that suits you.</p>
                                </div>
                            </div>
                            <BookCallButton className="mt-4 w-full" location="contact-card" />
                        </div>
                        <div className="card space-y-4 p-6 text-[15px]">
                            <div className="flex items-start gap-3">
                                <Phone className="text-brand-green-deep mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="font-semibold">Phone</p>
                                    <PhoneLink location="contact-card" className="text-brand-green-deep underline underline-offset-4" />
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="text-brand-green-deep mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="font-semibold">Email</p>
                                    <EmailLink location="contact-card" className="text-brand-green-deep underline underline-offset-4" />
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock className="text-brand-green-deep mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="font-semibold">Hours</p>
                                    <p className="text-brand-muted">{site.hours}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="text-brand-green-deep mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="font-semibold">Based in</p>
                                    <p className="text-brand-muted">
                                        Lagos, Nigeria.{' '}
                                        <a
                                            href={site.googleMapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-brand-green-deep underline underline-offset-4"
                                        >
                                            Google Business Profile
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <p className="text-brand-muted px-1 text-sm">
                            Hiring someone who is relocating?{' '}
                            <Link href="/for-employers" className="text-brand-green-deep font-semibold underline underline-offset-4">
                                Use the employer page
                            </Link>
                            .
                        </p>
                    </div>
                    <EnquiryForm />
                </div>
            </section>
        </GuestLayout>
    );
}
