"use client"

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { nav, site, socials } from "@/lib/content"

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState("")
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40))

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Mogadishu",
          hour12: false,
        }).format(new Date()),
      )
    }
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (open) {
      root.style.overflow = "hidden"
      window.dispatchEvent(new Event("bile:lock"))
    } else {
      root.style.overflow = ""
      window.dispatchEvent(new Event("bile:unlock"))
    }
    return () => {
      root.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Link href="#top" className="brand" aria-label="Bile Developer — bogga hore">
          <span className="brand-mark">B</span>
          <span className="brand-text">
            <span>BILE</span>
            <span className="brand-sub">Developer</span>
          </span>
        </Link>

        <div className="header-mid">
          <span className="dot" />
          <span>Furan yahay mashruucyo cusub</span>
        </div>

        <div className="header-right">
          <span className="header-time mono">
            MUQDISHO <strong>{time || "—:—"}</strong>
          </span>
          <button
            type="button"
            className={`menu-btn ${open ? "is-open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Xir liiska" : "Fur liiska"}
          >
            <span className="menu-btn-label">{open ? "Xir" : "Liiska"}</span>
            <span className="menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-overlay"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-glow" aria-hidden="true" />
            <nav className="menu-nav" aria-label="Liiska ugu weyn">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={item.href} onClick={() => setOpen(false)} className="menu-link">
                    <span className="menu-n mono">{item.n}</span>
                    <span className="menu-label">{item.label}</span>
                    <span className="menu-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="menu-footer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <div>
                <p className="eyebrow mono">NALA SOO XIRIIR</p>
                <a href={`mailto:${site.email}`} className="menu-email">
                  {site.email}
                </a>
              </div>
              <div className="menu-socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
              <p className="menu-loc mono">{site.location}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
