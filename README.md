# Mothership Command

A real-time space strategy game played in the browser. Command a mothership, build a fleet, form your squads into battle lines, and fight AI worlds for the mining planets and for **Aurum**, the rich planet at the centre of every map.

**Version 1.1**

## Play

Open the live site, or download `index.html` and open it in any modern browser. There is nothing to install, and the game runs fully offline.

## Game modes

- **1v1**: you against one AI world.
- **2v2**: you and an AI ally against two AI worlds.
- **All Worlds at War**: free-for-all with up to 8 worlds.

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
