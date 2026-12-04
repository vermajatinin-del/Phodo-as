import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const _geistSans = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://v0-phodo.vercel.app'),
  title: 'Jatin Verma — Photo Journal | Views I loved and took back with me',
  description: 'An interactive spatial photography journal and visual story collection by Jatin Verma, UI/UX, Product, and Visual Designer.',
  keywords: ['Jatin Verma', 'Photo Journal', 'Photography Portfolio', 'UI/UX Designer', 'Product Designer', 'Visual Designer', 'Interactive Gallery'],
  authors: [{ name: 'Jatin Verma', url: 'https://www.linkedin.com/in/jatin-verma-9a022a280/' }],
  creator: 'Jatin Verma',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://v0-phodo.vercel.app' },
  openGraph: {
    title: 'Jatin Verma — Photo Journal | Views I loved and took back with me',
    description: 'Drag, scroll, and explore an infinite canvas of photographs and stories by Jatin Verma.',
    url: 'https://v0-phodo.vercel.app',
    siteName: 'Jatin Verma — Photo Journal',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@Chari26zd',
    title: 'Jatin Verma — Photo Journal',
    description: 'Views I loved and took back with me — an interactive spatial photography journal by Jatin Verma.',
    images: ['/opengraph-image'],
  },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className="font-sans antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
