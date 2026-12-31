import LegalPage, { type LegalSection } from '@/components/site/LegalPage';
import { useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';

const UPDATED = '31 December 2026';

export default function Privacy() {
    const site = useSite();
    const sections: LegalSection[] = [
        {
            id: 'who',
            title: 'Who we are',
            body: (
                <>
                    <p>
                        This notice is issued by {site.legalName} (RC {site.rcNumber}), a company registered in Nigeria and based in Lagos
                        ("Setudown", "we"). It explains what personal information we collect through setudown.com, WhatsApp, email and phone, and
                        while we provide a relocation or settling-in service, and what we do with it.
                    </p>
                    <p>
                        Questions about this notice go to <a href={`mailto:${site.email}`}>{site.email}</a> or to {site.phoneDisplay} on WhatsApp.
                        Setudown is a small, founder-run business and has not appointed a separate data protection officer; the founder is responsible
                        for how personal information is handled. Setudown operates from Lagos and does not publish a separate office address;
                        correspondence should go to the email address above.
                    </p>
                </>
            ),
        },
        {
            id: 'what',
            title: 'What we collect',
            body: (
                <>
                    <p>
                        <strong>When you enquire.</strong> The enquiry form asks for your name, email address, phone or WhatsApp number, where you are
                        moving from, which part of Lagos you are moving to, your rough timeframe, household size, the service you are interested in,
                        your rent budget range, how you heard about us and a free-text message. The Lagos Landing Checklist form asks only for a name
                        and WhatsApp number. We also record the page you were on, the time, and a one-way hash of your IP address (not the address
                        itself) to detect spam.
                    </p>
                    <p>
                        <strong>When you message us.</strong> Anything you send on WhatsApp, by email or by phone, including voice notes, and the
                        number or address you send it from.
                    </p>
                    <p>
                        <strong>When you become a client.</strong> What is needed to do the job: flight details, the names and ages of people
                        travelling, a copy of your ID where a short-stay host, landlord or lawyer requires one, your budget, preferences and the
                        documents a landlord asks for. We do not ask for bank details, and rent and deposits are paid by you directly to the landlord
                        or their lawyer, never through us.
                    </p>
                    <p>
                        <strong>When you browse.</strong> If you accept analytics cookies, Google Analytics records which pages you view, how you
                        reached the site, your approximate location, device and browser. See the cookie section below.
                    </p>
                </>
            ),
        },
        {
            id: 'why',
            title: 'Why we use it and on what basis',
            body: (
                <>
                    <ul>
                        <li>
                            <strong>To answer you and provide the service</strong> you ask about or book: replying to enquiries, preparing a quote,
                            booking vendors, finding and checking a home, reporting back to you or, on a corporate assignment, to your employer.
                            Basis: taking steps at your request before a contract and performing the contract.
                        </li>
                        <li>
                            <strong>To keep records</strong> of enquiries, quotes, agreements, payments received and work done, for accounting, tax
                            and dispute purposes. Basis: legal obligation and legitimate interest.
                        </li>
                        <li>
                            <strong>To protect the website</strong> from spam and abuse (honeypot fields, timing checks, rate limits and a hashed IP
                            address). Basis: legitimate interest.
                        </li>
                        <li>
                            <strong>To understand how the website is used</strong> through Google Analytics, only if you accept analytics cookies.
                            Basis: consent, which you can withdraw at any time.
                        </li>
                        <li>
                            <strong>To send you the Lagos Landing Checklist</strong> and, if you tick the box, occasional practical tips by WhatsApp.
                            Basis: consent. Reply STOP or message us and it ends.
                        </li>
                    </ul>
                    <p>We do not sell personal information, and we do not use it for automated decision-making or profiling.</p>
                </>
            ),
        },
        {
            id: 'sharing',
            title: 'Who we share it with',
            body: (
                <>
                    <p>Only what is needed, and only with:</p>
                    <ul>
                        <li>
                            <strong>Vendors who do part of the work for you</strong>: airport drivers, short-stay hosts, registered estate agents,
                            property lawyers, movers, cleaners and tradespeople. They receive your name, contact number and the details of their job,
                            such as a flight time or an address. They do not receive your ID unless you agree to it for a specific booking.
                        </li>
                        <li>
                            <strong>Your employer</strong>, where they are paying for a corporate assignment: a weekly progress update and a day-30
                            report on what was done and spent. Not the content of your private messages.
                        </li>
                        <li>
                            <strong>Service providers that run our tools</strong>: the company that hosts this website and its database; Web3Forms and
                            our email provider, which deliver enquiry notifications to our inbox; Google (Analytics, and Sheets if an enquiry is
                            copied to our leads spreadsheet); Calendly for call bookings; and WhatsApp (Meta) for messaging. Each processes data under
                            its own terms, and some are based outside Nigeria.
                        </li>
                        <li>
                            <strong>Professional advisers and authorities</strong> where the law requires it or to establish or defend a legal claim.
                        </li>
                    </ul>
                </>
            ),
        },
        {
            id: 'retention',
            title: 'How long we keep it',
            body: (
                <>
                    <p>
                        Enquiries that do not become a booking are kept for 12 months from our last contact with you, so we can answer follow-up
                        questions, then deleted. Client files, quotes, agreements and payment records are kept for 6 years after the service ends,
                        which is the period Nigerian tax and company record-keeping rules expect business records to be available. WhatsApp
                        conversations stay on the business phone until the client file is deleted. Google Analytics event data is kept for 14 months,
                        the longest retention Google offers, after which Google deletes it automatically. Checklist sign-ups are kept until you ask us
                        to stop, and deleted within 30 days of that request.
                    </p>
                </>
            ),
        },
        {
            id: 'security',
            title: 'How we protect it',
            body: (
                <>
                    <p>
                        The website is served over HTTPS. Enquiries are stored in a database that only the founder can access, behind a password and
                        the hosting provider's own controls. Vendors are given job details, not your whole file. We do not hold payment card numbers
                        at any point.
                    </p>
                    <p>
                        No system is perfectly secure. If we become aware of a breach that is likely to affect you, we will tell you and the relevant
                        authority as the law requires.
                    </p>
                </>
            ),
        },
        {
            id: 'rights',
            title: 'Your rights',
            body: (
                <>
                    <p>
                        You can ask us for a copy of the personal information we hold about you, ask us to correct it, ask us to delete it where we no
                        longer need it, object to a use you disagree with, or withdraw a consent you gave. Message {site.phoneDisplay}
                        or email <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within 30 days. If you are not satisfied, you
                        can complain to the Nigeria Data Protection Commission.
                    </p>
                </>
            ),
        },
        {
            id: 'cookies',
            title: 'Cookies and analytics',
            body: (
                <>
                    <p>This website uses three kinds of cookies and browser storage:</p>
                    <ul>
                        <li>
                            <strong>Strictly necessary.</strong> A session cookie and a security (CSRF) token that keep the site working and protect
                            forms. These do not track you and cannot be switched off.
                        </li>
                        <li>
                            <strong>Your cookie choice.</strong> A small value saved in your browser (named <code>sd_consent</code>) that remembers
                            whether you accepted or declined analytics, so we do not ask again for six months.
                        </li>
                        <li>
                            <strong>Analytics (optional).</strong> Google Analytics 4 cookies, set only after you click "Accept" on the cookie banner.
                            Until then Google Analytics runs in consent mode with analytics storage denied, which means no analytics cookies are set
                            and no identifier is stored. You can change your mind at any time using the "Cookie settings" link in the footer.
                        </li>
                    </ul>
                    <p>
                        WhatsApp, Calendly and Google Maps links open those services' own websites or apps, which set their own cookies under their
                        own policies.
                    </p>
                </>
            ),
        },
        {
            id: 'changes',
            title: 'Changes to this notice',
            body: (
                <>
                    <p>
                        We will update this page when our practices change and show the date at the top. The current version was published on{' '}
                        {UPDATED}. The <Link href="/terms">terms of service</Link> set out the contract for the services themselves.
                    </p>
                </>
            ),
        },
    ];

    return (
        <LegalPage
            eyebrow="Privacy notice"
            title="How Setudown handles your personal information"
            lead="Written in plain language, and describing what we actually do rather than what a template says. Items in square brackets are still being confirmed."
            crumbs={[
                { title: 'Home', href: '/' },
                { title: 'Privacy notice', href: '/privacy' },
            ]}
            updated={UPDATED}
            sections={sections}
            notice={
                <p className="note">
                    Setudown Ltd is a Nigerian company and treats the Nigeria Data Protection Act 2023 as the law that governs how it handles personal
                    information. This notice has been drafted by the business and is awaiting review by a lawyer; it is not a statement of legal
                    compliance.
                </p>
            }
        />
    );
}
