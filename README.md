# Awesome Room-Link & Open-Web Browser Games

A curated directory of **zero-install browser games** (private room-link party games, `.io` arenas, WebGL driving physics originals, and cozy creative toyboxes) that run natively in desktop or mobile browsers—plus a zero-dependency Node.js CLI for checking **iframe embedding & WebGL `SharedArrayBuffer` headers**.

---

## Why Many Flagship Web Games Cannot Be Embedded in Third-Party Portals

Modern commercial and indie HTML5/WebGL games frequently ship strict HTTP headers:

- `X-Frame-Options: DENY` or `SAMEORIGIN`
- `Content-Security-Policy: frame-ancestors 'none'` or `'self'`
- `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp` (required by browsers to unlock `SharedArrayBuffer` for multi-threaded Godot 4, Unity WebGL, and WASM physics engines)

When low-effort game aggregators wrap these titles in unauthorized `<iframe>` tags, players hit broken grey boxes, blocked WebSocket auth cookies, or broken pointer-lock controls. The healthy open-web pattern is **Verified Directory Indexing**: testing controls, hardware requirements, and room-link flows, then sending players directly to the developer's official origin.

### Inspect Any Game URL Locally

```bash
node scripts/check-iframe-policy.mjs https://skribbl.io https://slowroads.io
```

**Direct-link example.** [Purr Pier](https://purrpier.com/) is a free Phaser fishing MMO. Players meet in a public world on mobile or desktop. Open it in a new tab so the browser can load the game.

| URL | HTTP | X-Frame-Options | CSP frame-ancestors | COOP / COEP (SharedArrayBuffer) | Recommendation |
|---|---:|---|---|---|---|
| https://purrpier.com/ | 200 | `DENY` | `frame-ancestors 'none'` | `—` / `—` | **Directory Profile Only (Blocks 3rd-party iframe)** |

---

## 1. Private Room-Link Multiplayer & `.io` Classics

Zero-signup browser games where one host creates a room URL and drops it into Discord, Slack, or Zoom:

- **Skribbl.io** — Classic turn-based drawing and word-guessing party rooms (up to 20 players, custom word lists).
- **Gartic Phone** — "Telephone" drawing party game with hilarious animation & prompt-mutation modes.
- **JKLM.fun (BombParty & PopSauce)** — Fast syllable word-bomb survival and trivia rooms.
- **Codenames Online** — Official Czech Games Edition browser room adaptation for two-team word deduction.
- **TETR.IO** — High-framerate competitive stacker with custom private lobbies (`ZEN`, `40 LINES`, `VERSUS`).
- **Krunker.io / Shell Shockers / Ev.io** — Low-latency browser FPS arenas with shareable match codes.
- **HaxBall** — 2D physics team football/hockey powered by WebRTC peer-to-peer rooms.
- **OpenGuessr / WorldGuessr** — Free browser geography & Street View deduction alternatives.

> Full 24-game verified profiles, control maps, and scenario comparisons:
> - **[Playdica Web & .io Games Directory](https://playdica.com/directory)**
> - **[Best Room-Link Multiplayer Browser Games (Discord & Team Calls)](https://playdica.com/alternatives/room-link-multiplayer-browser-games)**
> - **[Free GeoGuessr Browser Alternatives](https://playdica.com/alternatives/free-geoguessr-alternatives-browser)**
> - **[Directorio en Español de Juegos .io y Salas Privadas](https://juegoswebzone.com/directorio)**

---

## 2. Open-Web Driving Physics & Time-Trial Originals

Standalone WebGL driving sims and community track builders that push browser 3D rendering:

- **Slow Roads** — Procedural endless zen driving simulator built in Three.js with dynamic weather and vehicle switching.
- **PolyTrack** — Millisecond-precision low-poly stunt time-trial racer with shareable track codes and ghost replays.
- **HexGL** — Futuristic anti-gravity WebGL tribute to Wipeout and F-Zero.

> More browser drift, parking telemetry, and unblocked motorsport sims: **[DriveGamesHub Motorsport Cockpit](https://drivegameshub.com/)**

---

## 3. Cozy Creative Web Toyboxes & Avatar Makers

No-timer, zero-stress creative sandboxes and character studios on the open web:

- **Picrew** — Layered illustration and OC avatar maker platform created by independent artists.
- **Townscaper (Web Demo)** — Oskar Stålberg's procedural island-town architecture toybox in WebGL.
- **Sandspiel** — Falling-sand cellular automata physics canvas built with Rust + WebAssembly.
- **Chrome Music Lab (Song Maker)** — Visual grid sequencer and Web Audio synth experiments.
- **Kleki** — Lightweight browser painting studio with pressure sensitivity and layer blending.
- ** Neal.fun (Infinite Craft)** — Endless word/concept alchemy sandbox.

> Curated cozy creative profiles & playable dress-up studios: **[GirlGameHub Cozy Web Directory](https://girlgamehub.com/cozy-directory)**

---

## 4. Submitting an Indie Web Game

Built an HTML5, WebGL, Three.js, PlayCanvas, Phaser, or Godot Web game?
- Open a pull request adding your official HTTPS URL and header check output to this repository, or
- Submit directly for directory verification & grab an embeddable SVG badge at **[Playdica Indie Game Submission](https://playdica.com/submit)**.

## License

MIT
