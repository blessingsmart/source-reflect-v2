import { EmailLink, PhoneLink, WhatsAppIcon } from '@/components/site/Buttons';
import { track } from '@/lib/analytics';
import { useSite, whatsappUrl } from '@/lib/site';
import { Link } from '@inertiajs/react';
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import logo from '../../assets/logo1.png';

function TikTokIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[18px] w-[18px]">
            <path d="M14.6 3a5.4 5.4 0 0 0 3.9 1.4V7a4.5 4.5 0 0 1-3.3-1.2v7.1a4.6 4.6 0 1 1-4.6-4.6c.3 0 .6 0 .9.1v2.6a2.1 2.1 0 1 0 1.6 2.1V3h1.4Z" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[16px] w-[16px]">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
        </svg>
    );
}

const serviceLinks = [
    { label: 'Lagos Landing', href: '/lagos-landing' },
    { label: 'Home Finder', href: '/home-search-lagos' },
    { label: 'Settle-In Complete', href: '/settle-in-lagos' },
    { label: 'Move Coordination', href: '/moving-within-nigeria' },
    { label: 'For employers', href: '/for-employers' },
    { label: 'Packages and prices', href: '/packages' },
];

const companyLinks = [
    { label: 'Moving to Lagos', href: '/moving-to-lagos' },
    { label: 'Guides', href: '/guides' },
    { label: 'Lagos Landing Checklist', href: '/lagos-landing-checklist' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
    { label: 'Moving abroad', href: '/moving-abroad' },
];

export default function Footer() {
    const site = useSite();
    const socials = [
        { label: 'Instagram', href: site.social.instagram, icon: <Instagram className="h-[18px] w-[18px]" aria-hidden="true" /> },
        { label: 'TikTok', href: site.social.tiktok, icon: <TikTokIcon /> },
        { label: 'LinkedIn', href: site.social.linkedin, icon: <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" /> },
        { label: 'Facebook', href: site.social.facebook, icon: <Facebook className="h-[18px] w-[18px]" aria-hidden="true" /> },
        { label: 'X', href: site.social.x, icon: <XIcon /> },
    ];

    return (
        <footer className="bg-brand-ink text-white/70" role="contentinfo">
            <div className="wrap pt-16 pb-8">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                    <div>
                        <img src={logo} alt="Setudown: settle in with ease" className="h-10 w-auto" width={300} height={70} />
                        <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
                            The person on the ground who gets you landed, housed and settled in Lagos, for a fixed fee agreed before you pay for
                            anything else.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2.5">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Setudown on ${s.label}`}
                                    className="hover:border-brand-gold hover:text-brand-gold-bright flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition"
                                >
                                    {s.icon}
                                </a>
                            ))}
                            <a
                                href={whatsappUrl(site, 'my move to Lagos')}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Setudown on WhatsApp"
                                onClick={() => track('whatsapp_click', { location: 'footer' })}
                                className="hover:border-brand-gold hover:text-brand-gold-bright flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition"
                            >
                                <WhatsAppIcon className="h-[18px] w-[18px]" />
                            </a>
                        </div>
                    </div>

                    <nav aria-label="Services">
                        <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Services</h2>
                        <ul className="space-y-2.5 text-[15px]">
                            {serviceLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="hover:text-brand-gold-bright transition">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav aria-label="Company">
                        <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Company</h2>
                        <ul className="space-y-2.5 text-[15px]">
                            {companyLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="hover:text-brand-gold-bright transition">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Get in touch</h2>
                        <ul className="space-y-3 text-[15px]">
                            <li className="flex items-start gap-3">
                                <Mail className="text-brand-gold mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                <EmailLink className="hover:text-brand-gold-bright transition" location="footer" />
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="text-brand-gold mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                <PhoneLink
                                    className="hover:text-brand-gold-bright inline-flex items-center gap-2 transition [&>svg]:hidden"
                                    location="footer"
                                />
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="text-brand-gold mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>{site.hours}. Replies within 2 working hours.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="text-brand-gold mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>Based in Lagos, Nigeria. Meetings by appointment.</span>
                            </li>
                        </ul>
                        <a
                            href={site.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:border-brand-gold hover:text-brand-gold-bright mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition"
                        >
                            Read our Google reviews
                        </a>
                    </div>
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {site.legalName}. Registered in Nigeria, RC {site.rcNumber}. All rights reserved.
                    </p>
                    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <li>
                            <Link href="/privacy" className="hover:text-brand-gold-bright transition">
                                Privacy notice
                            </Link>
                        </li>
                        <li>
                            <Link href="/terms" className="hover:text-brand-gold-bright transition">
                                Terms of service
                            </Link>
                        </li>
                        <li>
                            <Link href="/faq" className="hover:text-brand-gold-bright transition">
                                FAQ
                            </Link>
                        </li>
                        <li>
                            <button
                                type="button"
                                onClick={() => window.dispatchEvent(new Event('sd:cookie-settings'))}
                                className="hover:text-brand-gold-bright transition"
                            >
                                Cookie settings
                            </button>
                        </li>
                    </ul>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/40">
                    Setudown does not file visas, give legal or tax advice, act as an estate agent or hold rent. Vendor costs are quoted separately
                    and paid by you to the vendor.
                </p>
            </div>
        </footer>
    );
}
