// Pixel trail over the graph-paper wallpaper: small squares light up near the pointer and fade.
// One canvas, pointer-events: none, sleeps when nothing is lit. Off for reduced-motion users.
import { useEffect, useRef } from 'react'

const PIXEL = 12 // half of the 24px wallpaper grid
const LIFE = 650 // ms to fade out
const COLORS = ['#5b21b6', '#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd']
const OCHRE = '#e3a22b'

type Px = { x: number; y: number; born: number; color: string }

export default function GridCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const lit = new Map<string, Px>()
    let raf = 0
    let last = { x: -1, y: -1 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const light = (cx: number, cy: number, now: number) => {
      const key = `${cx},${cy}`
      const color = Math.random() < 0.08 ? OCHRE : COLORS[(Math.random() * COLORS.length) | 0]
      lit.set(key, { x: cx * PIXEL, y: cy * PIXEL, born: now, color })
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      for (const [key, p] of lit) {
        const t = (now - p.born) / LIFE
        if (t >= 1) {
          lit.delete(key)
          continue
        }
        ctx.globalAlpha = 0.85 * (1 - t) * (1 - t)
        ctx.fillStyle = p.color
        ctx.fillRect(p.x + 1, p.y + 1, PIXEL - 1, PIXEL - 1)
      }
      ctx.globalAlpha = 1
      raf = lit.size ? requestAnimationFrame(draw) : 0
    }

    const onMove = (e: PointerEvent) => {
      const cx = Math.floor(e.clientX / PIXEL)
      const cy = Math.floor(e.clientY / PIXEL)
      if (cx === last.x && cy === last.y) return
      last = { x: cx, y: cy }
      const now = performance.now()
      light(cx, cy, now)
      // A small scattered cluster around the pointer, like pixels shaking loose
      const extra = 1 + ((Math.random() * 2) | 0)
      for (let i = 0; i < extra; i++) {
        light(cx + ((Math.random() * 5) | 0) - 2, cy + ((Math.random() * 5) | 0) - 2, now)
      }
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const onTap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      const now = performance.now()
      const cx = Math.floor(e.clientX / PIXEL)
      const cy = Math.floor(e.clientY / PIXEL)
      for (let dx = -2; dx <= 2; dx++)
        for (let dy = -2; dy <= 2; dy++) if (Math.abs(dx) + Math.abs(dy) <= 2) light(cx + dx, cy + dy, now)
      if (!raf) raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onTap, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onTap)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}

