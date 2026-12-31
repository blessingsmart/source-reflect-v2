import { BookCallButton, WhatsAppButton } from '@/components/site/Buttons';
import { track } from '@/lib/analytics';
import { AREA_OPTIONS, HEARD_OPTIONS, HOUSEHOLD_OPTIONS, RENT_BAND_OPTIONS, SERVICE_OPTIONS, TIMEFRAME_OPTIONS, useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';

type Kind = 'enquiry' | 'checklist' | 'employer';

interface Fields {
    name: string;
    email: string;
    phone: string;
    current_country: string;
    destination_area: string;
    target_date: string;
    household_size: string;
    service: string;
    rent_budget: string;
    heard_about: string;
    message: string;
    consent: boolean;
    website: string; // honeypot
}

const empty: Fields = {
    name: '',
    email: '',
    phone: '',
    current_country: '',
    destination_area: '',
    target_date: '',
    household_size: '',
    service: '',
    rent_budget: '',
    heard_about: '',
    message: '',
    consent: false,
    website: '',
};

function csrf(): string {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '';
}

export default function EnquiryForm({
    kind = 'enquiry',
    defaultService = '',
    title = 'Request relocation assistance',
    intro = 'Five short questions so the first reply is useful. Nothing here commits you to anything.',
    submitLabel = 'Send my enquiry',
    onSuccess,
}: {
    kind?: Kind;
    defaultService?: string;
    title?: string;
    intro?: string;
    submitLabel?: string;
    onSuccess?: () => void;
}) {
    const site = useSite();
    const [fields, setFields] = useState<Fields>({ ...empty, service: defaultService });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
    const [startedAt] = useState(() => Date.now());
    const [sourcePath, setSourcePath] = useState('');

    useEffect(() => {
        setSourcePath(window.location.pathname);
    }, []);

    const isChecklist = kind === 'checklist';
    const isEmployer = kind === 'employer';

    const update = (name: keyof Fields, value: string | boolean) => {
        setFields((f) => ({ ...f, [name]: value }));
        if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
    };

    const clientValidate = (): boolean => {
        const next: Record<string, string> = {};
        if (fields.name.trim().length < 2) next.name = 'Please enter your name.';
        if (!isChecklist && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email)) next.email = 'Please enter a valid email address.';
        if (isChecklist && fields.phone.replace(/\D/g, '').length < 7) next.phone = 'Please enter your WhatsApp number.';
        if (fields.phone && !/^[+0-9() .-]+$/.test(fields.phone)) next.phone = 'Use digits, spaces, + and dashes only.';
        if (!fields.consent) next.consent = 'Please confirm you have read the privacy notice.';
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (status === 'sending') return;
        if (!clientValidate()) return;
        setStatus('sending');
        try {
            const res = await fetch('/enquiry', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': csrf(),
                    'X-Requested-With': 'XMLHttpRequest',
                },
                body: JSON.stringify({ ...fields, kind, source_path: sourcePath, started_at: startedAt }),
            });
            if (res.status === 422) {
                const data = (await res.json()) as { errors?: Record<string, string[]> };
                const flat: Record<string, string> = {};
                Object.entries(data.errors ?? {}).forEach(([k, v]) => (flat[k] = v[0]));
                setErrors(flat);
                setStatus('idle');
                return;
            }
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            track(isChecklist ? 'checklist_request' : 'enquiry_submit', { kind, service: fields.service || 'unspecified' });
            setStatus('done');
            onSuccess?.();
        } catch {
            setStatus('failed');
        }
    };

    const whatsappTopic = useMemo(() => {
        const svc = SERVICE_OPTIONS.find((s) => s.value === fields.service)?.label;
        return svc ? svc.split(':')[0] : 'my move to Lagos';
    }, [fields.service]);

    if (status === 'done') {
        return (
            <div className="card p-8 text-center" role="status" aria-live="polite">
                <CheckCircle2 className="text-brand-green mx-auto h-12 w-12" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-semibold">
                    {isChecklist ? 'Thank you. The checklist is below.' : 'Thank you. Your enquiry is in.'}
                </h3>
                <p className="text-brand-muted mx-auto mt-3 max-w-md text-[15px] leading-relaxed">
                    {isChecklist
                        ? 'A copy of the checklist link will also be sent to your WhatsApp during working hours.'
                        : `${site.founder.name} will reply personally within 2 working hours (${site.hours}). If it is faster for you, start the conversation on WhatsApp now.`}
                </p>
                {!isChecklist && (
                    <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                        <WhatsAppButton topic={whatsappTopic} location="form-success" />
                        <BookCallButton variant="outline" location="form-success" />
                    </div>
                )}
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="card p-6 md:p-8" noValidate>
            <h3 className="text-2xl font-semibold">{title}</h3>
            <p className="text-brand-muted mt-1.5 text-[15px]">{intro}</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <label htmlFor="eq-name" className="field-label">
                        Full name{' '}
                        <span aria-hidden="true" className="text-red-600">
                            *
                        </span>
                    </label>
                    <input
                        id="eq-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fields.name}
                        onChange={(e) => update('name', e.target.value)}
                        className="field-input"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'eq-name-err' : undefined}
                    />
                    {errors.name && (
                        <p id="eq-name-err" className="field-error">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="eq-phone" className="field-label">
                        WhatsApp number{' '}
                        {isChecklist && (
                            <span aria-hidden="true" className="text-red-600">
                                *
                            </span>
                        )}
                    </label>
                    <input
                        id="eq-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+44 7… or +234 8…"
                        required={isChecklist}
                        value={fields.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        className="field-input"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'eq-phone-err' : undefined}
                    />
                    {errors.phone && (
                        <p id="eq-phone-err" className="field-error">
                            {errors.phone}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="eq-email" className="field-label">
                        Email{' '}
                        {!isChecklist && (
                            <span aria-hidden="true" className="text-red-600">
                                *
                            </span>
                        )}
                    </label>
                    <input
                        id="eq-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required={!isChecklist}
                        value={fields.email}
                        onChange={(e) => update('email', e.target.value)}
                        className="field-input"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'eq-email-err' : undefined}
                    />
                    {errors.email && (
                        <p id="eq-email-err" className="field-error">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="eq-country" className="field-label">
                        {isEmployer ? 'Where is the new hire coming from?' : 'Where are you now?'}
                    </label>
                    <input
                        id="eq-country"
                        name="current_country"
                        type="text"
                        autoComplete="country-name"
                        placeholder="Country or Nigerian city"
                        value={fields.current_country}
                        onChange={(e) => update('current_country', e.target.value)}
                        className="field-input"
                    />
                </div>

                <div>
                    <label htmlFor="eq-area" className="field-label">
                        Destination area in Lagos
                    </label>
                    <select
                        id="eq-area"
                        name="destination_area"
                        value={fields.destination_area}
                        onChange={(e) => update('destination_area', e.target.value)}
                        className="field-input"
                    >
                        <option value="">Choose one</option>
                        {AREA_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="eq-date" className="field-label">
                        {isEmployer ? 'Start date' : 'When do you plan to arrive or move?'}
                    </label>
                    <select
                        id="eq-date"
                        name="target_date"
                        value={fields.target_date}
                        onChange={(e) => update('target_date', e.target.value)}
                        className="field-input"
                    >
                        <option value="">Choose one</option>
                        {TIMEFRAME_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                </div>

                {!isChecklist && (
                    <div>
                        <label htmlFor="eq-household" className="field-label">
                            {isEmployer ? 'Who is relocating?' : 'Who is moving?'}
                        </label>
                        <select
                            id="eq-household"
                            name="household_size"
                            value={fields.household_size}
                            onChange={(e) => update('household_size', e.target.value)}
                            className="field-input"
                        >
                            <option value="">Choose one</option>
                            {HOUSEHOLD_OPTIONS.map((o) => (
                                <option key={o} value={o}>
                                    {o}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {!isChecklist && (
                    <div>
                        <label htmlFor="eq-service" className="field-label">
                            What do you need?
                        </label>
                        <select
                            id="eq-service"
                            name="service"
                            value={fields.service}
                            onChange={(e) => update('service', e.target.value)}
                            className="field-input"
                            aria-invalid={!!errors.service}
                        >
                            <option value="">Choose one</option>
                            {SERVICE_OPTIONS.map((o) => (
                                <option key={o.value} value={o.value}>
                                    {o.label}
                                </option>
                            ))}
                        </select>
                        {errors.service && <p className="field-error">{errors.service}</p>}
                    </div>
                )}

                {!isChecklist && (
                    <div>
                        <label htmlFor="eq-rent" className="field-label">
                            Yearly rent budget, if housing is involved
                        </label>
                        <select
                            id="eq-rent"
                            name="rent_budget"
                            value={fields.rent_budget}
                            onChange={(e) => update('rent_budget', e.target.value)}
                            className="field-input"
                        >
                            <option value="">Choose one</option>
                            {RENT_BAND_OPTIONS.map((o) => (
                                <option key={o} value={o}>
                                    {o}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <div className={isChecklist ? 'sm:col-span-2' : ''}>
                    <label htmlFor="eq-heard" className="field-label">
                        How did you hear about Setudown?
                    </label>
                    <select
                        id="eq-heard"
                        name="heard_about"
                        value={fields.heard_about}
                        onChange={(e) => update('heard_about', e.target.value)}
                        className="field-input"
                    >
                        <option value="">Choose one</option>
                        {HEARD_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                </div>

                {!isChecklist && (
                    <div className="sm:col-span-2">
                        <label htmlFor="eq-message" className="field-label">
                            Anything else we should know?
                        </label>
                        <textarea
                            id="eq-message"
                            name="message"
                            rows={4}
                            maxLength={3000}
                            placeholder="Dates, children's ages, what worries you most…"
                            value={fields.message}
                            onChange={(e) => update('message', e.target.value)}
                            className="field-input"
                        />
                    </div>
                )}

                {/* Honeypot: hidden from people, filled by bots */}
                <div className="hidden" aria-hidden="true">
                    <label htmlFor="eq-website">Website</label>
                    <input
                        id="eq-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={fields.website}
                        onChange={(e) => update('website', e.target.value)}
                    />
                </div>

                <div className="sm:col-span-2">
                    <label className="text-brand-text flex items-start gap-3 text-sm">
                        <input
                            type="checkbox"
                            name="consent"
                            checked={fields.consent}
                            onChange={(e) => update('consent', e.target.checked)}
                            className="border-brand-line text-brand-green focus:ring-brand-green mt-1 h-4 w-4 rounded"
                            aria-invalid={!!errors.consent}
                        />
                        <span>
                            I have read the{' '}
                            <Link href="/privacy" className="text-brand-green-deep font-medium underline underline-offset-2">
                                privacy notice
                            </Link>{' '}
                            and agree to Setudown contacting me about this enquiry by email, phone or WhatsApp.
                        </span>
                    </label>
                    {errors.consent && <p className="field-error">{errors.consent}</p>}
                </div>
            </div>

            {status === 'failed' && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
                    The form could not be sent. Please try again, or message us on WhatsApp at {site.phoneDisplay}.
                </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-not-allowed disabled:opacity-70">
                    {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
                    {status === 'sending' ? 'Sending…' : submitLabel}
                </button>
                <p className="text-brand-muted text-sm">You will hear back within 2 working hours, {site.hours}.</p>
            </div>
        </form>
    );
}
