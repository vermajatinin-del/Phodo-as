'use client'

import { motion } from 'framer-motion'
import type { Photo } from '@/data/photos'

export type PrintTarget = { x: number; y: number; width: number; rotation: number }
export type LoaderStage = 'checking' | 'loading' | 'dispersing' | 'done'

const pile = [
  { x: -115, y: -45, rotation: -6 },
  { x: 104, y: 30, rotation: 5 },
  { x: -52, y: 75, rotation: -3 },
  { x: 58, y: -78, rotation: 4 },
  { x: -105, y: 52, rotation: 5 },
  { x: 100, y: -47, rotation: -4 },
  { x: -18, y: -35, rotation: 3 },
  { x: 27, y: 37, rotation: -2 },
]

const entrances = [
  [-1, 0], [1, 0], [0, 1], [0, -1],
  [-1, -1], [1, 1], [1, -1], [-1, 1],
]
const ease = [0.22, 1, 0.36, 1] as const

export function DarkroomLoader({
  stage,
  prints,
  targets,
  viewport,
  reducedMotion,
}: {
  stage: LoaderStage
  prints: Photo[]
  targets: Record<string, PrintTarget>
  viewport: { width: number; height: number }
  reducedMotion: boolean | null
}) {
  if (stage === 'done') return null

  const spread = Math.min(1, viewport.width / 700)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" role="status" aria-live="polite" aria-label="Loading frames">
      <motion.div
        className="absolute inset-0 bg-background"
        initial={false}
        animate={{ opacity: stage === 'dispersing' ? 0 : 1 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.65, ease }}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {prints.map((photo, index) => {
          const width = Math.min(photo.width * 0.72, viewport.width * 0.38, 190)
          const target = targets[photo.id]
          const settled = pile[index]
          const direction = entrances[index]
          const dispersing = stage === 'dispersing' && target
          return (
            <motion.img
              key={photo.id}
              src={photo.src}
              alt=""
              draggable={false}
              className="absolute rounded-[4px] shadow-[0_14px_34px_rgba(0,0,0,0.10)]"
              style={{ width }}
              initial={reducedMotion ? { opacity: 1 } : {
                opacity: 0,
                x: direction[0] * (viewport.width / 2 + 240),
                y: direction[1] * (viewport.height / 2 + 240),
                rotate: settled.rotation,
              }}
              animate={dispersing ? (reducedMotion ? { opacity: 0 } : {
                x: target.x - viewport.width / 2,
                y: target.y - viewport.height / 2,
                rotate: target.rotation,
                scale: target.width / width,
                opacity: 1,
              }) : {
                x: settled.x * spread,
                y: settled.y * spread,
                rotate: settled.rotation,
                scale: 1,
                opacity: 1,
              }}
              transition={stage === 'dispersing'
                ? { duration: reducedMotion ? 0.15 : 0.9, ease }
                : { duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : index * 0.07, ease }}
            />
          )
        })}
      </div>
      <motion.span
        aria-hidden="true"
        className="absolute bottom-10 text-xs text-loader-muted"
        initial={false}
        animate={{ opacity: stage === 'dispersing' ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        Loading frames
      </motion.span>
    </div>
  )
}
