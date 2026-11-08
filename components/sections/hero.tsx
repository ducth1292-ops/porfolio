"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import FlowField from "@/components/ui/flow-field"
import Marquee from "@/components/ui/marquee"
import { Magnetic } from "@/components/ui/reveal"

const EASE = [0.16, 1, 0.3, 1] as const
const delay = 1.9

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const orbY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 180])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero-bg" style={{ scale: bgScale }}>
        <FlowField />
        <div className="hero-grid" aria-hidden="true" />
        <motion.div className="hero-orb" style={{ y: orbY }} aria-hidden="true">
          <span className="hero-orb-ring hero-orb-ring-1" />
          <span className="hero-orb-ring hero-orb-ring-2" />
          <span className="hero-orb-core" />
        </motion.div>
        <div className="hero-vignette" aria-hidden="true" />
      </motion.div>

      <div className="hero-inner">
        <motion.div
          className="hero-top"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: delay - 0.2 }}
        >
          <p className="hero-eyebrow">
            <span className="dot" />
            Horumariye websayt — Muqdisho, Soomaaliya
          </p>
          <p className="hero-top-right mono">PORTFOLIO / 2026</p>
        </motion.div>

        <motion.div className="hero-title-wrap" style={{ y: yTitle, opacity }}>
          <h1 className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">
                <motion.span
                  initial={reduced ? false : { y: "120%", rotate: 4 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.2, delay, ease: EASE }}
                  className="hero-name-serif"
                >
                  Bile
                </motion.span>
              </span>
            </span>
            <span className="hero-line hero-line-offset">
              <span className="hero-line-inner">
                <motion.span
                  initial={reduced ? false : { y: "120%", rotate: -3 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.2, delay: delay + 0.1, ease: EASE }}
                  className="hero-name-sans"
                >
                  Developer
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: delay + 0.5, ease: EASE }}
          >
            <p className="hero-lead">
              Waxaan dhisaa <em>websaytiyo nool</em> — degdeg ah, quruxsan, oo dadka soo
              jiitaya. Fikraddaada waxaan u beddelaa khibrad dhijitaal ah oo aan la iloobi karin.
            </p>

            <div className="hero-actions">
              <Magnetic>
                <a href="#xiriir" className="btn btn-primary">
                  <span>Aan wada shaqeyno</span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={12}>
                <a href="#shaqooyinka" className="btn btn-ghost">
                  <span>Eeg shaqooyinka</span>
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-foot"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: delay + 0.9 }}
        >
          <a href="#aniga" className="scroll-cue">
            <span className="scroll-line" aria-hidden="true" />
            <span className="mono">HOOS U DHAQAAQ</span>
          </a>

          <div className="hero-facts">
            <div>
              <span className="mono">DEEGAAN</span>
              <strong>Muqdisho → Adduunka</strong>
            </div>
            <div>
              <span className="mono">XIRFAD</span>
              <strong>Next.js · React · Motion</strong>
            </div>
          </div>

          <div className="hero-badge" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="hero-badge-ring">
              <defs>
                <path
                  id="badge-path"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath href="#badge-path" startOffset="0">
                  FURAN SHAQOOYIN · FURAN SHAQOOYIN ·
                </textPath>
              </text>
            </svg>
            <span className="hero-badge-arrow">↓</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-marquee">
        <Marquee
          items={["NAQSHAD", "HORUMARIN", "ANIMATION", "DEGDEG", "SOOMAALI", "FIKRAD"]}
          speed={34}
        />
      </div>
    </section>
  )
}
