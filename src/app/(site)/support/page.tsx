import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalPageShell } from '@/components/site/LegalPageShell'
import { SUPPORT_EMAIL } from '@/lib/legal'
import { APP_URL } from '@/lib/plans'

const siteUrl = process.env.SERVER_URL || 'https://myore.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Support · My Ore',
  description: 'Get help with My Ore, send beta feedback, or ask about your account and data.',
  alternates: { canonical: '/support' },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }], apple: '/apple-touch-icon.png' },
}

export default function SupportPage() {
  const subject = encodeURIComponent('My Ore support')
  return (
    <LegalPageShell
      current="/support"
      eyebrow="Help"
      title="Support"
      subtitle="My Ore is in public beta — every report helps."
    >
      <p>
        Email <a href={`mailto:${SUPPORT_EMAIL}?subject=${subject}`}>{SUPPORT_EMAIL}</a> with what you were doing, what
        you expected, and what happened instead. On the phone, <strong>HQ &rarr; Your profile &rarr; Send feedback</strong>{' '}
        prefills your app version and device for you.
      </p>
      <p>Please don&apos;t paste passwords, login codes or private note contents into an email.</p>

      <h2>Common questions</h2>
      <p>
        <strong>I didn&apos;t get the confirmation email.</strong> Check spam, then request another from Profile in the
        app or Settings on the web. Links expire after an hour.
      </p>
      <p>
        <strong>I forgot my password.</strong> Reset it on the web app at{' '}
        <a href={`${APP_URL}/forgot-password`}>dash.myore.app/forgot-password</a>.
      </p>
      <p>
        <strong>Sorting or suggestions stopped working.</strong> AI features have a daily limit during the beta.
        Anything you capture is kept and sorted once the limit resets at midnight UTC.
      </p>
      <p>
        <strong>How do I delete my account?</strong> In the app, open <strong>HQ &rarr; Your profile &rarr; Delete account</strong>.
        See our <Link href="/privacy">privacy policy</Link> for everything that erases.
      </p>
      <p>
        <strong>How do I get a copy of my data?</strong> Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>{' '}
        and we will prepare an export within one month.
      </p>
    </LegalPageShell>
  )
}
