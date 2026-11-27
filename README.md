# Mothership Command

A real-time space strategy game played in the browser. Command a mothership, build a fleet, form your squads into battle lines, and fight AI worlds for the mining planets and for **Aurum**, the rich planet at the centre of every map.

**Version 1.0**

## Play

Open the live site, or download `index.html` and open it in any modern browser. There is nothing to install, and the game runs fully offline.

## Game modes

- **1v1**: you against one AI world.
- **2v2**: you and an AI ally against two AI worlds.
- **All Worlds at War**: free-for-all with up to 8 worlds.

## Core ideas

- **Mothership**: builds every ship, repairs nearby ships and fires missiles. Lose it and you lose the match.
- **Squads and formations**: three squads (Alpha, Bravo, Charlie) fly Line, Spearhead, Pincer or Square. The formations counter each other in a cycle: Line beats Spearhead, Spearhead beats Pincer, Pincer beats Line. Square counters bombers.
- **Economy**: your home planet's output runs down over time. Claim mines, build colonies, and take Aurum (worth four mines) to keep growing towards the 200 supply cap.
- **Command Rating**: an Elo-style rating with ranks from Cadet to Fleet Admiral, plus S/A/B/C victory grades.

## Controls

| Action | Input |
|---|---|
| Select squad | `1` `2` `3`, or click it |
| Select mothership | `4` or `M` |
| Move | Right-click |
| Move and face a direction | Right-click and drag |
| Formations | `Z` Line, `X` Spearhead, `C` Pincer, `V` Square |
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
