"use client"

import { motion } from "motion/react"
import SectionHead from "@/components/ui/section-head"
import { Reveal, SplitWords, TiltCard } from "@/components/ui/reveal"
import { work } from "@/lib/content"

function PosterArt({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="art art-shop" aria-hidden="true">
        <div className="shop-tile shop-tile-a" />
        <div className="shop-tile shop-tile-b" />
        <div className="shop-tile shop-tile-c" />
        <div className="shop-tile shop-tile-d" />
        <div className="shop-tile shop-tile-e" />
        <div className="shop-tile shop-tile-f" />
      </div>
    )
  }
  if (index === 1) {
    return (
      <svg className="art" viewBox="0 0 400 300" aria-hidden="true">
        <circle cx="300" cy="80" r="46" className="art-sun" />
        <path
          d="M40 240 C 120 240, 120 150, 200 150 S 280 70, 350 70"
          className="art-route"
          fill="none"
        />
        <circle cx="40" cy="240" r="7" className="art-dot" />
        <circle cx="350" cy="70" r="7" className="art-dot art-dot-end" />
        <path d="M0 260 H400" className="art-line" />
        <path d="M0 285 H400" className="art-line dim" />
      </svg>
    )
  }
  if (index === 2) {
    return (
      <div className="art art-learn" aria-hidden="true">
        <div className="learn-card learn-card-back" />
        <div className="learn-card learn-card-mid" />
        <div className="learn-card learn-card-front">
          <span className="learn-play">▶</span>
          <span className="learn-line" />
          <span className="learn-line short" />
        </div>
      </div>
    )
  }
  return (
    <div className="art art-wave" aria-hidden="true">
      {Array.from({ length: 26 }).map((_, i) => (
        <span
          key={i}
          className="wave-bar"
          style={{
            height: `${18 + Math.abs(Math.sin(i * 0.7)) * 58 + (i % 3) * 8}%`,
            animationDelay: `${i * 0.09}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <section className="section work" id="shaqooyinka">
      <div className="container">
        <SectionHead n="03" label="Shaqooyinka" note="MASHRIUCYO XUL AH" />

        <div className="work-head">
          <SplitWords className="section-title" text="Shaqo aan ku ~faano~." />
          <p className="section-intro">
            Mashruucyo la doortay — naqshad, koodh iyo dhaqdhaqaaq oo isku dhafan.
          </p>
        </div>

        <div className="work-grid">
          {work.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08} y={50} className="work-reveal">
              <TiltCard className="work-tilt">
                <a className="work-card" href="#xiriir">
                  <div className={`work-poster theme-${p.theme}`}>
                    <span className="work-watermark">{p.title}</span>
                    <PosterArt index={i} />
                    <span className="work-cat mono">{p.category}</span>
                    <span className="work-year mono">{p.year}</span>
                    <div className="work-hover">
                      <span>Eeg mashruuca</span>
                      <span aria-hidden="true">↗</span>
                    </div>
                  </div>

                  <div className="work-info">
                    <div>
                      <h3 className="work-title">
                        <span className="mono work-n">({p.n})</span>
                        {p.title}
                      </h3>
                      <p className="work-body">{p.body}</p>
                    </div>
                  </div>

                  <div className="work-tags mono">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="work-more">
            <span className="mono">MASHRIUCYO KALE OO SOONA SOCDA</span>
            <a href="#xiriir" className="link-arrow">
              Aan sameyno taada <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>

      <motion.div className="work-glow" aria-hidden="true" />
    </section>
  )
}
