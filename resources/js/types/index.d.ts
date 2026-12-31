import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User | null;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface ReviewItem {
    name: string;
    quote: string;
    service?: string;
}

export interface SiteFounder {
    name: string;
    role: string;
    photo: string;
    portrait: string;
    linkedin: string;
    credentials: string[];
}

export interface Site {
    name: string;
    legalName: string;
    rcNumber: string;
    phoneE164: string;
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappMessage: string;
    email: string;
    calendlyUrl: string;
    googleMapsUrl: string;
    googleReviewUrl: string;
    hours: string;
    replyPromise: string;
    founder: SiteFounder;
    social: Record<string, string>;
    reviews: { rating: string; count: number; checked_on: string; items: ReviewItem[] };
    usdNote: string;
}

export interface SeoProps {
    title: string;
    description: string;
    canonical: string;
    image: string;
    type: string;
    robots: string;
}

export interface Package {
    slug: string;
    name: string;
    tier: 'Core' | 'Seasonal' | 'Pilot';
    path: string;
    short: string;
    audience: string;
    problem: string;
    fee_label: string;
    fee_usd: string;
    fee_note: string;
    bands?: { label: string; fee: string; usd: string }[];
    included: string[];
    excluded: string[];
    payment: string;
    popular: boolean;
}

export interface Addon {
    name: string;
    price: string;
    detail: string;
}

export interface Faq {
    q: string;
    a: string;
}

export interface PostSummary {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    image: string | null;
    reading_time: number;
    created_at: string | null;
    updated_at: string | null;
    tags: string[];
    group: string;
}

export interface SharedData {
    name: string;
    auth: Auth;
    site: Site;
    seo?: SeoProps;
    flash: { success?: string | null; error?: string | null };
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}
