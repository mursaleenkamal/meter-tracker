import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Create an account',
  description: 'Create a Read Meter account to track your meter readings.',
  alternates: null,
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
