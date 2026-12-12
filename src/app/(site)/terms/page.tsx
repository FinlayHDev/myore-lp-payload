import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalPageShell } from '@/components/site/LegalPageShell'
import { LEGAL_EFFECTIVE_DATE, MINIMUM_AGE, OPERATOR, SUPPORT_EMAIL } from '@/lib/legal'

const siteUrl = process.env.SERVER_URL || 'https://myore.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Terms of Use · My Ore',
  description: 'Terms of use for the My Ore public beta mobile app, web app and website.',
  alternates: { canonical: '/terms' },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }], apple: '/apple-touch-icon.png' },
}

export default function TermsPage() {
  const mail = `mailto:${SUPPORT_EMAIL}`
  return (
    <LegalPageShell
      current="/terms"
      eyebrow="Legal"
      title="Terms of use"
      subtitle={`Effective ${LEGAL_EFFECTIVE_DATE} · Between you and ${OPERATOR}.`}
    >
      <p>
        These Terms of Use (&ldquo;Terms&rdquo;) are between you and {OPERATOR} (&ldquo;My Ore&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;) for the My Ore mobile app, web app and website (together, the &ldquo;Service&rdquo;). By
        creating an account or using the Service you agree to these Terms and our{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>1. Public beta, offered as it is</h2>
      <p>
        My Ore is currently in public beta and is free to use. The Service is under active development, features may
        change or be removed, and it is provided <strong>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</strong>{' '}
        without warranty. Availability is not guaranteed and <strong>data may be lost</strong>. Keep your own copies of
        anything important and do not rely on My Ore as your only record of a deadline, bill or document. If we introduce
        paid plans in the future, we will tell you in advance and you will never be charged unless you choose one.
      </p>

      <h2>2. Eligibility and your account</h2>
      <p>
        You must be at least {MINIMUM_AGE} years old to create an account. Keep your login credentials, passkeys and
        devices secure, and tell us promptly at <a href={mail}>{SUPPORT_EMAIL}</a> if you suspect unauthorised access.
        Accounts are for one person; to collaborate with others, use a shared hub.
      </p>

      <h2>3. AI features and not professional advice</h2>
      <p>
        My Ore uses AI (both on your device and via third-party providers as described in our Privacy Policy) to read
        your notes, scans and connected email excerpts and suggest titles, dates, amounts, categories and next actions.
        <strong> AI output can be wrong.</strong> Always check important figures, dates, recipients and deadlines
        yourself before relying on or approving them.
      </p>
      <p>
        My Ore is an organisational tool — it is <strong>not</strong> accounting, tax, legal, financial or medical
        advice. We may apply daily fair-use caps or pause AI processing to control costs or fix faults; your saved notes
        remain available when AI is paused.
      </p>

      <h2>4. Connected accounts and shared hubs</h2>
      <p>
        If you connect a Google or Microsoft account, you confirm you are authorised to do so and remain subject to that
        provider&apos;s terms. You can disconnect an agent at any time in the app or revoke access from the provider.
      </p>
      <p>
        Everyone in a shared hub can see and act on content filed in that hub according to their role. Only invite
        people you trust, and if you add other people&apos;s personal data (such as customers or suppliers), you are
        responsible for having a lawful basis to do so.
      </p>

      <h2>5. Your content</h2>
      <p>
        You own your content. We do not claim ownership of it, we do not sell it, and we do not use it to train AI
        models. You grant us a worldwide, non-exclusive, royalty-free licence to host, store, process and display your
        content solely as needed to operate, secure and improve the Service for you and members of your shared hubs. This
        licence ends when your content is deleted, subject to the retention and backup windows in our Privacy Policy.
      </p>

      <h2>6. Acceptable use</h2>
      <p>You must not:</p>
      <ul>
        <li>use the Service unlawfully or to store or share unlawful, infringing or abusive material;</li>
        <li>access another person&apos;s account or hub without permission, or probe, scan or test the Service&apos;s security;</li>
        <li>interfere with, overload or bypass rate limits, usage caps or access controls;</li>
        <li>reverse engineer or scrape the Service in bulk, except where permitted by law, or upload malware or spam.</li>
      </ul>

      <h2>7. Intellectual property</h2>
      <p>
        The Service, software, design and My Ore / Hopper branding belong to us or our licensors. We grant you a
        personal, non-exclusive, non-transferable, revocable licence to use the app and web app while these Terms apply.
        If you send us feedback or suggestions, we may use them without owing you compensation.
      </p>

      <h2>8. Ending your account</h2>
      <p>
        You can delete your account at any time in the app under <strong>HQ &rarr; Your profile &rarr; Delete account</strong>,
        or by emailing <a href={mail}>{SUPPORT_EMAIL}</a>. We may suspend or end access if you seriously or repeatedly
        breach these Terms, if the law requires, or if we end the beta (with reasonable notice where possible).
      </p>

      <h2>9. App Store terms</h2>
      <p>
        If you download My Ore from the Apple App Store (including via TestFlight), you and we acknowledge that these
        Terms are between you and us only, not Apple. Apple has no obligation to provide maintenance or support for the
        app and, to the extent allowed by law, has no warranty obligation for it. Apple is not responsible for product
        liability, legal compliance or intellectual property claims relating to the app. Apple and its subsidiaries are
        third-party beneficiaries of these Terms and may enforce them against you. Equivalent terms apply for Google
        Play.
      </p>

      <h2>10. Liability</h2>
      <p>
        Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, for fraud
        or fraudulent misrepresentation, or for any statutory consumer rights that cannot be limited by law. Subject to
        that, we are not liable for indirect or consequential loss, loss of profit, revenue or business, or loss of data
        arising from your use of the beta, including missed deadlines, bills or inaccurate AI suggestions.
      </p>

      <h2>11. Changes and governing law</h2>
      <p>
        We may update these Terms from time to time and will give notice in the app or by email before material changes
        take effect. These Terms are governed by the law of England and Wales, and disputes are subject to the courts of
        England and Wales (without affecting mandatory consumer protections where you live in the UK). Questions or legal
        notices: <a href={mail}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalPageShell>
  )
}
