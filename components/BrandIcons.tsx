import { siX, siInstagram, siGithub, siSpotify, siDuolingo, siChessdotcom, siFigma, siClaude } from 'simple-icons'

const marks = {
  x: siX.path,
  instagram: siInstagram.path,
  github: siGithub.path,
  spotify: siSpotify.path,
  duolingo: siDuolingo.path,
  chess: siChessdotcom.path,
  figma: siFigma.path,
  claude: siClaude.path,
  chatgpt: 'M22.282 9.821a5.985 5.985 0 0 0-.515-4.91 6.06 6.06 0 0 0-6.525-2.905 5.985 5.985 0 0 0-4.503-2.01 6.06 6.06 0 0 0-5.77 4.25 5.985 5.985 0 0 0-3.94 2.963 6.06 6.06 0 0 0 .742 7.1 5.985 5.985 0 0 0 .515 4.91 6.06 6.06 0 0 0 6.525 2.905 5.985 5.985 0 0 0 4.503 2.01 6.06 6.06 0 0 0 5.77-4.25 5.985 5.985 0 0 0 3.94-2.963 6.06 6.06 0 0 0-.742-7.1ZM12.314 22.55a4.48 4.48 0 0 1-2.872-1.043l.142-.08 4.75-2.742a.75.75 0 0 0 .375-.65v-6.694l2.008 1.16a.07.07 0 0 1 .039.059v5.57a4.424 4.424 0 0 1-4.442 4.42Zm-8.63-4.06a4.49 4.49 0 0 1-.533-3.01l.143.084 4.75 2.742a.75.75 0 0 0 .75 0l5.798-3.347v2.32a.07.07 0 0 1-.032.064l-4.824 2.785a4.425 4.425 0 0 1-6.052-1.638ZM2.43 7.938a4.49 4.49 0 0 1 2.341-1.967v5.65a.75.75 0 0 0 .375.649l5.798 3.347-2.009 1.16a.07.07 0 0 1-.071.004L4.04 13.996a4.425 4.425 0 0 1-1.61-6.058ZM18.64 11.73l-5.798-3.347 2.009-1.16a.07.07 0 0 1 .071-.004l4.824 2.785a4.425 4.425 0 0 1-.731 8.025v-5.65a.75.75 0 0 0-.375-.649Zm1.996-3.21-.143-.084-4.75-2.742a.75.75 0 0 0-.75 0l-5.798 3.347v-2.32a.07.07 0 0 1 .032-.064l4.824-2.785a4.425 4.425 0 0 1 6.585 4.648Zm-11.56 4.14-2.008-1.16a.07.07 0 0 1-.039-.059V5.87a4.425 4.425 0 0 1 7.314-3.377l-.142.08-4.75 2.742a.75.75 0 0 0-.375.65v6.695Zm1.122-2.447 2.584-1.492 2.584 1.492v2.983l-2.584 1.492-2.584-1.492v-2.983Z',
} as const

export type BrandName = keyof typeof marks | 'linkedin' | 'photoshop' | 'illustrator'

export function BrandIcon({ name, className = 'h-5 w-5' }: { name: BrandName; className?: string }) {
  if (name === 'photoshop' || name === 'illustrator') {
    return <svg viewBox="0 0 36 36" className={className} aria-hidden="true"><rect width="36" height="36" rx="7" fill="currentColor" /><text x="18" y="24" textAnchor="middle" fill="var(--background)" fontSize="16" fontWeight="600" fontFamily="sans-serif">{name === 'photoshop' ? 'Ps' : 'Ai'}</text></svg>
  }
  if (name === 'linkedin') {
    return <svg viewBox="0 0 256 256" className={className} aria-hidden="true" fill="currentColor"><path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" /></svg>
  }
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor"><path d={marks[name]} /></svg>
}
