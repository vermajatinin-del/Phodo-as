import type { Metadata } from 'next'
import { AboutStoryteller } from '@/components/about-storyteller'

export const metadata: Metadata = {
  title: 'Meet the Storyteller | Jatin Verma',
  description: 'Meet Jatin Verma, the designer and photographer behind the photo journal.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return <AboutStoryteller />
}
