# 1945 Sky Assault

A complete, self-contained WWII vertical arcade shooter inspired by the classic **1945** series. Fly the twin-boom **P-38 Lightning** through 50 hand-tuned campaign stages, blast through endless survival waves, and keep looping the war with tougher enemies and veteran bonuses.

Everything is procedural â€” **no external images, fonts, or audio files**. The game is a single HTML5 Canvas application that runs directly in a browser, online or offline.

---

## Run It

### Option 1 â€” Double-click (simplest)
Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari). It works from `file://` with no server or build step.

### Option 2 â€” Local server (recommended for mobile testing)
From this folder:

```powershell
# Python
python -m http.server 8080

# or Node (if installed)
npx serve .
```

Then open `http://localhost:8080` on your computer, or `http://<your-pc-ip>:8080` on a phone on the same Wi-Fi.

The game is portrait **9:16** and scales to fit any screen.

---

## Controls

| Action | Desktop | Mobile |
| :--- | :--- | :--- |
| Fly | Arrow keys / WASD / drag with mouse | Drag anywhere on the play field |
| Fire | Automatic | Automatic |
| Super Bomb (unlimited) | `B` / `Space` or tap the bomb button | Tap the bomb button (bottom-left) |
| Overdrive Shield (unlimited) | `S` / `Shift` or tap the shield button | Tap the shield button (bottom-right) |
| Pause | `P` / `Esc` / window blur | Pause button on the HUD |

Bombs and shields are **unlimited** (no ammo count, no cooldown). Pressing the shield key
refreshes a 5-second invulnerability bubble, and bombs can be fired repeatedly to clear
enemy fire and hit every enemy on screen.

The P-38 fires continuously. Collect power-ups dropped by enemies:

- **P** â€” weapon level up (up to 5 streams)
- **B** â€” extra super bomb
- **S** â€” temporary shield
- **Coin** â€” bonus gold

---

## Features

### Campaign
- **50 stages** across five theatres: European Woodland, Pacific Atolls, Desert Basin, Naval Fleet, and Alpine Fortress.
- **Boss at the end of every stage**; every 5th stage is a tougher flagship.
- Three boss archetypes with **independently destructible engines, turrets, and a central core**:
  - Heavy Bomber (4 engines)
  - Twin-Boom Gunship (2 engines + turrets)
  - Sky Fortress final boss (4 engines + 2 turrets + spiral fire)
- Star ratings based on remaining hull (1â€“3 stars).
- Difficulty scales every level: enemy HP, speed, fire rate, bullet speed, and wave size.

### Infinite Loops
- Clear stage 50 to unlock the next **loop**.
- Each loop adds **+15% enemy HP** (capped at 6Ã—), more enemies, faster fire, and a **Veteran Rank** (+10% player damage per loop).
- Loop 2+ replays all 50 stages with the full difficulty curve and reduced repeat-clear rewards.
- The loop count is unlimited; scaling caps keep deep loops hard but passable.

### Endless Survival
- Infinite waves with a boss every 5 waves.
- `1.055^wave` HP scaling, escalating bullet speed and fire rate.
- Best endless score is saved.

### Hangar & Progression
- **4 aircraft**: P-38 Lightning (free), Spitfire Mk IX, P-51 Mustang, F4U Corsair â€” each with distinct damage, fire rate, speed, and hull.
- **4 upgrade lines** (25 / 25 / 8 / 8 levels): Main Cannon, Hull Armor, Super Bomb, Wingmen.
- Earn coins from kills, stage clears, and first-clear bonuses.
- Earn gems from loop clears (25 per loop) and convert 10 gems â†’ 500 coins.
- Rewarded ads are simulated offline for **revive** and **2Ã— stage coins**.

### Hard Mode (current build)
- **Enemies are much larger than the player** and substantially tougher (2.1Ã— sprite scale, ~2.4Ã— HP, faster fire cadence, higher bullet damage).
- **Power-ups matter:** every **P** pickup raises weapon level *and* grants a permanent (per-run) **+12% damage stack** (up to +180%). Strong enemies are meant to be broken by collecting power.
- **Scaling:** HP scales per level/loop (capped), fire rate/bullet speed/bullet damage ramp harder, and later waves inject more mixed enemy classes.
- **Player bullets shoot down enemy bullets** on contact, letting skilled fire lanes punch through dense patterns. Player bullets pass through and keep flying.
- **Bosses are brutal:** higher HP, more radial/fan/spiral bullets, faster patterns, and enraged phases below 30% core HP.
- **Unlimited funds:** coins and gems are kept topped up, so every plane and upgrade can be bought immediately.
- The game is tuned to be **hard but clearable** with maxed upgrades, collected power, and smart movement.

### Presentation
- Procedural P-38, enemy fighters, bombers, bosses, bullets, explosions, smoke, and power-ups.
- Five pre-rendered parallax terrain themes with roads, forests, islands, dunes, ships, and snow.
- Screen shake, hit flashes, boss death sequences, and adaptive HUD.
- **Custom looping background track:** `audio/theme.mp3` (the supplied "Embers on the Flagstone" edit), played through an HTML audio element at increased volume.
- Procedural WebAudio SFX for guns, explosions, alarms, and pickups.
- Settings for music, SFX, screen shake, and colorblind bullet shapes.
- Local save via `localStorage` (coins, gems, planes, upgrades, stars, loops, records, settings).

---

## Project Structure

```
1945-sky-assault game/
â”œâ”€â”€ index.html          # App shell and all DOM screens
â”œâ”€â”€ css/
â”‚   â””â”€â”€ style.css       # Military arcade theme, responsive 540Ã—960 stage
â”œâ”€â”€ audio/
â”‚   â””â”€â”€ theme.mp3       # Supplied looping background track
â”œâ”€â”€ js/
â”‚   â”œâ”€â”€ utils.js        # Math, RNG, save/load, unlimited funds, helpers
â”‚   â”œâ”€â”€ data.js         # Planes, upgrades, balance, theatres, stages, bosses
â”‚   â”œâ”€â”€ audio.js        # HTML audio BGM + procedural WebAudio SFX
â”‚   â”œâ”€â”€ sprites.js      # Procedural art and parallax background
â”‚   â”œâ”€â”€ entities.js     # Player, Bullet, Enemy, Boss, PowerUp, Particle
â”‚   â”œâ”€â”€ game.js         # Game engine, spawning, collisions, HUD, render loop
â”‚   â””â”€â”€ main.js         # UI controller: menus, hangar, campaign, ads, settings
â””â”€â”€ README.md
```

### Technical Notes
- Fixed logical resolution **540Ã—960**; canvas backing store **1080Ã—1920** (DPR 2).
- Classic `<script>` tags (no ES modules) so the game runs from `file://`.
- Save key: `sky1945.save.v2` in `localStorage`.
- No network calls; fully offline after load.

---

## Tips

- Keep moving â€” enemy bullets are aimed at your position, and your shots only cancel bullets they actually touch.
- Collect every **P**: each one adds a permanent damage stack for the stage and is the main way to break big enemies.
- Use your fire lanes as a shield: line up with the densest bullet streams to cancel them, then slide aside.
- Destroy boss engines first: each destroyed engine removes a bullet emitter and weakens the boss.
- Save a super bomb to clear the screen when the boss enrages (below 30% core HP).
- With unlimited funds, max **Main Cannon** and **Hull Armor** in the hangar before pushing high stages.
- On loop 2+, Wingmen add real DPS; keep them active and keep collecting power.

