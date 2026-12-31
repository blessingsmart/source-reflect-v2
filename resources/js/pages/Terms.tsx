import LegalPage, { type LegalSection } from '@/components/site/LegalPage';
import { useSite } from '@/lib/site';
import { Link } from '@inertiajs/react';

const UPDATED = '31 December 2026';

export default function Terms() {
    const site = useSite();
    const sections: LegalSection[] = [
        {
            id: 'about',
            title: 'About these terms',
            body: (
                <>
                    <p>
                        These terms apply to every relocation and settling-in service provided by {site.legalName} (RC {site.rcNumber}) of Lagos,
                        Nigeria ("Setudown", "we") to a private client or an employer ("you"). Each booking is confirmed by a short written agreement
                        sent on WhatsApp or email that names the service, the fee, the payment stages and the dates. If that agreement and these terms
                        differ, the agreement wins for that booking.
                    </p>
                    <p>By paying the first instalment you accept these terms and the written agreement.</p>
                </>
            ),
        },
        {
            id: 'services',
            title: 'What Setudown does and does not do',
            body: (
                <>
                    <p>
                        Setudown provides coordination, verification and on-the-ground support as described on the{' '}
                        <Link href="/packages">packages page</Link> and in your agreement. Each package lists what is included and what is not.
                        Anything not listed as included is not part of the fee.
                    </p>
                    <p>Setudown is not, and does not act as:</p>
                    <ul>
                        <li>an immigration adviser, lawyer or agent, and gives no advice on visas, permits, residency or citizenship;</li>
                        <li>a licensed estate agent, landlord or property owner;</li>
                        <li>a legal, tax, financial or security adviser;</li>
                        <li>a removals company, transport operator or accommodation provider. Those services are provided by independent vendors.</li>
                    </ul>
                    <p>
                        Vendors (drivers, short-stay hosts, estate agents, lawyers, movers, tradespeople) are independent businesses that we select,
                        check and coordinate. Your contract for their service is with them. We stay responsible for the coordination work we are paid
                        for, and for replacing a vendor that fails.
                    </p>
                </>
            ),
        },
        {
            id: 'fees',
            title: 'Fees and payment stages',
            body: (
                <>
                    <p>
                        Fees are fixed and published in Nigerian naira. Dollar figures are shown for convenience; a quote in dollars is valid for 14
                        days from the date it is sent, and the naira figure is the one that applies. Fees exclude bank and card charges.
                    </p>
                    <ul>
                        <li>
                            <strong>Lagos Landing, Move Coordination and Visit &amp; Event Concierge:</strong> paid in full before work starts.
                        </li>
                        <li>
                            <strong>Home Finder:</strong> 50% to start the search, 50% when the lease is signed.
                        </li>
                        <li>
                            <strong>Settle-In Complete:</strong> 60% on booking, 40% at lease signing.
                        </li>
                        <li>
                            <strong>Corporate Settling-In:</strong> purchase order, then 50% on order and 50% at move-in, each payable within 14 days
                            of invoice.
                        </li>
                        <li>
                            <strong>Add-ons</strong> are paid in full before they are delivered.
                        </li>
                    </ul>
                    <p>
                        No work, viewing or vendor booking starts before the relevant payment has arrived. Where a listing agent pays Setudown a share
                        of their commission on a home we find for you, we tell you in writing before you commit.
                    </p>
                </>
            ),
        },
        {
            id: 'vendor-costs',
            title: 'Vendor costs and client money',
            body: (
                <>
                    <p>
                        Rent, caution deposits, agency and legal fees, short-stay charges, car hire, movers, materials and any other third-party cost
                        are not included in any fee and are paid by you directly to the vendor. Where you ask us to pay a vendor on your behalf, the
                        full amount is received first into a bank account used for nothing else, you receive the vendor's receipt, any balance is
                        returned within 3 working days, and a coordination charge of 10% of that purchase (minimum ₦10,000) is shown on the quote in
                        advance.
                    </p>
                    <p>
                        Rent and deposits are always paid by you straight to the landlord or the landlord's lawyer. We never hold them and never
                        accept cash on your behalf.
                    </p>
                </>
            ),
        },
        {
            id: 'your-part',
            title: 'What we need from you',
            body: (
                <>
                    <ul>
                        <li>Accurate information about dates, budget, household and requirements, and prompt answers to questions.</li>
                        <li>Payment at the stages agreed, so that vendors can be confirmed in time.</li>
                        <li>
                            Your own checks and decisions. We report what we verify; the decision to sign a lease, pay a vendor or accept a property
                            is yours.
                        </li>
                        <li>
                            Reasonable behaviour towards vendors. We will end a booking where a vendor is mistreated, and refund any unworked portion.
                        </li>
                    </ul>
                </>
            ),
        },
        {
            id: 'changes-cancellation',
            title: 'Changes, cancellation and refunds',
            body: (
                <>
                    <ul>
                        <li>
                            <strong>Date changes.</strong> One change of dates is free with at least 72 hours' notice. Further changes, or changes at
                            shorter notice, may carry vendor costs, which we pass on at cost.
                        </li>
                        <li>
                            <strong>Cancellation by you.</strong> The fee is refunded less the value of work already done and vendor costs already
                            committed, subject to a minimum retained amount of 20% of the fee. Refunds are made within 10 working days to the account
                            the payment came from.
                        </li>
                        <li>
                            <strong>Home Finder with no suitable home.</strong> If, after the agreed search period and at least the agreed number of
                            verified options, you have not signed a lease, the second 50% is not due. The first 50% covers the search work done.
                        </li>
                        <li>
                            <strong>Cancellation by us.</strong> If we cannot deliver a service we have accepted, we refund the fee in full for the
                            undelivered part and help you find an alternative.
                        </li>
                    </ul>
                </>
            ),
        },
        {
            id: 'verification',
            title: 'Property and vendor verification',
            body: (
                <>
                    <p>
                        For Home Finder and Settle-In Complete we confirm the agent's registration and the landlord's identity and ownership documents
                        as far as a reasonable inspection allows, report defects seen on inspection in daylight, and prepare a first-year cost sheet
                        from the figures given to us. This is diligence, not a guarantee. We cannot guarantee a landlord's future conduct, that
                        documents presented to us are genuine beyond what inspection shows, that utilities will perform as promised, or the future
                        value or condition of a property. A property lawyer reviews the lease; their fee is yours and their advice is theirs.
                    </p>
                </>
            ),
        },
        {
            id: 'liability',
            title: 'Liability',
            body: (
                <>
                    <p>
                        We take responsibility for doing the coordination and verification work with reasonable care and skill. If we fail to do so,
                        our total liability to you for any booking is limited to the fee you paid us for that booking. We are not liable for losses
                        caused by a vendor's own acts, by information you or a third party gave us that turns out to be wrong, by events outside our
                        control such as flight delays, strikes, flooding or government action, or for indirect losses such as lost income. Nothing in
                        these terms limits liability that cannot be limited by law. [Liability clause to be reviewed by a lawyer before the first
                        corporate agreement.]
                    </p>
                </>
            ),
        },
        {
            id: 'complaints',
            title: 'Complaints and disputes',
            body: (
                <>
                    <p>
                        If something goes wrong, tell us on WhatsApp or by email at <a href={`mailto:${site.email}`}>{site.email}</a>. We acknowledge
                        a complaint within one working day and give a full response within seven. Where we got it wrong we fix it or refund the
                        affected part. These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State have
                        jurisdiction, after both sides have tried in good faith to resolve the matter directly.
                    </p>
                </>
            ),
        },
        {
            id: 'general',
            title: 'General',
            body: (
                <>
                    <p>
                        Personal information is handled as described in the <Link href="/privacy">privacy notice</Link>. We may update these terms;
                        the version in force is the one published on this page when you pay your first instalment. If any clause is found
                        unenforceable, the rest still applies.
                    </p>
                </>
            ),
        },
    ];

    return (
        <LegalPage
            eyebrow="Terms of service"
            title="The terms on which Setudown works"
            lead="Fixed fees, clear payment stages, your money never passing through us, and an honest list of what we are not. Items in square brackets are awaiting legal review."
            crumbs={[
                { title: 'Home', href: '/' },
                { title: 'Terms of service', href: '/terms' },
            ]}
            updated={UPDATED}
            sections={sections}
            notice={
                <p className="note">
                    These terms were drafted by the business to match how it actually works and are awaiting review by a Nigerian lawyer. They are not
                    legal advice.
                </p>
            }
        />
    );
}
