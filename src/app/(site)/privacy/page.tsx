import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalPageShell } from '@/components/site/LegalPageShell'
import { ICO_REGISTRATION, LEGAL_EFFECTIVE_DATE, MINIMUM_AGE, OPERATOR, SUPPORT_EMAIL } from '@/lib/legal'

const siteUrl = process.env.SERVER_URL || 'https://myore.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Privacy Policy · My Ore',
  description: 'What personal data My Ore collects, how it is encrypted and processed, and your rights under UK GDPR.',
  alternates: { canonical: '/privacy' },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }], apple: '/apple-touch-icon.png' },
}

export default function PrivacyPage() {
  const mail = `mailto:${SUPPORT_EMAIL}`
  return (
    <LegalPageShell
      current="/privacy"
      eyebrow="Legal"
      title="Privacy policy"
      subtitle={`Effective ${LEGAL_EFFECTIVE_DATE} · My Ore is in public beta.`}
    >
      <h2>1. Who we are</h2>
      <p>
        My Ore is operated by {OPERATOR} (&ldquo;My Ore&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), who is the data
        controller for the personal data described in this policy. It covers the My Ore mobile app, the web app at{' '}
        <code>dash.myore.app</code>, and the website at <code>myore.app</code> (together, the &ldquo;Service&rdquo;).
        {ICO_REGISTRATION ? ` Registered with the UK Information Commissioner's Office (${ICO_REGISTRATION}).` : ''}{' '}
        For anything about your data or privacy rights, email <a href={mail}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li>
          <strong>Account data:</strong> your name, email address, a salted Argon2id hash of your password (never your
          password itself), whether your email is verified, your time zone, passkeys, two-step verification settings,
          and the sign-in provider you used (Apple, Google or Microsoft).
        </li>
        <li>
          <strong>Content you create:</strong> notes you write, photos and scans of receipts, invoices and letters, text
          read from those pages on your phone, and files you attach.
        </li>
        <li>
          <strong>What My Ore derives from your content:</strong> drafts, titles, due dates, amounts, merchants or
          senders, urgency, threads, bills, obligations, daily plans, and non-content suggestion outcome logs
          (categories, scores and whether a suggestion was accepted, edited or dismissed).
        </li>
        <li>
          <strong>Hubs and sharing:</strong> hub names, members and roles, and the email address of anyone you invite to
          a shared hub.
        </li>
        <li>
          <strong>Connected email and calendar (optional):</strong> if you connect Google or Microsoft, we store
          encrypted access and refresh tokens, the connected address and a sync cursor. For email, we record only
          message IDs, received times and whether a message led to a task; for calendar events, we keep titles and times
          (not descriptions or attendee lists).
        </li>
        <li>
          <strong>Sessions and devices:</strong> device type, browser/user-agent and IP address of active sessions (so
          you can view and sign out of them), your push notification token if enabled, and a local offline copy on your
          phone.
        </li>
        <li>
          <strong>Usage analytics and crash reports:</strong> privacy-minimal product events (such as screen views and
          feature counts) tied to an internal account ID, AI usage counters, and scrubbed crash reports (error type and
          stack trace only, never error messages or note text). Session recording is off.
        </li>
        <li>
          <strong>Website waitlist:</strong> if you join the waitlist on <code>myore.app</code>, we collect your email
          address and the time you signed up.
        </li>
      </ul>
      <p>
        We do not collect your precise location, contacts or microphone data. Camera and photo library access are
        requested only when you choose to scan or attach a document.
      </p>

      <h2>3. AI processing</h2>
      <ul>
        <li>
          <strong>On your device:</strong> your phone runs a small local sentence-embedding model and on-device text
          recognition (OCR) to read scans and suggest hubs without sending content to an external AI provider.
        </li>
        <li>
          <strong>On our servers (OpenAI):</strong> to read a note, scan or connected email excerpt and suggest a title,
          date, amount, urgency or next action, we send only the relevant text (or page image when on-device OCR is
          weak) to the OpenAI API with an internal ID — not your name or email address. Under OpenAI&apos;s API business
          terms, API data is not used to train their models by default. Analytics wraps these calls in privacy mode so
          prompts and replies are never recorded.
        </li>
      </ul>

      <h2>4. Connected Google and Microsoft accounts</h2>
      <p>
        Connecting an email or calendar agent is optional and can be disconnected at any time in the app or revoked from
        your Google or Microsoft account settings, which deletes the stored tokens. Our use and transfer of information
        received from Google APIs adheres to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. We do not use connected account data for advertising or sell it.
      </p>

      <h2>5. How we protect your data</h2>
      <p>
        All connections use TLS. Note bodies, scanned document text, scanned images on disk and connected-account tokens
        are encrypted at rest with AES-256-GCM using a key unique to your account. That key is wrapped by a master key
        held in Microsoft Azure Key Vault (UK South). Some structured fields — titles, dates, amounts and categories —
        are stored without per-account encryption so they can be sorted and searched, though they remain encrypted at
        rest by our database provider. Deleting your account destroys your encryption key, making encrypted copies
        (including in backups) unreadable.
      </p>

      <h2>6. Who processes your data for us</h2>
      <p>We share data only with the service providers needed to run My Ore, or with members of hubs you choose to share:</p>
      <ul>
        <li><strong>OpenAI</strong> (United States) — AI reading and suggestions for notes, scans and email excerpts.</li>
        <li><strong>Supabase</strong> — managed PostgreSQL database hosting.</li>
        <li><strong>Microsoft Azure Key Vault</strong> (UK South) — holds the master encryption key (not your notes).</li>
        <li><strong>Our VPS host and Cloudflare</strong> — run the API, web app and website, protect traffic, and store encrypted scan files.</li>
        <li><strong>Resend</strong> (United States) — sends sign-in codes, verification, password reset and hub invitation emails.</li>
        <li><strong>PostHog</strong> (EU region, eu.i.posthog.com) — privacy-minimal product analytics and scrubbed crash reports.</li>
        <li><strong>Expo</strong> (United States) — delivers push notifications to your phone.</li>
        <li><strong>Apple, Google and Microsoft</strong> — if you sign in with them or connect your email or calendar.</li>
      </ul>
      <p>
        Where a provider processes data outside the UK, transfers rely on UK adequacy regulations, the UK–US Data Bridge,
        or the UK International Data Transfer Agreement / Addendum to the EU Standard Contractual Clauses.
      </p>

      <h2>7. Lawful bases (UK GDPR)</h2>
      <ul>
        <li><strong>Contract:</strong> running your account, syncing notes and hubs, AI reading, and sending service emails.</li>
        <li><strong>Consent:</strong> optional connected email/calendar agents, push notifications, waitlist updates, and any sensitive/special-category data contained in documents you choose to scan.</li>
        <li><strong>Legitimate interests:</strong> keeping the service secure, preventing abuse, capping AI spend, and privacy-minimal analytics and crash reporting.</li>
        <li><strong>Legal obligation:</strong> complying with applicable law.</li>
      </ul>
      <p>
        We do not sell your personal data, use it for advertising, or make solely automated decisions with legal or
        similarly significant effects.
      </p>

      <h2>8. How long we keep data</h2>
      <ul>
        <li>
          <strong>Account and content:</strong> kept while your account is open. Items you delete are removed from your
          devices straight away and permanently purged from our database after 90 days.
        </li>
        <li>
          <strong>Operational logs:</strong> finished AI processing jobs are kept for 7 days; notification logs and sync
          receipts for 30 days.
        </li>
        <li>
          <strong>Account deletion:</strong> when you delete your account (in the app under HQ &rarr; Your profile
          &rarr; Delete account), your data, scanned files and connected-account tokens are erased immediately,
          Google/Microsoft access is revoked, your encryption key is destroyed, and your PostHog analytics history is
          deleted.
        </li>
        <li>
          <strong>Backups and waitlist:</strong> rolling backups expire automatically and are used only for disaster
          recovery. Waitlist emails are kept until you unsubscribe or request removal.
        </li>
      </ul>

      <h2>9. Business use, shared hubs and cookies</h2>
      <p>
        If you use My Ore for business or add other people&apos;s personal data (such as customers or suppliers), you are
        responsible for having a lawful basis to do so. Everyone in a shared hub can see what is filed in that hub.
      </p>
      <p>
        The <code>myore.app</code> marketing website sets no advertising or tracking cookies. The web app at{' '}
        <code>dash.myore.app</code> uses strictly necessary cookies to keep you signed in. Mobile apps do not use
        browser cookies and instead use secure local storage for your session and offline cache.
      </p>

      <h2>10. Your rights</h2>
      <p>
        Under UK data protection law you can request access to, correction of, deletion of, or a portable copy of your
        data, object to or restrict certain processing, and withdraw consent at any time. To exercise any right
        (including requesting a data export during the beta), email <a href={mail}>{SUPPORT_EMAIL}</a> and we will
        respond within one month. You can also delete your account yourself in the app at any time.
      </p>
      <p>
        If you are unhappy with how we handle your data, please contact us first. You also have the right to complain to
        the UK Information Commissioner&apos;s Office (ICO) at{' '}
        <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a> (0303 123 1113).
      </p>

      <h2>11. Children and changes</h2>
      <p>
        My Ore is not intended for anyone under {MINIMUM_AGE}, and we do not knowingly collect their data. If we make
        material changes to this policy, we will notify you in the app or by email before they take effect. See also our{' '}
        <Link href="/terms">terms of use</Link>.
      </p>
    </LegalPageShell>
  )
}
