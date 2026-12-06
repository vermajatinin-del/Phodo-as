'use client'

import { motion, AnimatePresence, animate, useMotionValue, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { photos, type Photo } from '@/data/photos'
import Link from 'next/link'
import { VisitorCounter } from './visitor-counter'
import { DarkroomLoader, type LoaderStage, type PrintTarget } from './darkroom-loader'

const FIELD_WIDTH = 3000
const FIELD_HEIGHT = 2400
const GRID_COLUMNS = 8
const GRID_ROWS = 6
const MIN_GLANCE_SCALE = 0.42
const mod = (value: number, size: number) => ((value % size) + size) % size

const layout = photos.map((photo, index) => {
  const cell = (index * 17) % (GRID_COLUMNS * GRID_ROWS - 1) + 1
  const column = cell % GRID_COLUMNS
  const row = Math.floor(cell / GRID_COLUMNS)
  const [aspectWidth, aspectHeight] = photo.aspectRatio.split('/').map(Number)
  const height = photo.width * aspectHeight / aspectWidth
  const jitterX = ((index * 19) % 11) - 5
  const jitterY = ((index * 23) % 11) - 5

  return {
    x: (column + 0.5) * FIELD_WIDTH / GRID_COLUMNS - photo.width / 2 + jitterX,
    y: (row + 0.5) * FIELD_HEIGHT / GRID_ROWS - height / 2 + jitterY,
  }
})

export function PhotoCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)
  const canvasScale = useMotionValue(1)
  const spring = useRef<{ stop: () => void } | null>(null)
  const pinch = useRef({ points: new Map<number, { x: number; y: number }>(), active: false, locked: false, distance: 0, startScale: 1, origin: { x: 0, y: 0 }, lastMidpoint: { x: 0, y: 0 } })
  const [tiles, setTiles] = useState<{ width: number; height: number; columns: number; rows: number } | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const position = useRef({ x: 0, y: 0 })
  const velocity = useRef({ x: 0, y: 0 })
  const pointer = useRef({ active: false, pointerId: -1, startX: 0, startY: 0, lastX: 0, lastY: 0, distance: 0, threshold: 6, photoId: null as string | null, continuedPinch: false })
  const [dragged, setDragged] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [selected, setSelected] = useState<Photo | null>(null)
  const reducedMotion = useReducedMotion()
  const [loaderStage, setLoaderStage] = useState<LoaderStage>('checking')
  const [loaderPrints, setLoaderPrints] = useState<Photo[]>([])
  const [loaderTargets, setLoaderTargets] = useState<Record<string, PrintTarget>>({})
  const [loaderViewport, setLoaderViewport] = useState({ width: 0, height: 0 })
  const loaderStageRef = useRef(loaderStage)
  loaderStageRef.current = loaderStage

  useEffect(() => {
    const sessionKey = 'photo-journal-darkroom-seen'
    try {
      if (sessionStorage.getItem(sessionKey) === '1') {
        setLoaderStage('done')
        return
      }
    } catch {}

    let cancelled = false
    const timers: number[] = []
    const viewport = { width: window.innerWidth, height: window.innerHeight }
    const fieldWidth = Math.max(FIELD_WIDTH, viewport.width + 400)
    const fieldHeight = Math.max(FIELD_HEIGHT, viewport.height + 400)
    const chosen = photos.map((photo, index) => {
      const [aspectWidth, aspectHeight] = photo.aspectRatio.split('/').map(Number)
      const x = mod(layout[index].x + 350, fieldWidth) - 350 + photo.width / 2
      const y = mod(layout[index].y + 350, fieldHeight) - 350 + photo.width * aspectHeight / aspectWidth / 2
      return { photo, distance: Math.hypot(x - viewport.width / 2, y - viewport.height / 2) }
    }).sort((a, b) => a.distance - b.distance).slice(0, 8).map(({ photo }) => photo)

    setLoaderViewport(viewport)
    setLoaderPrints(chosen)
    setLoaderStage('loading')

    const imageRequests: HTMLImageElement[] = []
    const loaded = Promise.all(photos.map((photo) => new Promise<void>((resolve) => {
      const image = new Image()
      imageRequests.push(image)
      image.onload = () => resolve()
      image.onerror = () => resolve()
      image.src = photo.src
    })))
    const minimum = new Promise<void>((resolve) => { timers.push(window.setTimeout(resolve, 1400)) })
    const timeout = new Promise<void>((resolve) => { timers.push(window.setTimeout(resolve, 15000)) })

    Promise.all([Promise.race([loaded, timeout]), minimum]).then(() => {
      if (cancelled) return
      const currentViewport = { width: window.innerWidth, height: window.innerHeight }
      const targets: Record<string, PrintTarget> = {}
      chosen.forEach((photo) => {
        const index = photos.indexOf(photo)
        const bounds = cardRefs.current[index]?.getBoundingClientRect()
        if (bounds) targets[photo.id] = {
          x: bounds.left + bounds.width / 2,
          y: bounds.top + bounds.height / 2,
          width: photo.width,
          rotation: photo.rotation,
        }
      })
      setLoaderViewport(currentViewport)
      setLoaderTargets(targets)
      setLoaderStage('dispersing')
      timers.push(window.setTimeout(() => {
        if (cancelled) return
        try { sessionStorage.setItem(sessionKey, '1') } catch {}
        setLoaderStage('done')
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 900))
    })

    return () => {
      cancelled = true
      timers.forEach(window.clearTimeout)
      imageRequests.forEach((image) => { image.onload = null; image.onerror = null })
    }
  }, [])

  useEffect(() => {
    let frame = 0
    let lastTime = 0
    const animate = (time: number) => {
      const elapsed = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1
      lastTime = time
      if (!pointer.current.active && !pinch.current.active) {
        position.current.x += velocity.current.x * elapsed
        position.current.y += velocity.current.y * elapsed
        const damping = Math.pow(0.94, elapsed)
        velocity.current.x *= damping
        velocity.current.y *= damping
      }
      const viewportWidth = canvasRef.current?.clientWidth ?? 0
      const viewportHeight = canvasRef.current?.clientHeight ?? 0
      const scale = canvasScale.get()
      const left = pinch.current.origin.x * (1 - 1 / scale) - 350
      const top = pinch.current.origin.y * (1 - 1 / scale) - 350
      photos.forEach((photo, index) => {
        const node = cardRefs.current[index]
        if (!node) return
        const width = Math.max(FIELD_WIDTH, viewportWidth + 400)
        const height = Math.max(FIELD_HEIGHT, viewportHeight + 400)
        const x = mod(layout[index].x + position.current.x - left, width) + left
        const y = mod(layout[index].y + position.current.y - top, height) + top
        const drift = reducedMotion || loaderStageRef.current !== 'done' ? 0 : Math.sin(time / 1800 + index * 1.4) * 3
        node.style.transform = `translate3d(${x}px, ${y + drift}px, 0) rotate(${photo.rotation}deg)`
      })
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [canvasScale, reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? canvas.clientHeight : 1
      const deltaX = (event.shiftKey && event.deltaX === 0 ? event.deltaY : event.deltaX) * unit
      const deltaY = (event.shiftKey && event.deltaX === 0 ? 0 : event.deltaY) * unit
      position.current.x -= deltaX
      position.current.y -= deltaY
      velocity.current = { x: -deltaX * 0.15, y: -deltaY * 0.15 }
      setDragged(true)
    }

    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  const updateOrigin = useCallback((origin: { x: number; y: number }) => {
    const scale = canvasScale.get()
    const previous = pinch.current.origin
    position.current.x += (previous.x - origin.x) * (1 - scale) / scale
    position.current.y += (previous.y - origin.y) * (1 - scale) / scale
    pinch.current.origin = origin
    if (fieldRef.current) fieldRef.current.style.transformOrigin = `${origin.x}px ${origin.y}px`
  }, [canvasScale])

  const releasePinch = useCallback(() => {
    pinch.current.active = false
    spring.current?.stop()
    const canvas = canvasRef.current
    if (canvas) updateOrigin({ x: canvas.clientWidth / 2, y: canvas.clientHeight / 2 })
    if (reducedMotion) {
      canvasScale.set(1)
      setTiles(null)
    } else {
      spring.current = animate(canvasScale, 1, {
        type: 'spring', stiffness: 320, damping: 28, mass: 0.8,
        onComplete: () => setTiles(null),
      })
    }
  }, [canvasScale, reducedMotion, updateOrigin])

  useEffect(() => () => spring.current?.stop(), [])

  const endPointer = useCallback((event: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const gesture = pinch.current
    if (gesture.points.has(event.pointerId)) {
      gesture.points.delete(event.pointerId)
      if (gesture.active && gesture.points.size < 2) releasePinch()
      if (gesture.locked) {
        if (gesture.points.size === 1) {
          const [pointerId, point] = Array.from(gesture.points.entries())[0]
          pointer.current = { active: true, pointerId, startX: point.x, startY: point.y, lastX: point.x, lastY: point.y, distance: 0, threshold: 0, photoId: null, continuedPinch: true }
          velocity.current = { x: 0, y: 0 }
          gesture.locked = false
        } else if (gesture.points.size === 0) {
          gesture.locked = false
        }
        return
      }
    }
    const state = pointer.current
    if (!state.active || state.pointerId !== event.pointerId) return
    const distance = Math.max(state.distance, Math.hypot(event.clientX - state.startX, event.clientY - state.startY))
    const wasDrag = distance > state.threshold
    state.active = false
    setIsDragging(false)
    if (cancelled || state.continuedPinch) velocity.current = { x: 0, y: 0 }
    if (!cancelled && !wasDrag) {
      velocity.current = { x: 0, y: 0 }
      const photo = photos.find((item) => item.id === state.photoId)
      if (photo) setSelected(photo)
    }
  }, [releasePinch])

  return (
    <main className="journal relative h-dvh w-screen select-none overflow-hidden bg-background text-foreground">
      <div
        ref={canvasRef}
        inert={loaderStage !== 'done'}
        className={`canvas absolute inset-0 touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        aria-label="Photo canvas. Drag, scroll, or use the arrow keys to explore."
        tabIndex={0}
        onKeyDown={(event) => {
          const directions: Record<string, [number, number]> = { ArrowLeft: [100, 0], ArrowRight: [-100, 0], ArrowUp: [0, 100], ArrowDown: [0, -100] }
          const direction = directions[event.key]
          if (direction) { event.preventDefault(); position.current.x += direction[0]; position.current.y += direction[1]; setDragged(true) }
        }}
        onPointerDown={(event) => {
          const gesture = pinch.current
          if (event.pointerType === 'touch' && (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches)) {
            gesture.points.set(event.pointerId, { x: event.clientX, y: event.clientY })
            event.currentTarget.setPointerCapture(event.pointerId)
            if (gesture.points.size === 2 && !gesture.locked) {
              const [first, second] = Array.from(gesture.points.values())
              const bounds = event.currentTarget.getBoundingClientRect()
              gesture.lastMidpoint = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 }
              updateOrigin({ x: gesture.lastMidpoint.x - bounds.left, y: gesture.lastMidpoint.y - bounds.top })
              gesture.distance = Math.max(1, Math.hypot(second.x - first.x, second.y - first.y))
              gesture.startScale = canvasScale.get()
              gesture.active = true
              gesture.locked = true
              pointer.current.active = false
              velocity.current = { x: 0, y: 0 }
              setIsDragging(false)
              setDragged(true)
              spring.current?.stop()
              const width = Math.max(FIELD_WIDTH, event.currentTarget.clientWidth + 400)
              const height = Math.max(FIELD_HEIGHT, event.currentTarget.clientHeight + 400)
              setTiles({ width, height, columns: Math.ceil(event.currentTarget.clientWidth / MIN_GLANCE_SCALE / width), rows: Math.ceil(event.currentTarget.clientHeight / MIN_GLANCE_SCALE / height) })
              return
            }
            if (gesture.points.size > 2 && gesture.active) releasePinch()
            if (gesture.locked) return
          }
          if (pointer.current.active || (event.pointerType !== 'touch' && event.button !== 0)) return
          const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-photo-id]') : null
          pointer.current = { active: true, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, lastX: event.clientX, lastY: event.clientY, distance: 0, threshold: event.pointerType === 'touch' ? 10 : 6, photoId: target?.dataset.photoId ?? null, continuedPinch: false }
          velocity.current = { x: 0, y: 0 }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const gesture = pinch.current
          if (gesture.points.has(event.pointerId)) {
            gesture.points.set(event.pointerId, { x: event.clientX, y: event.clientY })
            if (gesture.active && gesture.points.size === 2) {
              const [first, second] = Array.from(gesture.points.values())
              const ratio = Math.hypot(second.x - first.x, second.y - first.y) / gesture.distance
              const clamped = Math.min(1, Math.max(MIN_GLANCE_SCALE, gesture.startScale * ratio))
              const t = Math.min(1, (clamped - MIN_GLANCE_SCALE) / 0.1)
              const scale = t < 1 ? MIN_GLANCE_SCALE + 0.1 * (2 * t * t - t * t * t) : clamped
              const midpoint = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 }
              position.current.x += (midpoint.x - gesture.lastMidpoint.x) / scale
              position.current.y += (midpoint.y - gesture.lastMidpoint.y) / scale
              gesture.lastMidpoint = midpoint
              canvasScale.set(scale)
              return
            }
            if (gesture.locked) return
          }
          const state = pointer.current
          if (!state.active || state.pointerId !== event.pointerId) return
          const wasDrag = state.distance > state.threshold
          state.distance = Math.max(state.distance, Math.hypot(event.clientX - state.startX, event.clientY - state.startY))
          if (state.distance > state.threshold) {
            const dx = (event.clientX - (wasDrag ? state.lastX : state.startX)) / canvasScale.get()
            const dy = (event.clientY - (wasDrag ? state.lastY : state.startY)) / canvasScale.get()
            position.current.x += dx
            position.current.y += dy
            velocity.current = { x: dx, y: dy }
            setDragged(true)
            setIsDragging(true)
          }
          state.lastX = event.clientX
          state.lastY = event.clientY
        }}
        onPointerUp={(event) => endPointer(event)}
        onPointerCancel={(event) => endPointer(event, true)}
      >
        <motion.div ref={fieldRef} className="absolute inset-0" style={{ scale: canvasScale }}>
        {photos.map((photo, index) => (
          <div key={photo.id} ref={(node) => { cardRefs.current[index] = node }} className="photo-position absolute left-0 top-0" style={{ width: photo.width, zIndex: (index % 20) + 1, opacity: loaderStage !== 'done' && loaderPrints.includes(photo) ? 0 : undefined }}>
            <motion.button
              type="button"
              data-photo-id={photo.id}
              className="photo-card group relative block w-full touch-manipulation cursor-inherit rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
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
            {tiles && Array.from({ length: tiles.rows * 2 + 1 }, (_, row) => row - tiles.rows).flatMap((row) =>
              Array.from({ length: tiles.columns * 2 + 1 }, (_, column) => column - tiles.columns).filter((column) => row !== 0 || column !== 0).map((column) => (
                <div key={`${column},${row}`} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 w-full" style={{ transform: `rotate(${-photo.rotation}deg) translate(${column * tiles.width}px, ${row * tiles.height}px) rotate(${photo.rotation}deg)`, aspectRatio: photo.aspectRatio }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt="" draggable={false} className="h-full w-full rounded-sm object-cover" />
                </div>
              ))
            )}
          </div>
        ))}
        </motion.div>
      </div>

      <motion.header inert={loaderStage !== 'done'} initial={false} animate={{ opacity: loaderStage === 'done' || loaderStage === 'dispersing' ? 1 : 0 }} transition={{ duration: reducedMotion ? 0.15 : 0.65 }} className="pointer-events-none fixed left-2 top-3 z-30 flex max-w-[352px] flex-col items-start gap-4 rounded-xl bg-background/95 p-4 sm:left-8 sm:top-8 sm:max-w-[452px]">
        <p className="text-xs text-muted-foreground">Photo journal</p>
        <h1 className="text-balance text-[28px] font-medium leading-[1.14] tracking-[-0.045em] sm:text-[32px]">Views I loved and <span className="text-soft">took back with me</span></h1>
        <Link href="/about" className="pointer-events-auto rounded-full border border-border bg-background px-4 py-1.5 text-[13px] text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">Meet the storyteller</Link>
      </motion.header>

      <AnimatePresence>
        {loaderStage === 'done' && !dragged && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.35 }} className="pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-muted px-3.5 py-1.5 text-[13px] text-muted-foreground">Drag to explore <span aria-hidden="true" className="ml-1">↗</span></motion.div>}
      </AnimatePresence>

      <VisitorCounter />

      <DarkroomLoader stage={loaderStage} prints={loaderPrints} targets={loaderTargets} viewport={loaderViewport} reducedMotion={reducedMotion} />

      <AnimatePresence>
        {selected && <motion.div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <motion.section role="dialog" aria-modal="true" aria-labelledby="dialog-title" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="dialog relative flex max-h-[90dvh] w-full max-w-xl flex-col gap-5 overflow-auto rounded-sm bg-background p-5 text-foreground shadow-xl sm:p-7" onClick={(event) => event.stopPropagation()}>
            <button type="button" autoFocus onClick={() => setSelected(null)} className="absolute right-5 top-4 z-10 rounded-full bg-background px-2.5 py-1 text-xl leading-none text-foreground" aria-label="Close dialog">×</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selected.src} alt={selected.caption} className="max-h-[60dvh] w-full rounded-sm object-contain" />
            <div className="flex items-end justify-between gap-6"><div className="flex flex-col gap-1"><h2 id="dialog-title" className="text-xl font-medium tracking-tight">{selected.title}</h2><p className="text-sm leading-relaxed text-muted-foreground">{selected.caption}</p></div>{selected.year && <span className="text-sm text-muted-foreground">{selected.year}</span>}</div>
          </motion.section>
        </motion.div>}
      </AnimatePresence>
    </main>
  )
}
