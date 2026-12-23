"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { withBasePath } from "@/lib/base-path"
import type { Language } from "@/lib/language"
import { PirateRaftSection } from "@/components/pirate-raft-section"

const copy = {
  en: {
    nav: ["Studio", "Games", "Contact"], headline: ["Suspension", "of disbelief"],
    intro: "We’re a small, self-funded indie studio making games for the things you’ve always wanted to do.",
    title: ["Small team.", "Independent spirit."], about: "We build around player motivations, experiment with ideas, and follow the fun.",
    games: "Our games", announcement: "Titles to be announced.", contact: "Get in touch", skip: "Skip to content", top: "Back to top",
    art: "A small sailing boat flies above a stormy sea as giant tentacles reach for it.",
  },
  fr: {
    nav: ["Studio", "Jeux", "Contact"], headline: ["L’imaginaire", "prend vie"],
    intro: "Nous sommes un petit studio indépendant autofinancé. Nous créons des jeux pour vous faire vivre ce que vous avez toujours eu envie de faire.",
    title: ["Petite équipe.", "Esprit indépendant."], about: "Nous partons des motivations des joueurs, expérimentons de nouvelles idées et suivons le plaisir de jouer.",
    games: "Nos jeux", announcement: "Titres à annoncer.", contact: "Nous contacter", skip: "Aller au contenu", top: "Haut de page",
    art: "Un petit voilier s’envole au-dessus d’une mer agitée tandis que des tentacules géants tentent de l’atteindre.",
  },
}

export default function Page() {
  const [language, setLanguage] = useState<Language>("en")
  const c = copy[language]
  useEffect(() => { document.documentElement.lang = language }, [language])
  const paper = { backgroundImage: `url("${withBasePath("/assets/studio-paper.webp")}")` }
  return (
    <div className="pact-site" style={paper} lang={language}>
      <a href="#main" className="pact-skip">{c.skip}</a>
      <div className="pact-page">
        <header className="pact-header">
          <a href="#" className="pact-wordmark" aria-label="Fiction Pact Studio">FICTION PACT<span>STUDIO</span></a>
          <nav aria-label={language === "en" ? "Main navigation" : "Navigation principale"}>
            {["studio", "games", "contact"].map((id, i) => <a key={id} href={"#" + id}>{c.nav[i]}</a>)}
          </nav>
          <div className="pact-languages" aria-label="Language / Langue">
            {(["en", "fr"] as const).map(l => <button key={l} type="button" aria-label={l === "en" ? "English" : "Français"} aria-pressed={language === l} onClick={() => setLanguage(l)}>{l.toUpperCase()}</button>)}
          </div>
        </header>
        <main id="main">
          <section className="pact-hero" aria-labelledby="hero-title">
            <div className="pact-art">
            <Image className="pact-sea" src={withBasePath("/assets/studio-sea.webp")} alt={c.art} width={1536} height={1024} priority sizes="(max-width: 700px) 100vw, 1440px" />
            <Image className="pact-seal" src={withBasePath("/assets/studio-logo.png")} alt="Fiction Pact Studio" width={1024} height={1024} priority sizes="(max-width: 700px) 145px, 400px" />
            </div>
            <div className="pact-hero-copy">
              <h1 id="hero-title"><span>{c.headline[0]}</span><span>{c.headline[1]}</span></h1>
              <p>{c.intro}</p>
            </div>
          </section>
          <section className="pact-studio" id="studio" aria-labelledby="studio-title">
            <div><h2 id="studio-title">{c.title.map(line => <span key={line}>{line}</span>)}</h2><p>{c.about}</p></div>
            <Image src={withBasePath("/assets/studio-branch.webp")} alt="" width={700} height={530} className="pact-branch" sizes="(max-width: 700px) 45vw, 500px" />
          </section>
          <PirateRaftSection language={language} />
        </main>
        <footer className="pact-footer" id="contact" aria-label={c.contact}>
          <a href="#" aria-label={c.top}>Fiction Pact Studio</a>
          <div>
            <a href="mailto:fictionpactstudio@gmail.com">fictionpactstudio@gmail.com</a>
            <a href="https://www.youtube.com/channel/UC99g5pCksSm-FahoSBXueNg" target="_blank" rel="noreferrer">YouTube</a>
            <a href="https://www.tiktok.com/@fictionpactstudio" target="_blank" rel="noreferrer">TikTok</a>
            <a href="https://www.twitch.tv/fictionpactstudio" target="_blank" rel="noreferrer">Twitch</a>
            <a href="https://www.reddit.com/user/fictionpactstudio/" target="_blank" rel="noreferrer">Reddit</a>
            <a href="https://www.linkedin.com/company/fiction-pact-studio/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://discord.gg/Y5e4Qpxf" target="_blank" rel="noreferrer">Discord</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
