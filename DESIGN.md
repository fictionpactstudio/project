# Fiction Pact Studio website

Approved direction: Suspension of Disbelief, flying boat above a tentacled sea, black and vermilion linocut on warm cream paper. User approval covers the selected concept, not public deployment.

Source concept: C:/Users/Sebastien/.codex/generated_images/01a20909-9931-7eb3-9274-ad65511565c9/exec-b754d447-b23a-4e9d-93b9-5eeb78612702.png.

Generated hero and botanical sources: exec-1b50a7f1-41fe-498e-a96b-6d16526752b8.png and exec-edd96a95-8256-43c6-a409-e9c32abe80f9.png in the same directory. WebP exports in public/assets/studio-*.webp. Original studio emblem remains public/assets/fplogo_black.png. Anton and Inter are loaded through next/font.

Studio positioning: small, self-funded, experimental; games built around player motivations. French headline approved December 15, 2026: « L’imaginaire prend vie ». English remains “Suspension of disbelief”.

Pirate Raft section: local review draft requested December 15, 2026. Existing approved cover, minimal bilingual description and four gameplay features, itch.io early-access destination, CrazyGames submitted status. Do not imply a CrazyGames release. Add future confirmed play destinations in `lib/games.ts`. Gameplay embedding is click-to-load through youtube-nocookie.com; User-confirmed gameplay video: https://youtu.be/4bFx81oKvfw, configured as `youtubeVideoId` in `lib/games.ts`. itch.io icon from Simple Icons, https://cdn.simpleicons.org/itchdotio. Cover derived from Raft's saved marketing layout export without composition changes. Section files and metadata are local only pending review.

Live bilingual copy is in app/page.tsx. Appearance is in app/globals.css. Existing Next.js static export and GitHub Pages base-path handling remain. Local preview: port 4185. Publication requires the user's explicit approval after local review.

December 23 update requested: remove the CrazyGames submitted label in both languages. Footer links include the studio YouTube channel, TikTok, Twitch, Reddit, LinkedIn, Discord and email. Live metadata already uses the small, self-funded studio description and contains none of the authenticity, innovation or passion phrases.

Logo alignment: hero illustration and transparent seal share the `.pact-art` container. Seal center is anchored at 82.2% / 26.5% of the native illustration, so viewport or language changes cannot move it independently. Crop/scale the artwork container as one unit.


December 27, 2026: user requested a playable, installable version on the studio site. The game section now links to `/play/pirate-raft/` through the configured Pages base path (Play & install / Jouer et installer). Public files are generated from Raft’s approved frozen 0.3.2 package, with a scoped PWA wrapper, existing cover icons and offline cache. Source, release provenance and verification scripts remain in the private Raft checkout. Portal saves are separate. No new artwork or branding composition.

December 27 install-bar revision: user requested removal of the persistent top bar and offline mention. Use one compact install action with an accessible × dismissal; remember dismissal locally, hide the whole bar on Play and in installed mode. Keep caching silent. This controls only our page, not ChatGPT or browser-owned navigation bars.

December 28, 2026: user authorized updating the installable web app to current shared gameplay. Raft's Studio build stages only compiled delivery files, retains the wrapper and save origin, and keeps the Valentine prototype behind ten Config-title taps plus its explicit debug button. Source, tests, staging backups and provenance remain in the private Raft checkout. The normal voyage catalog does not advertise the seasonal prototype.

December 28, 2026, cache recovery: add a same-origin update page for old offline installations. It activates the downloaded worker without clearing saved profiles. Future wrappers request updates only before Play and check other app windows first; cold installation activates normally without a reload. Shell files prefer the network with offline fallback. Game assets remain version-cached. The compiled gameplay stays 0.3.44 with Valentine behind ten Config-title taps.
