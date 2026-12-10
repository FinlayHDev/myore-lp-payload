import type { Metadata } from 'next'

import { PricingPage } from '@/components/pricing/PricingPage'
import { getContent } from '@/lib/content'

export const dynamic = 'force-dynamic'

const siteUrl = process.env.SERVER_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Pricing: My Ore',
  description:
    'My Ore is free for notes. Pro is £9 a month and Business £18, with the paid features free for 14 days when you sign up.',
  alternates: { canonical: '/pricing' },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }], apple: '/apple-touch-icon.png' },
}

export default async function Page() {
  const { footer } = await getContent()
  return <PricingPage tagline={footer.tagline} />
}
