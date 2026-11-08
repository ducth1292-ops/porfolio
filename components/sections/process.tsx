"use client"

import { motion, useScroll, useSpring, useTransform } from "motion/react"
import { useRef } from "react"
import SectionHead from "@/components/ui/section-head"
import { Reveal, SplitWords } from "@/components/ui/reveal"
import { process } from "@/lib/content"

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  const glow = useTransform(scrollYProgress, [0, 1], [0.15, 0.55])

  return (
    <section className="section process" id="habka">
      <div className="container">
        <SectionHead n="04" label="Habka shaqada" note="SIDA AAN U SHAQEEYO" />

        <div className="process-grid">
          <div className="process-intro">
            <SplitWords className="section-title" text="Hab shaqo oo ~cad~, oo aan wax ku qarin." />
            <p className="section-intro">
              Ma jiro sir, ma jiro lama-filaano. Tallaabo kasta waad arki kartaa, oo waad
              ogaan doontaa halka mashruuca marayo.
            </p>
            <div className="process-meta mono">
              <span>4 TALLAABO</span>
              <span>2 – 6 TODDOBAAD</span>
            </div>
          </div>

          <div className="process-steps" ref={ref}>
            <span className="process-line" aria-hidden="true">
              <motion.span style={{ scaleY }} />
            </span>

            {process.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.05} y={36}>
                <div className="process-step">
                  <span className="process-node" aria-hidden="true">
                    <span />
                  </span>
                  <div className="process-step-body">
                    <div className="process-step-top">
                      <span className="process-step-n mono">{step.n}</span>
                      <h3>{step.title}</h3>
                    </div>
                    <p>{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <motion.span className="process-glow" style={{ opacity: glow }} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
