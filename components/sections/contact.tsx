"use client"

import { useState } from "react"
import SectionHead from "@/components/ui/section-head"
import { Magnetic, SplitWords } from "@/components/ui/reveal"
import { site, socials } from "@/lib/content"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(`Fariin cusub — ${form.name || "Website-kaaga"}`)
    const body = encodeURIComponent(
      `Magac: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section contact" id="xiriir">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <SectionHead n="05" label="Xiriir" note="AAN BILAABNO" />

        <div className="contact-top">
          <SplitWords
            className="contact-title"
            text="Ma haysataa fikrad? Aan sameyno wax ~cusub~."
          />

          <div className="contact-cta">
            <p className="section-intro">
              Ii soo dir fariin gaaban oo ku saabsan mashruucaaga. Waxaan kula soo noqon doonaa
              24 saacadood gudahood — si degdeg ah, si cad.
            </p>

            <Magnetic strength={10}>
              <a href={`mailto:${site.email}`} className="email-link">
                <span className="email-text">{site.email}</span>
                <span className="email-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            </Magnetic>
            <button type="button" className="copy-btn mono" onClick={copyEmail}>
              {copied ? "EMAIL-KA WAA LA KOOBEEYAY ✓" : "KOOBEE EMAIL-KA"}
            </button>
          </div>
        </div>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Magacaaga</label>
              <input
                id="name"
                name="name"
                placeholder="Tusaale: Ayaan Cali"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email-kaaga</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="ayaan@shirkad.so"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="field field-full">
              <label htmlFor="message">Fariintaada</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Ii sheeg fikraddaada, yoolkaaga iyo waqtiga aad haysato…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <div className="form-foot">
              <button type="submit" className="btn btn-primary btn-send">
                <span>Dir fariinta</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
              <p className={`form-note mono ${sent ? "is-visible" : ""}`}>
                BARNAAMIJKA EMAIL-KAAGA AYAA FURMAYA
              </p>
            </div>
          </form>

          <aside className="contact-side">
            <div className="availability">
              <span className="dot" />
              <div>
                <strong>Furan yahay shaqooyin cusub</strong>
                <p>Jawaab 24 saac gudahood · Muqdisho (EAT)</p>
              </div>
            </div>

            <div className="contact-list">
              <div>
                <span className="mono">EMAIL</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <span className="mono">DEEGAAN</span>
                <p>{site.location}</p>
              </div>
              <div>
                <span className="mono">DIBADDA</span>
                <div className="social-row">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                      {s.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-quote">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p>
                Website wanaagsan ma sheegto oo kaliya waxa aad samaysid — wuxuu dareensiiyaa
                qofka.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
