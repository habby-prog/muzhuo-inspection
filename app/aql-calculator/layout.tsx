import type { Metadata } from 'next'
import { pageMetadata } from '../lib/meta'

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
  return children
}
