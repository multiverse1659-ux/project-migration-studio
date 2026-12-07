import * as React from "react"
import { ScrambleText } from "./ScrambleText"
import "./heimer.css"

/*
 * HEIMER STUDIOS — built on the Crimson Reach template (MIT, Kedhareswer Naidu).
 * Sections: hero (gray) → manifesto → our services → featured work (grid) → contact → closing card.
 *
 * The four template pictures (hero plate, two hands, closing picture) are still loaded from the template's
 * site. To self-host them, download hero / hand-top / hand-bottom / statue (.webp) into /public/assets/
 * and set TEMPLATE_ASSETS to `${import.meta.env.BASE_URL}assets/`.
 */
const TEMPLATE_ASSETS = "https://kedhar-components.pages.dev/crimson-reach-template/"
const WORK_BASE = `${import.meta.env.BASE_URL}work/`

const BRAND = "HEIMER STUDIOS"
const EMAIL = "multiverse1659@gmail.com"

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** how lit word i of n is (0 dim → 1 full) when the manifesto has revealed fraction r */
const wordLevel = (i: number, n: number, r: number) => clamp(r * (n + 4) - i, 0, 1)

const SERVICES = [
  { title: "3D Animation", items: ["Product & character animation", "Cinematic shots & camera work", "Modelling, texturing & rigging", "Lighting & rendering"] },
  { title: "VFX", items: ["Compositing", "Cleanup & rotoscoping", "Simulations & particles", "CGI blended into live footage"] },
  { title: "Motion Graphic\nDesigning", items: ["Logo & title animation", "Promos & explainers", "Social media motion", "Lower thirds & overlays"] },
  { title: "Brand Identity", items: ["Logo design", "Colour & typography systems", "Brand guidelines", "Stationery & merch"] },
  { title: "Graphic Designing", items: ["Posters & flyers", "Social media creatives", "Thumbnails & banners", "Print layouts"] },
  { title: "Video Editing", items: ["Reels & shorts", "YouTube & long-form", "Cuts, pacing & transitions", "Colour grading"] },
]

/** Edit this list to change the grid. The layout slots (g1…g7) are set in heimer.css. */
const WORKS = [
  { file: "race-car.webp", title: "Race Car", tag: "3D Art" },
  { file: "mustang.webp", title: "Mustang", tag: "3D Art" },
  { file: "cave.webp", title: "Cave", tag: "3D Art" },
  { file: "scope.webp", title: "Sci-Fi Scope", tag: "3D Art" },
  { file: "scope-front.webp", title: "Scope — Front", tag: "3D Art" },
  { file: "scope-side.webp", title: "Scope — Side", tag: "3D Art" },
  { file: "sky-room.webp", title: "Sky Room", tag: "3D Art" },
]

const MANIFESTO =
  "We make 3D animation, VFX, motion graphics and brands that keep pace with your ideas. So you can focus on the story, while we shape how the world sees it."

function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="hs-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export default function HeimerStudios() {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const [clock, setClock] = React.useState("")
  const [copied, setCopied] = React.useState(false)
  const tpl = (id: string) => TEMPLATE_ASSETS + id + ".webp"
  const words = React.useMemo(() => MANIFESTO.split(" "), [])

  React.useEffect(() => {
    const f = () => {
      try {
        setClock(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }))
      } catch {
        setClock("")
      }
    }
    f()
    const t = window.setInterval(f, 15000)
    return () => window.clearInterval(t)
  }, [])

  // scroll choreography: one rAF per scroll, writing straight to the DOM
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const $ = (s: string) => root.querySelector<HTMLElement>(s)
    const $$ = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
    const nav = $(".hs-nav"),
      hero = $(".hs-hero"),
      hands = $$(".hs-hand"),
      manifesto = $(".hs-manifesto"),
      wordEls = $$(".hs-word"),
      contact = $(".hs-contact"),
      cta = $(".hs-cta"),
      ctaImg = $(".hs-cta-img"),
      ctaText = $(".hs-cta-text")
    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      const rootTop = root.getBoundingClientRect().top
      if (nav && hero) {
        const pill = -rootTop > hero.offsetHeight * 0.72
        nav.classList.toggle("hs-pill", pill)
        nav.style.marginTop = pill ? "0px" : Math.min(0, rootTop) + "px"
      }
      if (hero && !reduced) {
        const s = clamp(-rootTop / hero.offsetHeight)
        hands.forEach((h, i) => (h.style.translate = (i ? 1 : -1) * 40 * s + "px " + (i ? 1 : -1) * 60 * s + "px"))
      }
      if (manifesto) {
        const r = manifesto.getBoundingClientRect()
        const rev = reduced ? 1 : clamp((vh * 0.25 - r.top) / (r.height - vh * 0.6))
        wordEls.forEach((w, i) => (w.style.opacity = String(0.26 + 0.74 * wordLevel(i, wordEls.length, rev))))
      }
      if (contact) {
        const r = contact.getBoundingClientRect()
        const p = reduced ? 1 : clamp((vh - r.top) / (vh * 0.9))
        contact.classList.toggle("hs-in", p > 0.35)
      }
      if (cta && ctaImg && ctaText) {
        const r = cta.getBoundingClientRect()
        const p = reduced ? 1 : easeOut(clamp((vh - r.top) / (vh * 0.85)))
        cta.style.transform = "scale(" + mix(0.9, 1, p) + ")"
        cta.style.borderRadius = mix(40, 16, p) + "px"
        ctaImg.style.transform = "scale(" + mix(1.18, 1, p) + ")"
        ctaText.style.filter = "blur(" + mix(14, 0, seg(p, 0.35, 1)) + "px)"
        ctaText.style.opacity = String(mix(0, 1, seg(p, 0.3, 0.9)))
      }
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    tick()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      cancelAnimationFrame(raf)
    }
  }, [])

  const go = (sel: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = rootRef.current?.querySelector(sel)
    if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  const copy = () => {
    try {
      navigator.clipboard?.writeText(EMAIL)
    } catch {
      /* clipboard can be blocked; the mailto still works */
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div ref={rootRef} className="hs-root">
      <div className="hs-navwrap">
        <nav className="hs-nav" aria-label="Main">
          <a className="hs-logo" href="#" onClick={go(".hs-hero")}>
            {BRAND}
          </a>
          <div className="hs-links">
            <a href="#" onClick={go(".hs-services")}>
              <Roll>Services</Roll>
            </a>
            <a href="#" onClick={go(".hs-feat")}>
              <Roll>Featured Work</Roll>
            </a>
            <a href="#" onClick={go(".hs-contact")}>
              <Roll>Contact</Roll>
            </a>
          </div>
          <a className="hs-btn" href={"mailto:" + EMAIL}>
            <Roll>Get In Touch</Roll>
          </a>
        </nav>
      </div>

      {/* 1 — hero (gray) */}
      <section className="hs-hero" style={{ height: "100svh" }}>
        <div className="hs-hero-card">
          <div className="hs-hero-art">
            <img className="hs-hero-plate" src={tpl("hero")} alt="" width={1536} height={1024} />
            <span className="hs-hero-glow" />
            <img className="hs-hand hs-hand-top" src={tpl("hand-top")} alt="" width={500} height={400} />
            <img className="hs-hand hs-hand-bottom" src={tpl("hand-bottom")} alt="" width={516} height={444} />
          </div>
          <div className="hs-hero-copy">
            <h1 className="hs-display" aria-label="Where an idea meets its maker">
              <span className="hs-line">
                <ScrambleText text="WHERE AN IDEA" duration={1400} />
              </span>
              <span className="hs-line">
                <ScrambleText text="MEETS ITS MAKER" duration={1600} />
              </span>
            </h1>
            <p className="hs-in-word" style={{ animationDelay: "0.95s" }}>
              that&rsquo;s where we do our best work.
            </p>
          </div>
          <div className="hs-hero-foot">
            <span>{clock || " "}</span>
            <span className="hs-explore" aria-hidden="true">
              <span>Scroll to Explore</span>
              <span>Scroll to Explore</span>
            </span>
            <span>IND, IST</span>
          </div>
        </div>
      </section>

      {/* 2 — manifesto */}
      <section className="hs-manifesto hs-dots">
        <div className="hs-mstage">
          <p className="hs-mtext" aria-label={MANIFESTO}>
            {words.map((w, i) => (
              <span key={i} className="hs-word" aria-hidden="true">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 3 — our services */}
      <section className="hs-services">
        <header className="hs-head">
          <h2 className="hs-display hs-h2">
            <ScrambleText text="OUR SERVICES" duration={1400} />
          </h2>
          <p>Here&rsquo;s what we provide</p>
        </header>
        <div className="hs-rows">
          {SERVICES.map((s) => (
            <article key={s.title} className="hs-row">
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <a className="hs-btn hs-vision" href={"mailto:" + EMAIL}>
          <Roll>Build Your Vision With Us</Roll>
        </a>
      </section>

      {/* 4 — featured work: everything in one grid */}
      <section className="hs-feat">
        <header className="hs-head">
          <h2 className="hs-display hs-h2">
            <ScrambleText text="FEATURED WORK" duration={1400} />
          </h2>
          <p>A look at what we&rsquo;ve made</p>
        </header>
        <div className="hs-grid">
          {WORKS.map((w, i) => (
            <figure key={w.file} className={"hs-tile hs-g" + (i + 1)}>
              <img src={WORK_BASE + w.file} alt={w.title} loading="lazy" />
              <figcaption>
                <b>{w.title}</b>
                <span>{w.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5 — contact */}
      <section className="hs-contact">
        <header className="hs-head">
          <h2 className="hs-display hs-h2">
            <ScrambleText text="GET IN TOUCH" duration={1400} />
          </h2>
          <p>Have a project in mind? Let&rsquo;s talk.</p>
        </header>
        <div className="hs-people">
          <div className="hs-person">
            <span className="hs-avatar">H.</span>
            <h3>
              Heimer
              <br />
              Studios
            </h3>
            <p>3D · VFX · Motion · Brand</p>
            <div className="hs-plinks">
              <a href={"mailto:" + EMAIL}>✉ Email</a>
              <button onClick={copy}>{copied ? "✓ Copied" : "⧉ Copy"}</button>
            </div>
          </div>
          <div className="hs-person">
            <span className="hs-avatar">S.</span>
            <h3>
              Say
              <br />
              Hello
            </h3>
            <p>Projects, collabs &amp; talks</p>
            <div className="hs-plinks">
              <a href={"mailto:" + EMAIL + "?subject=Project%20enquiry"}>✎ Brief</a>
              <a href={"mailto:" + EMAIL + "?subject=Coffee%20chat"}>☕ Chat</a>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — closing card */}
      <section className="hs-ctawrap">
        <div className="hs-cta">
          <img className="hs-cta-img" src={tpl("statue")} alt="" loading="lazy" width={1536} height={1024} />
          <span className="hs-cta-tint" />
          <div className="hs-cta-text">
            <h2 className="hs-display" aria-label={BRAND}>
              <ScrambleText text={BRAND} duration={1600} />
            </h2>
            <a className="hs-btn" href={"mailto:" + EMAIL}>
              <Roll>Get In Touch</Roll>
            </a>
          </div>
          <footer className="hs-foot">
            <span>&copy; 2026 {BRAND} | All Rights Reserved.</span>
            <button onClick={copy} className="hs-mail">
              {copied ? "Copied to clipboard" : EMAIL}
            </button>
            <span className="hs-flinks">
              <a href="#" onClick={go(".hs-services")}>
                Services
              </a>
              <a href="#" onClick={go(".hs-feat")}>
                Featured Work
              </a>
              <a href="#" onClick={go(".hs-contact")}>
                Contact
              </a>
            </span>
          </footer>
        </div>
      </section>
    </div>
  )
}
