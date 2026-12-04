'use client'

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { photos, type Photo } from '@/data/photos'

const FIELD_WIDTH = 2400
const FIELD_HEIGHT = 1600
const mod = (value: number, size: number) => ((value % size) + size) % size

export function PhotoCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const position = useRef({ x: 0, y: 0 })
  const velocity = useRef({ x: 0, y: 0 })
  const pointer = useRef({ active: false, startX: 0, startY: 0, lastX: 0, lastY: 0, distance: 0 })
  const [dragged, setDragged] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [selected, setSelected] = useState<Photo | null>(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    let frame = 0
    let lastTime = 0
    const animate = (time: number) => {
      const elapsed = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1
      lastTime = time
      if (!pointer.current.active) {
        position.current.x += velocity.current.x * elapsed
        position.current.y += velocity.current.y * elapsed
        const damping = Math.pow(0.94, elapsed)
        velocity.current.x *= damping
        velocity.current.y *= damping
      }
      const viewportWidth = canvasRef.current?.clientWidth ?? 0
      const viewportHeight = canvasRef.current?.clientHeight ?? 0
      photos.forEach((photo, index) => {
        const node = cardRefs.current[index]
        if (!node) return
        const width = Math.max(FIELD_WIDTH, viewportWidth + 400)
        const height = Math.max(FIELD_HEIGHT, viewportHeight + 400)
        const x = mod(photo.x + position.current.x + 350, width) - 350
        const y = mod(photo.y + position.current.y + 350, height) - 350
        const drift = reducedMotion ? 0 : Math.sin(time / 1800 + index * 1.4) * 3
        node.style.transform = `translate3d(${x}px, ${y + drift}px, 0) rotate(${photo.rotation}deg)`
      })
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [reducedMotion])

  useEffect(() => {
    if (!selected && !aboutOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSelected(null); setAboutOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, aboutOpen])

  const endPointer = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointer.current.active) return
    const wasDrag = pointer.current.distance > 6
    pointer.current.active = false
    setIsDragging(false)
    if (!wasDrag) {
      velocity.current = { x: 0, y: 0 }
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-photo-id]')
      const photo = photos.find((item) => item.id === target?.dataset.photoId)
      if (photo) setSelected(photo)
    }
  }, [])

  return (
    <main className="journal relative h-dvh w-screen select-none overflow-hidden bg-background text-foreground">
      <div
        ref={canvasRef}
        className={`canvas absolute inset-0 touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        aria-label="Photo canvas. Drag to explore or use the arrow keys."
        tabIndex={0}
        onKeyDown={(event) => {
          const directions: Record<string, [number, number]> = { ArrowLeft: [100, 0], ArrowRight: [-100, 0], ArrowUp: [0, 100], ArrowDown: [0, -100] }
          const direction = directions[event.key]
          if (direction) { event.preventDefault(); position.current.x += direction[0]; position.current.y += direction[1]; setDragged(true) }
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          pointer.current = { active: true, startX: event.clientX, startY: event.clientY, lastX: event.clientX, lastY: event.clientY, distance: 0 }
          velocity.current = { x: 0, y: 0 }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const state = pointer.current
          if (!state.active) return
          const dx = event.clientX - state.lastX
          const dy = event.clientY - state.lastY
          state.distance = Math.max(state.distance, Math.hypot(event.clientX - state.startX, event.clientY - state.startY))
          position.current.x += dx
          position.current.y += dy
          velocity.current = { x: dx, y: dy }
          state.lastX = event.clientX
          state.lastY = event.clientY
          if (state.distance > 6) { setDragged(true); setIsDragging(true) }
        }}
        onPointerUp={endPointer}
        onPointerCancel={() => { pointer.current.active = false; velocity.current = { x: 0, y: 0 }; setIsDragging(false) }}
      >
        {photos.map((photo, index) => (
          <div key={photo.id} ref={(node) => { cardRefs.current[index] = node }} className="photo-position absolute left-0 top-0" style={{ width: photo.width, zIndex: (index % 20) + 1 }}>
            <motion.button
              type="button"
              data-photo-id={photo.id}
              className="photo-card group relative block w-full cursor-inherit rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              style={{ aspectRatio: photo.aspectRatio }}
              whileHover={reducedMotion ? undefined : { scale: 1.04 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => { if (event.detail === 0) setSelected(photo) }}
              aria-label={`View ${photo.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.caption} draggable={false} className="h-full w-full rounded-sm object-cover" />
              <span className="photo-label pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap border border-foreground bg-background px-2.5 py-1 text-[13px] text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{photo.title}</span>
            </motion.button>
          </div>
        ))}
      </div>

      <header className="pointer-events-none fixed left-6 top-7 z-30 flex max-w-[320px] flex-col items-start gap-4 sm:left-12 sm:top-12 sm:max-w-[420px]">
        <p className="text-xs text-muted-foreground">Photo journal</p>
        <h1 className="text-balance text-[28px] font-medium leading-[1.14] tracking-[-0.045em] sm:text-[32px]">Views I loved and <span className="text-soft">took back with me</span></h1>
        <button type="button" onClick={() => setAboutOpen(true)} className="pointer-events-auto rounded-full border border-border bg-background px-4 py-1.5 text-[13px] text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">Meet the storyteller</button>
      </header>

      <AnimatePresence>
        {!dragged && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.35 }} className="pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-muted px-3.5 py-1.5 text-[13px] text-muted-foreground">Drag to explore <span aria-hidden="true" className="ml-1">↗</span></motion.div>}
      </AnimatePresence>

      <AnimatePresence>
        {(selected || aboutOpen) && <motion.div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setSelected(null); setAboutOpen(false) }}>
          <motion.section role="dialog" aria-modal="true" aria-labelledby="dialog-title" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="dialog relative flex max-h-[90dvh] w-full max-w-xl flex-col gap-5 overflow-auto rounded-sm bg-background p-5 text-foreground shadow-xl sm:p-7" onClick={(event) => event.stopPropagation()}>
            <button type="button" autoFocus onClick={() => { setSelected(null); setAboutOpen(false) }} className="absolute right-5 top-4 z-10 rounded-full bg-background px-2.5 py-1 text-xl leading-none text-foreground" aria-label="Close dialog">×</button>
            {selected ? <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.src} alt={selected.caption} className="max-h-[60dvh] w-full rounded-sm object-contain" />
              <div className="flex items-end justify-between gap-6"><div className="flex flex-col gap-1"><h2 id="dialog-title" className="text-xl font-medium tracking-tight">{selected.title}</h2><p className="text-sm leading-relaxed text-muted-foreground">{selected.caption}</p></div>{selected.year && <span className="text-sm text-muted-foreground">{selected.year}</span>}</div>
            </> : <div className="flex flex-col gap-4 py-8"><p className="text-xs text-muted-foreground">A little introduction</p><h2 id="dialog-title" className="text-3xl font-medium tracking-tight">Hello, fellow wanderer.</h2><p className="max-w-md text-sm leading-relaxed text-muted-foreground">This is a little collection of places, passing moments, and views worth holding on to. Take your time and look around.</p></div>}
          </motion.section>
        </motion.div>}
      </AnimatePresence>
    </main>
  )
}
