'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Camera } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandIcon, type BrandName } from './BrandIcons'

const socialLinks: { name: BrandName; label: string; href: string }[] = [
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jatin-verma-9a022a280/' },
  { name: 'x', label: 'X', href: 'https://x.com/Chari26zd' },
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/charizatelier/' },
  { name: 'github', label: 'GitHub', href: 'https://github.com/vermajatinin-del' },
]
const otherLinks: { name: BrandName; label: string; href: string }[] = [
  { name: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/playlist/30wRT3RN2mQX0g37zxGBVn?si=c91c543b43dd4dc9' },
  { name: 'duolingo', label: 'Duolingo', href: 'https://www.duolingo.com/profile/jatinverma' },
  { name: 'chess', label: 'Chess.com', href: 'https://www.chess.com/member/chari2604' },
]
const skills = ['UX Research', 'Wireframing', 'Information Architecture', 'User Interface Design', 'Visual Design', 'Design Thinking']
const tools: { name: BrandName; label: string }[] = [
  { name: 'photoshop', label: 'Photoshop' }, { name: 'illustrator', label: 'Illustrator' },
  { name: 'figma', label: 'Figma' }, { name: 'chatgpt', label: 'ChatGPT' }, { name: 'claude', label: 'Claude' },
]

function SocialLink({ name, label, href }: { name: BrandName; label: string; href: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} title={label} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"><BrandIcon name={name} className="h-[19px] w-[19px]" /></a>
}

export function AboutStoryteller() {
  const [portrait, setPortrait] = useState<string | null>(null)
  useEffect(() => () => { if (portrait) URL.revokeObjectURL(portrait) }, [portrait])

  return <main className="min-h-dvh bg-background font-sans text-foreground">
    <div className="mx-auto max-w-[1120px] px-6 pb-20 pt-8 sm:pt-12">
      <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-[13px] text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"><ArrowLeft size={15} aria-hidden="true" /> Back to Photo Journal</Link>
      <div className="grid grid-cols-1 items-start gap-12 pt-12 md:grid-cols-12 md:gap-12 md:pt-16">
        <div className="md:col-span-5">
          <div className="group relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-2xl bg-muted">
            {portrait ? <img src={portrait} alt="Your selected portrait" className="h-full w-full object-cover" /> : <div className="flex flex-col items-center gap-3 px-6 text-center text-muted-foreground"><Camera size={28} strokeWidth={1.3} aria-hidden="true" /><span className="text-sm">A portrait goes here</span></div>}
            <label className="absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-[13px] text-foreground shadow-sm transition-opacity hover:bg-muted focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-foreground"><Camera size={15} aria-hidden="true" /> {portrait ? 'Change portrait' : 'Add portrait'}<input type="file" accept="image/*" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) setPortrait(URL.createObjectURL(file)); event.target.value = '' }} /></label>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Portrait previews in this browser until you leave this page.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="mailto:hello@jatindesign.com" className="mr-auto inline-flex items-center gap-1 text-[28px] font-medium tracking-tight hover:text-muted-foreground">Contact <ArrowUpRight size={22} aria-hidden="true" /></a>
            <div className="flex items-center gap-1">{socialLinks.map((link) => <SocialLink key={link.name} {...link} />)}</div>
          </div>
          <div className="mt-5"><p className="mb-2 text-[13px] text-muted-foreground">Else you can find me</p><div className="-ml-2 flex items-center gap-2">{otherLinks.map((link) => <SocialLink key={link.name} {...link} />)}</div></div>
        </div>
        <div className="md:col-span-7">
          <h1 className="text-balance text-[32px] font-bold tracking-tight">Jatin Verma</h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed">I&apos;m a UX, Product, and Visual Designer bridging the gap between the world and humans to craft better experiences—with 1 year of experience working with B2B firms and conveying clear messaging through visuals.</p>
          <section className="mt-8"><h2 className="mb-2 text-[13px] font-normal text-muted-foreground">Story behind becoming a shutterbug</h2><p className="text-[15px] leading-relaxed text-muted-foreground">After years of waiting and delays, my father finally handed me my first brand-new phone—a lower mid-segment smartphone. For a creative enthusiast like me, that single lens became a doorway to explore my cinematic eye and feed a growing passion for filmmaking.</p></section>
          <section className="mt-8"><h2 className="mb-3 text-[13px] font-normal text-muted-foreground">Skills</h2><ul className="flex flex-wrap gap-2">{skills.map((skill) => <li key={skill} className="rounded-full bg-muted px-3.5 py-1.5 text-[13px] text-foreground">{skill}</li>)}</ul></section>
          <section className="mt-8"><h2 className="mb-4 text-[13px] font-normal text-muted-foreground">Daily tool stack</h2><ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">{tools.map((tool) => <li key={tool.name} className="flex items-center gap-3 text-[15px]"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground"><BrandIcon name={tool.name} className={tool.name === 'photoshop' || tool.name === 'illustrator' ? 'h-9 w-9' : 'h-5 w-5'} /></span>{tool.label}</li>)}</ul></section>
        </div>
      </div>
    </div>
  </main>
}
