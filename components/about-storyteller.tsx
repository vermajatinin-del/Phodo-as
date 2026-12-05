'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { BrandIcon, type BrandName } from './BrandIcons'

const socialLinks: { name: BrandName; label: string; href: string }[] = [
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jatin-verma-9a022a280/' },
  { name: 'x', label: 'X', href: 'https://x.com/Chari26zd' },
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/charizatelier/' },
  { name: 'github', label: 'GitHub', href: 'https://github.com/vermajatinin-del' },
]
const otherLinks: { name: BrandName; label: string; href: string }[] = [
  { name: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/playlist/30wRT3RN2mQX0g37zxGBVn?si=c91c543b43dd4dc9' },
  { name: 'duolingo', label: 'Duolingo', href: 'https://www.duolingo.com/profile/jatinverma26' },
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
  return <main className="min-h-dvh bg-background font-sans text-foreground">
    <div className="mx-auto max-w-[1120px] px-6 pb-20 pt-8 sm:pt-12">
      <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-[13px] text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"><ArrowLeft size={15} aria-hidden="true" /> Back to Photo Journal</Link>
      <div className="grid grid-cols-1 items-start gap-8 pt-12 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-12 md:gap-y-0 md:pt-16">
        <div className="group relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-2xl bg-muted md:col-span-5 md:row-start-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Me-ZU7YWkP5C1D3tYvT5x12kyY06wBtOn.jpg" alt="Jatin Verma leaning against a wall" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1">
          <h1 className="text-balance text-[32px] font-bold tracking-tight">Jatin Verma</h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed">I&apos;m a UX, Product, and Visual Designer bridging the gap between the world and humans to craft better experiences with 1 year of experience working with B2B firm and conveying clear messaging through visuals.</p>
          <section className="mt-8 md:order-2"><h2 className="mb-3 text-[13px] font-normal text-muted-foreground">Skills</h2><ul className="flex flex-wrap gap-2">{skills.map((skill) => <li key={skill} className="rounded-full bg-muted px-3.5 py-1.5 text-[13px] text-foreground">{skill}</li>)}</ul></section>
          <section className="mt-8 md:order-1"><h2 className="mb-2 text-[13px] font-normal text-muted-foreground">Story behind becoming a shutterbug</h2><p className="text-[15px] leading-relaxed text-muted-foreground">I used to turn my father down whenever he offered to buy me a new phone. When I finally felt to accept it. He bought me my first brand new smartphone a lower mid-segment smartphone. For a creative enthusiast like me, that single lens became a doorway to explore my cinematic eye and feed a growing passion for filmmaking.</p></section>
          <section className="mt-8 md:order-3"><h2 className="mb-4 text-[13px] font-normal text-muted-foreground">Tool stack</h2><ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">{tools.map((tool) => <li key={tool.name} className="flex items-center gap-3 text-[15px]"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground"><BrandIcon name={tool.name} className={tool.name === 'photoshop' || tool.name === 'illustrator' ? 'h-9 w-9' : 'h-5 w-5'} /></span>{tool.label}</li>)}</ul></section>
        </div>
        <div className="border-t border-border/70 pt-6 md:col-span-5 md:col-start-1 md:row-start-2 md:mt-6 md:border-t-0 md:pt-0">
          <div className="flex flex-wrap items-center gap-3">
            <a href="mailto:hello@jatindesign.com" className="mr-auto inline-flex items-center gap-1 text-[28px] font-medium tracking-tight hover:text-muted-foreground">Contact <ArrowUpRight size={22} aria-hidden="true" /></a>
            <div className="flex items-center gap-1">{socialLinks.map((link) => <SocialLink key={link.name} {...link} />)}</div>
          </div>
          <div className="mt-5"><p className="mb-2 text-[13px] text-muted-foreground">Else you can find me</p><div className="-ml-2 flex items-center gap-2">{otherLinks.map((link) => <SocialLink key={link.name} {...link} />)}</div></div>
        </div>
      </div>
    </div>
  </main>
}
