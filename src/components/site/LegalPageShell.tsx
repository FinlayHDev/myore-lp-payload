import type { ReactNode } from 'react'
import Link from 'next/link'

import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome'
import { APP_URL } from '@/lib/plans'

export function LegalPageShell({
  current,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  current: '/privacy' | '/terms' | '/support'
  eyebrow: string
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteHeader cta={{ href: `${APP_URL}/sign-in`, label: 'Open app' }} current={current} tone="paper" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 md:px-8 md:py-16">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-ink-soft uppercase">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-ink-soft">{subtitle}</p>
        <article className="mt-8 border-t border-hairline pt-8 text-[15px] leading-relaxed text-ink-soft [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary [&_h2]:mt-9 [&_h2]:mb-2.5 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-ink [&_li]:mt-1.5 [&_p]:mt-3.5 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </article>
        <nav aria-label="Legal" className="mt-14 flex flex-wrap gap-6 border-t border-hairline pt-6 text-sm">
          <Link href="/privacy" className={current === '/privacy' ? 'font-semibold text-ink' : 'text-ink-soft hover:text-primary'}>
            Privacy policy
          </Link>
          <Link href="/terms" className={current === '/terms' ? 'font-semibold text-ink' : 'text-ink-soft hover:text-primary'}>
            Terms of use
          </Link>
          <Link href="/support" className={current === '/support' ? 'font-semibold text-ink' : 'text-ink-soft hover:text-primary'}>
            Support
          </Link>
        </nav>
      </main>
      <SiteFooter tagline="Built for people who run things." tone="paper" />
    </div>
  )
}
