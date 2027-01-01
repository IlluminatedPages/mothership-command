# Mothership Command

A real-time space strategy game played in the browser. Command a mothership, build a fleet, form your squads into battle lines, and fight AI worlds for the mining planets and for **Aurum**, the rich planet at the centre of every map.

**Version 1.8.2 (3D)**

## Play

Open the live site, or download `index.html` and open it in any modern browser. There is nothing to install, and the game runs fully offline.

## Game modes

- **1v1**: you against one AI world.
- **All Worlds at War**: free-for-all with up to 8 worlds.
- **Custom**: choose every world's race and team, and who your allies are.

## What's new in 1.8.2

Balance pass on individual ships, measured with equal-supply test battles, then on the races with full matches.

- **Magma Crawler fix:** its flamethrower fired once per frame instead of at a set rate, so it did about 150 damage/s in tests at 30 fps and twice that at 60 fps. It now fires 5 bursts a second (25 damage/s to everything in the burst) at any frame rate, and does normal rather than triple damage to motherships and colonies. Lava starts at 25 damage/s (40) and grows to at most 200 (420), burns for 3 s after leaving it (6), and the Crawler has 800 hull (875).
- **Nerfs:**
  - Cannon Bomber: 280 alloy (was 250), 5 supply (4), 140 hull (170), 10 s reload (8.5).
  - Glacier Wright: sentries 5 damage (11), walls last 35 s (45).
  - Prism Lance: 145 damage (220). Dynamo: 32 damage (36).
  - Superweapons: EMP Pulse 5 s (8); Corrosion Cloud blast 40 (50); Meteor Strike 330 (420); Freeze Field blast 100 (120).
- **Buffs:**
  - Fighter: 58 hull (45), 5 damage (4). Cruiser: 170 hull (160). Flak: 150 hull (130).
  - Flagship: 600 alloy (700), 60 damage (40).
  - Bulwark: 26 damage (20). Spore Carrier: 900 hull (800), 25 damage (18), gas every 36 s (50) for 17/s (14). Tempest: 900 hull (800), 21 damage (18), storm every 30 s (36). Drone Mother: 900 hull (800), 19 damage (17), 23 drones (16).
  - Superweapons: Orbital Bombardment 220 per shell (170); Drone Swarm blast 110 (80); Prism Beam 200 (150).
- **Races:** damage values retuned around the new ships. In 448 full AI-vs-AI 1v1 matches: Gelida 56%, Procella 55%, Vulcania 54%, Terra 50%, Arida 50%, Acidus 48%, Gemma 43%, Electrum 43% (each ±5 points).

## What's new in 1.8.1

- **Final race balance:** every race now wins 43–57% of its full AI-vs-AI matches (figures below).
- **Long battles always end with a winner:** reactor strain (from 15 minutes) is stronger, to match the tougher motherships, and if the last motherships would fall at the same instant the larger fleet wins.

## What's new in 1.8

- **3D view:** every race's motherships, ships and unique units are now lit 3D models, along with planets, moons, colonies, black holes, weapons and superweapons, seen from a tilted camera. Settings > View switches back to the classic flat view, and the game uses it automatically on devices without WebGL.
- Ship pictures in the menus are still 2D, and ship skins are not shown in the 3D view yet.
- **Races rebalanced with full matches.** Earlier tuning used fleet battles only; full matches with motherships and an economy showed Terra winning 90%. Each race now has its own damage-taken and damage-dealt values (`RB` in `src/01-data.js`), shown in its trait text.
  - Tournament (336 full AI-vs-AI 1v1 matches): Electrum 57%, Gelida 54%, Arida 52%, Acidus 50%, Gemma 50%, Terra 48%, Procella 46%, Vulcania 43% (each ±5 points).
- **Longer 1v1s that reach the higher tiers:**
  - In two-world battles each world has a mine of its own beside its home planet.
  - **Home guard:** ships within 1,100 of their own home planet take 30% less damage.
  - Motherships: 5,400 hull (was 3,600), stronger guns and missiles, and faster fleet repair.
  - Cheaper, faster tiers: Tier 2 300 alloy / 15 s, Tier 3 600 / 25 s, Tier 4 1,100 / 35 s.
  - In two-world battles, an outnumbered AI (Normal and Hard) holds its home mine and rebuilds, for up to two minutes at a time.
  - Median AI-vs-AI 1v1: 8.7 minutes (was 5.8); Tier 4 is reached in 65% of matches (was 0%).
- **Cooler phones:** 60 fps cap on phones and tablets, Medium quality by default there, and a **Battery saver** setting (30 fps, simpler graphics) on every device.
- **Mining moons have Latin names:** Fortuna, Victoria, Concordia, Constantia, Prudentia, Fides, Spes, Pax and Gloria.
- On desktop, battle messages moved to the top centre, so the Event log button no longer covers them.

## What's new in 1.7.1

- **Flagship:** one per world, now a command carrier: 2,600 hull, 40% less damage taken, repairs nearby ships and itself, fires at up to 4 targets, +35% squad damage. 700 alloy, 10 supply.
- **Magma Crawler:** range 600 (was 1,050); its bursts now damage motherships and colonies.
- **Cloak** also hides the mothership's supply lines.
- The production queue shows progress on every busy bay.

## What's new in 1.7

- **Magma Crawler flamethrower:** a stream of fire reaching 1,050 (the same reach as Gelida's wall sentries) that bursts on impact, damaging every enemy within 80; strongest within 350. It still leaves its lava trail.
- **Balance pass:**
  - Gemma reflects 18% (was 28%) and its Prism Lance blast deals 30% (was 50%); the 1,000 throw stays.
  - Electrum: Dynamo bolt 36 damage (was 45); capacitor shields 10% (was 12%).
  - Procella: 20% faster; its storms also cut enemy range by 15%.
  - Arida: fighters cost 10% less; drones deal 25% more damage.
  - Tournament (168 AI-vs-AI battles per race): Electrum 60%, Arida 58%, Vulcania 53%, Procella 48%, Gelida 47%, Acidus 46%, Terra 44%, Gemma 44%.

## Safety and privacy

- Runs entirely in the browser: no accounts, no cookies, no analytics or trackers, no downloads, no network requests during play.
- Saves only your settings, records and custom-battle setup in your browser's local storage; nothing leaves your device.
- The only third party contacted is Google Fonts, for the typefaces (this shares your IP address with Google, as any site using Google Fonts does).
- A strict security policy lets the page run only its own script, blocks framing by other sites, and denies camera, microphone, location, payment and USB access.
- **Reduce flashing** (Settings) softens bright flashes and stops strobing lights; it is on automatically if your device asks for reduced motion, which also stops screen shake.
- The game pauses when you switch tabs; on phones and tablets the menu's background battle runs at half frame rate to save battery.

## What's new in 1.6

- **Acidus reworked:**
  - Corrosion: acid also makes the target take +6% damage from every source, stacking up to 3 times (+18%).
  - Cheapest race: every Acidus unit costs 7% less (other races pay full price).
  - Its acid (Spore Carrier gas lines and the Corrosion Cloud) now heals your own and allied ships inside it (2% hull per second) and they take 15% less damage.
  - Enemy damage from the gas is now 20/s, up from 8.
  - Acid on hit: 2 damage/s. Spore Carrier: every 50 s, 10 s line.
- **Vulcania reworked:**
  - Lava (Magma Crawler trails, Meteor Strike fields) heals your own and allied ships inside it (2% per second, 15% less damage taken).
  - Enemies in lava take damage that grows by 60% every second they stay in it (30/s at first, up to 420/s).
  - Lava and Magma Crawlers melt Gelida's ice walls, and Vulcania shots deal triple damage to them.
- **Electrum: capacitor shields.** Every Electrum ship carries a shield worth 12% of its hull that absorbs damage first and recharges after 5 s without being hit (blue shimmer).
- **AI battle doctrine:**
  - Fleet mixes and formations counter the enemy's race; for example, it spreads out against beams, gas and storms and brings flak against Arida swarms.
  - Squads step out of enemy acid, lava, storms and superweapon warning circles.
  - Outgunned squads fall back toward their mothership to regroup.
  - Damaged squads heal on friendly acid or lava.
  - Ships focus fire on unique units, flagships and wounded or debuffed targets.
- **Terra:** the toughest hulls in the game (35% less damage). Ships that are not moving deal +15% damage and get +10% range. Every Bulwark hit bursts onto enemies within 140 for 45% damage.
- **Electrum Dynamo:** a heavy bolt every 3 s that chains visible lightning to every enemy within 240 and through the target's squad (within 600), shocking them to one-fifth speed for 0.6 s (re-shock after 4 s). 20% of hits chain.
- **Gemma Prism Lance:** the impact blasts every enemy within 220 for 50% damage and throws them about 1,000 along the shot; it sees through cloaks within 900, and revealed ships show an eye. Gemma reflects 28%.
- **Arida:** drones take normal (not triple) damage from flak and have +50% hull; Arida fighters take half the flak bonus; Arida builds twice as fast.
- **Procella** 15% faster.
- **Balance pass:** Dynamo's slow now hits only ships within 240 of the target (the rest of the squad still takes the lightning); capacitor shields 12%; Acidus gas 14/s and allies in acid take 10% less damage; Gelida sentries 11 damage; Vulcania lava starts at 40/s, death burst 11%, Magma Crawler hull 875; Tempest storm radius 550, slows enemies 20% and cuts their damage 45%; Arida hulls take 13% less damage and the Drone Mother launches 16 drones every 20 s; the AI brings less extra flak against Arida. Two tournaments (280 AI-vs-AI battles per race): Electrum 64%, Gemma 56%, Acidus 53%, Arida 48%, Vulcania 46%, Gelida 46%, Procella 45%, Terra 41%.

## What's new in 1.5.2

- **Glacier Wright ice walls block only enemies:** your own and allied ships pass through them and fire through them freely.
- **Wall sentries:** three times the range (1,050) and damage (15 per frost bolt); icy bolts with a frost burst and a brief chill on the target.
- **Ally orders always reachable:** the Production panel no longer covers the top-right panel on desktop, tablets or phones.
- **Clearer names:** Electrum's cruiser is now the Coil Cruiser, Gelida's the Floe, Vulcania's the Slagbreaker and Gemma's the Crystal Cruiser, so none shares a name with its race's unique unit.

## What's new in 1.5.1 (phones and tablets)

- **No more accidental scrolling or zooming in battle:** while a battle is on screen, the page is locked in place; pinch, double-tap and long-press no longer zoom, scroll or open menus. Panels that need scrolling (production, research, event log, dialogs) still scroll. Pinch-zoom works again on the menus.
- **Tablets** get a full-screen layout (no black bars), larger text and buttons, and a command bar that sits between the minimap and the production panel.
- **Phones** get larger text and buttons; in portrait, full-width bars top and bottom with the Build button floating just above the command bar.
- Desktop browsers with a mouse are unchanged.

## What's new in 1.5

- **Stronger unique units:** about 40% more hull, much higher damage and faster abilities:
  - Bulwark heals 32/s.
  - Spore Carrier every 40 s; Tempest every 36 s; Glacier Wright every 36 s.
  - Dynamo surges every 30 s for 10 s.
  - Drone Mother launches 12 drones every 25 s.
  - Prism Lance hits for 220 at range 680.
- **Faster battles:** every ship moves 1.5× faster than in 1.4.2 (motherships included).
- **Epic ship rendering:** a rim light that stays on the sun side as ships turn, engine light ribbons in each race's colour, pulsing reactor cores, blinking running lights, a glowing keel at Tier 2+, a lit prow at Tier 3+ and gold at Tier 4, a gold halo on veterans, sparks on heavy hits, and race signatures (Gelida frost, Vulcania embers, Electrum arcs, Gemma glints, Procella wind streaks, Acidus drips, Arida dust, Terra searchlights). These switch off automatically in very heavy battles.
- **Ally orders** (`K`, or Ally orders in the top-right panel, when you have AI allies): pick one ally, then **Defend** or **Attack** a spot you click, **Follow** one of your squads, or **Release** it. It sends its main fleet and keeps its home-defence squad; it pulls back if its mothership drops below 35% hull. Orders show as flags on the map.
- **AI production fixed:** AI worlds now put ships first, researching or saving for a tier only with a real fleet and no enemy close.
- **Late-game income:** from 8 minutes, every home planet's output rises to 14 alloy/s (it had fallen to 7), so worlds that lost their mines can still fight.
- **Race balance** (re-tuned for the faster ships): Terra 25% less damage; Acidus acid 2.6/s and Spore gas 8/s; Gemma reflects 24% and Prism Lance winds up in 0.9 s; Electrum chains 40% of hits; Vulcania bursts for 9% of hull; Procella 10% faster; Gelida slows by 20%; Arida builds 80% faster and its drones live 30 s. Win rates across the last four round robins (112 duels per race each) varied from run to run, between about 38% and 68%; no race stayed on top or at the bottom.
- **Superweapons evened out:** Prism Beam 150 damage and narrower; Drone Swarm opens with a warp blast and brings 24 drones; Freeze Field deals 120; Orbital Bombardment and Meteor Strike warn for less time (0.9 s and 1.2 s).
- **Superweapon targeting preview:** while aiming, the blast area follows the cursor and every enemy it would hit is ringed, with a count.
- **Grander ascension:** a flash and fanfare on reaching Tier 4, a brighter halo, light rays and a larger crown. Each superweapon has its own sound.
- **Smarter AI:** every AI style now reaches Tier 3 and Tier 4 eventually; AI research starts earlier and keeps pace; AI motherships escort their main squad late in the battle.
- **Battle report** after every match: each world's ships built, kills, losses, tier, research and superweapon use, plus a fleet-size timeline.
- **Home menu:** Quick battle (one click with your last setup), a three-card briefing for the chosen race (trait, unique unit, superweapon), a battle summary above Launch, and a "New" strip.
- **Colour-blind colours** (Settings): a palette that stays distinct for common colour-vision deficiencies.
- **Phone:** slimmer command bar and research panel.
- **Performance:** quality drops one step automatically during very heavy battles and returns when they ease.
- **Fixes and security:**
  - Fixed a crash when a ship selection was emptied by losses.
  - A superweapon aim now cancels when you select something else.
  - A cancelled build refunds what you actually paid.
  - The page's security policy now allows only the game's own script (by hash), not any inline script.

## What's new in 1.4.2

- **Tier 4: the Ascended Mothership** (1,500 alloy, 45 s): +50% hull, a gold crown and a race superweapon (`R`, then click a target; range 2,600; recharge 90 s):
  - Terra **Orbital Bombardment**, Arida **Drone Swarm**, Acidus **Corrosion Cloud**, Gemma **Prism Beam**, Electrum **EMP Pulse**, Vulcania **Meteor Strike**, Procella **Hurricane**, Gelida **Freeze Field**.
  - Bombardments and meteors show a warning circle first. AI worlds ascend and fire their superweapons too.
- **Research tree** (Production panel → Research): nine steps, one at a time, in order. Rows with Attack / Defense / Speed +5% are a choice of one. Other steps: mothership hull +5% (×2), unit cost −10%, Tier 1 range +10%, Tier 2 range +10%, Tier 3 attack +10%.
- **Mothership self-repair you can see:** 12 hull per second, moving or not, whenever it hasn't been hit for 4 s. It stops for good when reactor strain begins at 15 minutes.
- **Mothership escort** (`E` with the mothership selected): assign it to a squad and it follows 300 behind that squad's line. Press again to cycle squads or release it; a direct move order also releases it.
- **Every flagship joins its squad's formation.** The first leads the centre of the line; the rest stand in the line with the cruisers. Before, only the first one took a place in formation.

## What's new in 1.4.1

- **Premium look:** softer, rounded hulls with a bevelled rim light and gilded edge trim; gentler outlines; motherships carry a turning gold ring.
- **Unique units stand out:** 40% larger, with their own structures (pods, spines, rings, blades), an animated aura and a gold name plate when zoomed in.
- **Gilded interface:** ivory-gold Cinzel titles, gold hairline borders and a gold Play button.
- **Faster battles:** all ships move twice as fast.
- **Supply cap 500** for every world (a shared 2,400 above four worlds), with larger sources: 80 base, +25 per mine, +15 per colony, +70 per tier.
- **Custom battles** replace 2v2 in the menu.
- **Automatic volleys** are on by default for every player and AI.
- **Race buffs:** Terra hulls take 30% less damage; Arida drones don't affect morale and Arida builds faster; Spore Carrier gas line (1,600 long); Prism Lance knockback beam; Dynamo surge (radius 600) with charged shots; Magma lava trail; Tempest storm deals hull damage; Glacier Wright ice walls with icicle sentries and no wall limit.
- **Balance check:** an 8-race round robin (56 duels per race) at the new settings ranged from about 39% to 59% wins, within run-to-run noise.

## What's new in 1.4

- **Galactic events** (Settings: Off / Calm / Chaos):
  - **Black holes:** a linked pair that teleports ships across the map and moves every 3 minutes, with a warning first.
  - **Solar flares:** shields and Brace fail for 20 s.
  - **Comet storms:** a warning line, then a comet that destroys ships in its path.
- **No limits on flagships or unique units.** Their support effects don't stack on the same ship.
- **Automatic volleys** (`A`): squads hold fire and release rapid 50%-charge volleys on their own. The AI uses them too.
- **Per-race rank symbols:** Terra chevrons, Arida pyramids, Acidus droplets, Gemma diamonds, Electrum bolts, Vulcania flames, Procella spirals and Gelida snowflakes.
- **Stronger AI:**
  - Parallel shipyard bays (more with each tier) let it spend its income, so it now fields large fleets.
  - It uses unique units in its main assault and uses abilities more often.
  - New tactics: Blitz, and Multi-raid with several detachments.
  - Each race has its own tactical leanings.
- **Lore:** the war for Aurum and a history for each race, under Units & worlds.
- **Music:** an octave lower, darker and grander, with choir and low brass, and no hi-hats.
- **Late game:** from 15 minutes, motherships lose hull at an accelerating rate, so every match ends.

## What's new in 1.3

- **Races play differently.** Each race has a trait and a unique Tier 3 unit:

  | Race | Trait | Unique unit |
  |---|---|---|
  | Terra | 18% less damage taken | Bulwark: heals and empowers nearby ships |
  | Acidus | Hits leave acid damage over time | Spore Carrier: gas clouds that slow and burn |
  | Gemma | Reflects 12% of damage taken | Prism Lance: wide gamma beam |
  | Electrum | 20% of hits chain to a nearby enemy | Dynamo: +60% speed surge for nearby ships |
  | Vulcania | Ships burst on death, hurting enemies only | Magma Crawler: lava trail |
  | Procella | 15% faster ships | Tempest: storm that cuts enemy damage by 60% |
  | Gelida | Hits slow targets by 22% | Glacier Wright: ice walls that block shots |
  | Arida | Units cost 6% less | Drone Mother: launches drone swarms |

- **Tier 3** (now 800 alloy) also gives +15% range, except to cannon bombers and unique units.
- **Veteran ranks:** ships earn rank from kills (5 ranks, up to double damage), show chevrons, get names, and are worth bigger bounties.
- Race traits were tuned with round-robin fleet battles between every pair of races.

## What's new in 1.2

- **Mothership abilities:** a fleet **Shield** (30 s, half damage nearby) and a **Cloak** (60 s, unseen and untargetable). A long-range main gun and a wider repair aura reward bringing the mothership into battle, and the AI brings its own.
- **Pick individual ships:** shift-click or box-select ships (the Select button on phones). Picked ships leave their squad as detachments and can join any squad later. The AI scouts and reshuffles its squads the same way.
- **Finite resources:** each mine holds 4,500 alloy and Aurum holds 14,000. A depleted mine keeps its supply.
- **Event log:** an expandable feed of claims, colonies, waves and destroyed motherships.
- **Balance pass:** unit stats and counters tuned with cost-equal simulations. Testudo is now a defensive block whose outer ranks fire.
- **Look:** more detailed hulls and motherships, realistic planet lighting (relief, cloud shadows, twilight band), and a dimmer, subtler background.
- **Simpler home page** and a **phone layout** with a build drawer.
- **Audio:** a wider stereo score, clearer reverb, music that dips under big explosions, and muffled distant combat.
- **Security:** validated saved data, a Content Security Policy, and hardened response headers.

## What's new in 1.1

- **Eight races.** Pick your world on the home page. Each has its own hulls, unit names and mothership, with live effects: sand storms, acid, prismatic glints, lightning, embers, hurricane winds and frost.
- **Testudo formation** (`T`): the whole squad packed into full rows and columns. Tough against guns and fighters, slow, and vulnerable to cannon.
- **Cannon Bomber** reworked into line artillery: it aims, then fires a long shot that destroys every enemy ship on its line and damages motherships. Expensive, with a 9-second reload.
- **Fog of war**, available in Settings.
- **Bigger fleets:** a supply cap of 300 for every world. A colony on Aurum adds +50 supply.
- **Smarter, more aggressive AI:** more frequent attack waves, with tactics such as flanking, pincer, feint, siege, swarm and Aurum grabs. It also counter-builds against your fleet.
- **Reworked audio:** a softer, warmer score and mix, plus UI click and mothership selection sounds.

## Core ideas

- **Mothership**: builds every ship, repairs nearby ships and fires missiles. Lose it and you lose the match.
- **Squads and formations**: three squads (Alpha, Bravo, Charlie) fly Line, Spearhead, Pincer, Square or Testudo. The first three counter each other in a cycle: Line beats Spearhead, Spearhead beats Pincer, Pincer beats Line. Square counters fighters, and Testudo resists guns but is vulnerable to cannon.
- **Economy**: your home planet's output runs down over time. Claim mines, build colonies, and take Aurum (worth four mines) to keep growing towards the 300 supply cap.
- **Command Rating**: an Elo-style rating with ranks from Cadet to Fleet Admiral, plus S/A/B/C victory grades.

## Controls

| Action | Input |
|---|---|
| Select squad | `1` `2` `3`, or click it |
| Select mothership | `4` or `M` |
| Move | Right-click |
| Move and face a direction | Right-click and drag |
| Formations | `Z` Line, `X` Spearhead, `C` Pincer, `V` Square, `T` Testudo |
| Pick ships | Shift-click or Shift-drag (phone: Select, then drag); `G` toggles select mode |
| Detachments | `5`–`9` |
| Mothership Shield / Cloak | Select mothership, then `Q` / `W` |
| Mothership escort | Select mothership, then `E` (cycles squads) |
| Ally orders | `K` |
| Superweapon (Tier 4) | Select mothership, `R`, then click the target (`Esc` cancels) |
| Automatic volleys | `A` |
| Event log | `J` |
| Jump to last alert | `L` |
| Controls overlay | `?` |
| Abilities | `Q` Volley, `W` Rally, `E` Burn, `R` Brace |
| Build a colony on a selected mine | `B` |
| Pan / zoom | Arrow keys, middle-drag or screen edge / mouse wheel |
| Full screen | `F` |
| Jump to your mothership | `H` |
| Pause | `Space` |

## Development

The game is plain HTML, CSS and JavaScript, with one library, [three.js](https://threejs.org) (MIT License), bundled into the page for the 3D view. All art and sound are generated procedurally in code.

- `src/page.html`: markup and styles
- `src/01-data.js` to `src/06-ui.js`: data, graphics, audio, game logic, rendering and UI
- `src3d/`: 3D models, effects and engine. After changing them, run `npm install` once and then `npm run build` in that folder to rebuild `src/00-e3d.js`
- `build.py`: joins the sources into `index.html`, and writes the matching security policy (with the script's hash) into `vercel.json`

```
python3 build.py
```

Commit the rebuilt `index.html` and `vercel.json` together: if the hash in `vercel.json` is out of date, browsers refuse to run the game. Vercel serves it as a static site.

## Licence

Copyright 2026-2027 IlluminatedPages. Mothership Command is source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE.md). In short (the licence text is what counts):

- **You may** play, study, change and share the game, and your own versions of it, for any noncommercial purpose.
- **When you share it**, include the licence (or its link) and the `Required Notice` line at the top of `LICENSE.md`.
- **Commercial use**, such as selling the game or a version of it, needs separate permission from the copyright holder.

This covers the code and the art, sound and story text in this repository. It gives no trademark rights in the name "Mothership Command".

The bundled [three.js](https://threejs.org) library is not covered by it and stays under its own [MIT License](src3d/THREE-LICENSE.txt).
