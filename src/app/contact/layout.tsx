import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Read Meter',
  description: 'Ask about a meter reading, report a calculator issue or send feedback to the Read Meter team.',
  alternates: { canonical: '/contact' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
