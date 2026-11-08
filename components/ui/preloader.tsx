"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"

const EASE = [0.76, 0, 0.24, 1] as const

export default function Preloader() {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = "hidden"
    window.scrollTo(0, 0)

    if (reduced) {
      const t = window.setTimeout(() => {
        setCount(100)
        setLeaving(true)
      }, 200)
      return () => window.clearTimeout(t)
    }

    const duration = 1650
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else window.setTimeout(() => setLeaving(true), 240)
    }
    raf = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(raf)
  }, [reduced])

  useEffect(() => {
    if (!leaving) return
    const t = window.setTimeout(() => {
      setGone(true)
      document.documentElement.style.overflow = ""
      document.documentElement.dataset.intro = "done"
    }, 1150)
    return () => window.clearTimeout(t)
  }, [leaving])

  const letters = "BILE".split("")

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="preloader"
          aria-hidden={leaving}
          animate={leaving ? { pointerEvents: "none" } : {}}
        >
          <motion.div
            className="preloader-inner"
            animate={leaving ? { opacity: 0, y: -24 } : {}}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="preloader-top">
              <span>BILE DEVELOPER</span>
              <span className="mono">MMXXVI</span>
            </div>

            <div className="preloader-center">
              <div className="preloader-name" aria-hidden="true">
                {letters.map((l, i) => (
                  <span key={i} className="preloader-letter">
                    <motion.span
                      initial={{ y: "115%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, delay: 0.08 * i, ease: EASE }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </div>
              <div className="preloader-count mono">
                {String(count).padStart(3, "0")}
                <span>%</span>
              </div>
            </div>

            <div className="preloader-bottom">
              <span className="mono">MUQDISHO · SOOMAALIYA</span>
              <div className="preloader-track">
                <motion.span
                  className="preloader-bar"
                  animate={{ scaleX: count / 100 }}
                  transition={{ ease: "linear", duration: 0.1 }}
                  style={{ scaleX: 0 }}
                />
              </div>
              <span className="mono">HORUMARIN · NAQSHAD</span>
            </div>
          </motion.div>

          <motion.div
            className="preloader-panel"
            initial={{ y: "0%" }}
            animate={leaving ? { y: "-100%" } : {}}
            transition={{ duration: count > 0 ? 0.95 : 0, ease: EASE, delay: 0.08 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
