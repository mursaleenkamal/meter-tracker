import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Recover your password',
  description: 'Request a password reset for your Read Meter account.',
  alternates: null,
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
