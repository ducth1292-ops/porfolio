"use client"

import { useEffect, useRef } from "react"

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; hue: number }

export default function FlowField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const ctx = el.getContext("2d") as CanvasRenderingContext2D
    if (!ctx) return
    const canvas = el

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let running = true
    const mouse = { x: -9999, y: -9999, active: false }

    const rand = (a: number, b: number) => a + Math.random() * (b - a)

    let particles: P[] = []

    function makeParticle(): P {
      return {
        x: rand(0, w),
        y: rand(0, h),
        vx: 0,
        vy: 0,
        life: 0,
        max: rand(90, 320),
        hue: Math.random() > 0.78 ? 1 : 0,
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(420, Math.max(120, Math.floor((w * h) / 5200)))
      particles = Array.from({ length: count }, makeParticle)
      ctx.clearRect(0, 0, w, h)
    }

    function field(x: number, y: number, t: number) {
      const s = 0.0017
      const a =
        Math.sin(x * s + t * 0.00021) * 1.7 +
        Math.cos(y * s * 1.4 - t * 0.00017) * 1.4 +
        Math.sin((x + y) * s * 0.6) * 0.9
      return a
    }

    function step(t: number) {
      if (!running) return
      // Long, soft trails
      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = "rgba(6, 7, 10, 0.055)"
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = "lighter"

      for (const p of particles) {
        let a = field(p.x, p.y, t)
        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 26000) {
            const f = (1 - d2 / 26000) * 2.4
            a += Math.atan2(dy, dx) + Math.PI / 2 + f
          }
        }
        const speed = 0.85
        const nx = Math.cos(a) * speed
        const ny = Math.sin(a) * speed
        p.vx += (nx - p.vx) * 0.12
        p.vy += (ny - p.vy) * 0.12

        const px = p.x
        const py = p.y
        p.x += p.vx + 0.18
        p.y += p.vy + 0.06
        p.life += 1

        const fade = Math.min(1, p.life / 25) * (1 - p.life / p.max)
        ctx.strokeStyle =
          p.hue === 1
            ? `rgba(214, 255, 79, ${0.26 * fade})`
            : `rgba(232, 230, 222, ${0.16 * fade})`
        ctx.lineWidth = p.hue === 1 ? 1.15 : 0.85
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()

        if (p.life > p.max || p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) {
          Object.assign(p, makeParticle())
          if (Math.random() > 0.5) {
            p.x = rand(0, w)
            p.y = rand(0, 20)
            p.life = 0
          }
        }
      }

      ctx.globalCompositeOperation = "source-over"
      raf = requestAnimationFrame(step)
    }

    function staticFrame() {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        let a = field(p.x, p.y, 0)
        for (let i = 0; i < 120; i++) {
          const nx = Math.cos(a) * 1.1
          const ny = Math.sin(a) * 1.1
          const px = p.x
          const py = p.y
          p.x += nx
          p.y += ny
          a = field(p.x, p.y, 0)
          ctx.strokeStyle = "rgba(232, 230, 222, 0.07)"
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
        }
        Object.assign(p, makeParticle())
      }
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.active = e.pointerType !== "touch"
    }
    const onLeave = () => {
      mouse.active = false
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting && !document.hidden
        if (running && !reduced) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(step)
        }
      },
      { threshold: 0 },
    )

    resize()
    if (reduced) staticFrame()
    else raf = requestAnimationFrame(step)
    io.observe(canvas)

    const ro = new ResizeObserver(() => resize())
    ro.observe(canvas)

    window.addEventListener("pointermove", onMove, { passive: true })
    canvas.addEventListener("pointerleave", onLeave)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="flow-canvas" aria-hidden="true" />
}
