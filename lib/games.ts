// Add confirmed public game destinations here as they become available.
export const pirateRaft = {
  title: "Pirate Raft: Crew Survival",
  cover: "/assets/pirate-raft-cover.webp",
  youtubeVideoId: "4bFx81oKvfw" as string | null,
  destinations: [
    { id: "web", name: "Play & install", href: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/play/pirate-raft/launch.html`, icon: "/play/pirate-raft/icon-192.png" },
    { id: "itch", name: "itch.io", href: "https://fiction-pact-studio.itch.io/pirate-raft-crew-survival", icon: "/assets/platforms/itchio.svg" },
  ],
}
