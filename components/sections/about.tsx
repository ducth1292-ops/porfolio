import SectionHead from "@/components/ui/section-head"
import { Reveal, SplitWords } from "@/components/ui/reveal"
import { site, stats } from "@/lib/content"

export default function About() {
  return (
    <section className="section about" id="aniga">
      <div className="container">
        <SectionHead n="01" label="Aniga ku saabsan" note="SHEEKADA" />

        <div className="about-grid">
          <div className="about-main">
            <SplitWords
              className="about-statement"
              text="Websayt kastaa waa ~sheeko~. Anigu waxaan qoraa tan ugu ~quruxsan~."
            />

            <Reveal delay={0.1}>
              <div className="about-copy">
                <p>
                  Magacaygu waa <strong>Bile</strong>. Waxaan ahay horumariye websayt oo ku nool
                  Muqdisho, Soomaaliya. Muddo saddex sano ah waxaan ka caawiyay ganacsiyada
                  yaryar iyo kuwa waaweyn inay yeeshaan joogitaan online ah oo ka duwan kuwa kale.
                </p>
                <p>
                  Waxaan isticmaalaa <strong>Next.js</strong>, <strong>React</strong> iyo{" "}
                  <strong>TypeScript</strong>. Laakiin qalabku waa qalab — waxa muhiimka ah waa
                  fikradda, sheekada iyo dareenka uu website-ku leeyahay marka qofku soo galo.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="about-tags">
                <li>Fikrad ka hor koodh</li>
                <li>Naqshad gaar ah</li>
                <li>Dhaqdhaqaaq xushmad leh</li>
                <li>Natiijo la cabbiri karo</li>
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="about-sign">
                <span className="signature">Bile</span>
                <span className="mono">FOUNDER &amp; DEVELOPER</span>
              </div>
            </Reveal>
          </div>

          <aside className="about-side">
            <Reveal y={40}>
              <div className="code-card">
                <div className="code-card-top">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                  <span className="code-file mono">bile.ts</span>
                </div>
                <pre className="code-body mono" aria-label="Macluumaadka Bile">
                  <code>
                    <span className="tok-kw">const</span> <span className="tok-var">bile</span>{" "}
                    <span className="tok-punc">=</span> <span className="tok-punc">{"{"}</span>
                    {"\n"}
                    {"  "}magac<span className="tok-punc">:</span>{" "}
                    <span className="tok-str">&quot;Bile&quot;</span>
                    <span className="tok-punc">,</span>
                    {"\n"}
                    {"  "}magaalo<span className="tok-punc">:</span>{" "}
                    <span className="tok-str">&quot;{site.location}&quot;</span>
                    <span className="tok-punc">,</span>
                    {"\n"}
                    {"  "}xirfad<span className="tok-punc">:</span>{" "}
                    <span className="tok-punc">[</span>
                    <span className="tok-str">&quot;Next.js&quot;</span>
                    <span className="tok-punc">,</span>{" "}
                    <span className="tok-str">&quot;React&quot;</span>
                    <span className="tok-punc">,</span>
                    {"\n"}
                    {"    "}
                    <span className="tok-str">&quot;TypeScript&quot;</span>
                    <span className="tok-punc">]</span>
                    <span className="tok-punc">,</span>
                    {"\n"}
                    {"  "}hadaf<span className="tok-punc">:</span>{" "}
                    <span className="tok-str">&quot;Websaytiyo aan la iloobi karin&quot;</span>
                    <span className="tok-punc">,</span>
                    {"\n"}
                    {"  "}furan<span className="tok-punc">:</span>{" "}
                    <span className="tok-bool">true</span>
                    <span className="tok-punc">,</span>
                    {"\n"}
                    <span className="tok-punc">{"}"}</span>
                    <span className="tok-punc">;</span>
                  </code>
                </pre>
                <div className="code-card-foot mono">
                  <span>● ONLINE</span>
                  <span>v3.0</span>
                </div>
              </div>
            </Reveal>

            <div className="stats-grid">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.08 * i} y={24}>
                  <div className="stat">
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
