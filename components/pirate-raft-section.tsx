"use client"

import { useState } from "react"
import Image from "next/image"
import { pirateRaft } from "@/lib/games"
import { withBasePath } from "@/lib/base-path"
import type { Language } from "@/lib/language"

const copy = {
  en: {
    heading: "Our games", status: "Early access", subtitle: "A little raft. A lot of trouble.",
    description: "Build your raft, recruit a pirate crew and sail into trouble. Battle enemy captains and giant bosses, then cast a line for your next legendary catch.",
    features: ["Build and upgrade your raft", "Recruit and equip your crew", "Battle pirates and giant bosses", "Catch fish and discover recipes"],
    play: "Play in your browser", available: "Available on", pending: "CrazyGames · Submitted", watch: "Watch gameplay", close: "Close video",
    cover: "A pirate crew defends its raft against giant sea-monster tentacles.",
  },
  fr: {
    heading: "Nos jeux", status: "Accès anticipé", subtitle: "Petit radeau. Gros ennuis.",
    description: "Construisez votre radeau, recrutez un équipage pirate et partez à l’aventure. Affrontez capitaines ennemis et boss géants, puis lancez votre ligne pour une prise légendaire.",
    features: ["Construisez et améliorez votre radeau", "Recrutez et équipez votre équipage", "Affrontez pirates et boss géants", "Pêchez et découvrez des recettes"],
    play: "Jouez dans votre navigateur", available: "Disponible sur", pending: "CrazyGames · Soumis", watch: "Voir le gameplay", close: "Fermer la vidéo",
    cover: "Un équipage pirate défend son radeau contre les tentacules d’un monstre marin géant.",
  },
}

export function PirateRaftSection({ language }: { language: Language }) {
  const c = copy[language]
  const [watching, setWatching] = useState(false)
  const videoId = pirateRaft.youtubeVideoId
  return (
    <section className="pact-game-section" id="games" aria-labelledby="games-title">
      <div className="pact-game-heading"><h2 id="games-title">{c.heading}</h2><span>{c.status}</span></div>
      <article className="pact-game-card" aria-labelledby="raft-title">
        <div className="pact-game-media">
          {watching && videoId ? <div className="pact-game-player">
            <iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`} title={`${pirateRaft.title} · ${c.watch}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            <button type="button" className="pact-video-close" onClick={() => setWatching(false)} aria-label={c.close}>×</button>
          </div> : <>
            <Image src={withBasePath(pirateRaft.cover)} width={1440} height={810} alt={c.cover} sizes="(max-width: 900px) 100vw, 65vw" />
            {videoId && <button className="pact-watch" type="button" onClick={() => setWatching(true)}><span aria-hidden="true">▶</span> {c.watch}</button>}
          </>}
        </div>
        <div className="pact-game-copy">
          <h3 id="raft-title">Pirate Raft<span>Crew Survival</span></h3>
          <p className="pact-game-tagline">{c.subtitle}</p>
          <p>{c.description}</p>
          <ul>{c.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        </div>
        <div className="pact-game-platforms">
          <div><strong>{c.play}</strong><span>{c.available}</span></div>
          <div className="pact-game-links">{pirateRaft.destinations.map(destination => <a key={destination.id} href={destination.href} target="_blank" rel="noreferrer" aria-label={`${c.play} · ${destination.name}`}><Image src={withBasePath(destination.icon)} width={30} height={30} alt="" /><span>{destination.name}</span><span aria-hidden="true">↗</span></a>)}<span className="pact-game-pending">{c.pending}</span></div>
        </div>
      </article>
    </section>
  )
}
