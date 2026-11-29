# Mothership Command

A real-time space strategy game played in the browser. Command a mothership, build a fleet, form your squads into battle lines, and fight AI worlds for the mining planets and for **Aurum**, the rich planet at the centre of every map.

**Version 1.4.2**

## Play

Open the live site, or download `index.html` and open it in any modern browser. There is nothing to install, and the game runs fully offline.

## Game modes

- **1v1**: you against one AI world.
- **All Worlds at War**: free-for-all with up to 8 worlds.
- **Custom**: choose every world's race and team, and who your allies are.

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

The game is plain HTML, CSS and JavaScript, with no dependencies. All art and sound are generated procedurally in code.

- `src/page.html`: markup and styles
- `src/01-data.js` to `src/06-ui.js`: data, graphics, audio, game logic, rendering and UI
- `build.py`: joins the sources into `index.html`

```
python3 build.py
```

Commit the rebuilt `index.html`. Vercel serves it as a static site.
