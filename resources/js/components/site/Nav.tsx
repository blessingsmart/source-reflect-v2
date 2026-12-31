import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import { useSite } from '@/lib/site';
import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import logo from '../../assets/logo.png';

const services = [
    { label: 'Lagos Landing', note: 'Airport and first week', href: '/lagos-landing' },
    { label: 'Home Finder', note: 'A verified rental', href: '/home-search-lagos' },
    { label: 'Settle-In Complete', note: 'Everything, 30 days', href: '/settle-in-lagos' },
    { label: 'Move Coordination', note: 'Within Nigeria', href: '/moving-within-nigeria' },
    { label: 'For employers', note: 'One new hire', href: '/for-employers' },
    { label: 'All packages and prices', note: 'Six fixed fees', href: '/packages' },
];

const links = [
    { label: 'Moving to Lagos', href: '/moving-to-lagos' },
    { label: 'Guides', href: '/guides' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Nav() {
    const [open, setOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const site = useSite();
    const { url } = usePage();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
        setServicesOpen(false);
    }, [url]);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    const isActive = (href: string) => url === href || (href !== '/' && url.startsWith(href));

    return (
        <header className="sticky top-0 z-[100]">
            <div className="bg-brand-ink hidden px-4 py-1.5 text-center text-xs text-white/80 sm:block">Based in Lagos. {site.replyPromise}</div>
            <nav
                aria-label="Main"
                className={`border-b transition-all duration-300 ${scrolled ? 'border-brand-line bg-white/95 shadow-sm backdrop-blur-md' : 'border-transparent bg-white/90 backdrop-blur-sm'}`}
            >
                <div className="wrap flex h-[68px] items-center justify-between gap-4">
                    <Link href="/" className="flex shrink-0 items-center" aria-label="Setudown home">
                        <img src={logo} alt="Setudown: settle in with ease" className="h-9 w-auto sm:h-10 lg:h-11" width={300} height={70} />
                    </Link>

                    <ul className="hidden items-center gap-1 lg:flex">
                        <li className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                            <button
                                type="button"
                                aria-expanded={servicesOpen}
                                aria-haspopup="true"
                                onClick={() => setServicesOpen((v) => !v)}
                                className={`hover:bg-brand-cream-light hover:text-brand-ink flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium transition ${isActive('/packages') ? 'text-brand-green-deep' : 'text-brand-text/85'}`}
                            >
                                Services
                                <ChevronDown className={`h-4 w-4 transition ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                            </button>
                            {servicesOpen && (
                                <div className="absolute top-full left-0 pt-2">
                                    <ul className="border-brand-line shadow-lift w-[320px] rounded-2xl border bg-white p-2">
                                        {services.map((s) => (
                                            <li key={s.href}>
                                                <Link href={s.href} className="hover:bg-brand-cream-light block rounded-xl px-3 py-2.5 transition">
                                                    <span className="text-brand-ink block text-[15px] font-semibold">{s.label}</span>
                                                    <span className="text-brand-muted block text-xs">{s.note}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </li>
                        {links.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    className={`hover:bg-brand-cream-light hover:text-brand-ink rounded-md px-3 py-2 text-[15px] font-medium transition ${isActive(l.href) ? 'text-brand-green-deep' : 'text-brand-text/85'}`}
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden items-center gap-2 lg:flex">
                        <WhatsAppButton variant="outline" className="!min-h-[44px] !px-4 !py-2 text-sm" location="header">
                            WhatsApp
                        </WhatsAppButton>
                        <BookCallButton className="!min-h-[44px] !px-4 !py-2 text-sm" location="header">
                            Book a free call
                        </BookCallButton>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="text-brand-ink hover:bg-brand-cream-light rounded-md p-2 transition lg:hidden"
                        aria-label="Open menu"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                    >
                        <Menu className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div id="mobile-menu" className={`fixed inset-0 z-[110] lg:hidden ${open ? 'visible' : 'invisible'}`} aria-hidden={!open}>
                <div
                    className={`bg-brand-ink/60 absolute inset-0 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setOpen(false)}
                />
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                    className={`absolute top-0 right-0 flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    <div className="border-brand-line flex items-center justify-between border-b px-5 py-4">
                        <img src={logo} alt="Setudown" className="h-8 w-auto" />
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="text-brand-ink hover:bg-brand-cream-light rounded-md p-2"
                            aria-label="Close menu"
                        >
                            <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto px-5 py-4">
                        <p className="eyebrow mb-2">Services</p>
                        <ul className="mb-6 space-y-1">
                            {services.map((s) => (
                                <li key={s.href}>
                                    <Link
                                        href={s.href}
                                        className="text-brand-ink hover:bg-brand-cream-light block rounded-lg px-3 py-2.5 text-[16px] font-medium"
                                    >
                                        {s.label}
                                        <span className="text-brand-muted block text-xs font-normal">{s.note}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="eyebrow mb-2">Company</p>
                        <ul className="space-y-1">
                            {links.map((l) => (
                                <li key={l.href}>
                                    <Link
                                        href={l.href}
                                        className="text-brand-ink hover:bg-brand-cream-light block rounded-lg px-3 py-2.5 text-[16px] font-medium"
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/faq"
                                    className="text-brand-ink hover:bg-brand-cream-light block rounded-lg px-3 py-2.5 text-[16px] font-medium"
                                >
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="border-brand-line space-y-2 border-t p-5">
                        <BookCallButton className="w-full" location="mobile-menu" />
                        <WhatsAppButton className="w-full" location="mobile-menu" topic="my move to Lagos" />
                        <p className="text-brand-muted pt-1 text-center text-xs">{site.hours}</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
