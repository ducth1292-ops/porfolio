"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import SectionHead from "@/components/ui/section-head"
import { SplitWords } from "@/components/ui/reveal"
import { services } from "@/lib/content"

export default function Services() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section services" id="adeegyada">
      <div className="container">
        <SectionHead n="02" label="Adeegyada" note="WAXA AAN SAMEEYO" />

        <div className="services-head">
          <SplitWords
            className="section-title"
            text="Wax walba oo website-kaaga u ~baahan~ yahay."
          />
          <p className="section-intro">
            Hal meel, hal qof, hal yool: in website-kaagu noqdo mid ka fiican kuwa
            tartamayaashaada.
          </p>
        </div>

        <div className="services-list">
          {services.map((s, i) => {
            const isOpen = open === i
            return (
              <div className={`service ${isOpen ? "is-open" : ""}`} key={s.n}>
                <button
                  type="button"
                  className="service-row"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="service-n mono">({s.n})</span>
                  <span className="service-title">
                    {s.title}
                    <em>{s.en}</em>
                  </span>
                  <span className="service-tags mono">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <span className="service-icon" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="service-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="service-body-inner">
                        <p>{s.body}</p>
                        <a href="#xiriir" className="service-cta">
                          Wax ka weydii <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
