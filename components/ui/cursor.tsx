"use client"

import { motion, useMotionValue, useSpring } from "motion/react"
import { useEffect, useState } from "react"

export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 })
  const [state, setState] = useState<"idle" | "hover" | "drag">("idle")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    document.documentElement.classList.add("has-custom-cursor")

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const el = e.target as HTMLElement | null
      const interactive = el?.closest("a, button, [data-cursor]")
      setState(interactive ? "hover" : "idle")
    }
    const leave = () => setVisible(false)
    const down = () => setState("drag")
    const up = () => setState("idle")

    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerdown", down)
    window.addEventListener("pointerup", up)
    document.addEventListener("pointerleave", leave)
    return () => {
      document.documentElement.classList.remove("has-custom-cursor")
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerdown", down)
      window.removeEventListener("pointerup", up)
      document.removeEventListener("pointerleave", leave)
    }
  }, [x, y])

  return (
    <div className={`cursor ${visible ? "is-visible" : ""}`} aria-hidden="true">
      <motion.div
        className="cursor-ring"
        style={{ x: sx, y: sy }}
        animate={{
          scale: state === "hover" ? 2.1 : state === "drag" ? 0.75 : 1,
          opacity: state === "hover" ? 0.9 : 0.55,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
      <motion.div className="cursor-dot" style={{ x, y }} />
    </div>
  )
}
