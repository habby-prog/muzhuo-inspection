import type { Metadata } from 'next'
import { pageMetadata } from '../lib/meta'
import { SITE_URL } from '../lib/site'
import { CALC_FAQS } from './faqs'

export const metadata: Metadata = pageMetadata(
  '/aql-calculator',
  'AQL Calculator: Free ANSI/ASQ Z1.4 Sample Size Table',
  'Free AQL calculator for quality inspections: enter lot size and inspection level to get the sample size, acceptance (Ac) and rejection (Re) numbers from the ANSI/ASQ Z1.4 (ISO 2859-1) tables.',
)

export default function AqlCalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pageUrl = SITE_URL + '/aql-calculator'
  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'AQL Calculator (ANSI/ASQ Z1.4)',
    url: pageUrl,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    description:
      'Free calculator that returns the sample size, acceptance number (Ac) and rejection number (Re) from the ANSI/ASQ Z1.4 (ISO 2859-1) single sampling tables for a given lot size, inspection level and AQL.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'MUZHUO Inspection', url: SITE_URL },
  }
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CALC_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'AQL Calculator', item: pageUrl },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {children}
    </>
  )
}
