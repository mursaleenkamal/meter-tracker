import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Guest Meter Tracker',
  description: 'Track meter readings and electricity usage on this device without signing in.',
  alternates: { canonical: '/guest' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
