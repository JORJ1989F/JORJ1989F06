# JORJ1989F06

Part of [JORJ-DOS](https://jorj1989f.github.io/JORJ1989F/). The games and apps are spread over JORJ1989F01 to JORJ1989F09 so that each repo stays under 1 GB. The front door, the library and the instruction books are in [JORJ1989F](https://github.com/JORJ1989F/JORJ1989F).

Produced by Jack Orville Rose Jr

How each game was made to load faster: [SPEED.md](SPEED.md)

This repo holds 23 games and apps, about 851 MB in all.

| Title | Folder | Extra files |
| --- | --- | --- |
| Apex Rally | `games/apex-rally/` |  |
| Card Arcade | `games/card-arcade/` | `game-data` branch |
| Cathedral of Light | `games/cathedral-of-light/` |  |
| Charlie West | `games/charlie-west/` |  |
| Chord Progression Pro | `games/chord-progression-pro/` |  |
| Elk River Bandit | `games/elk-river-bandit/` |  |
| Elk River Bandit Remastered | `games/elk-river-bandit-4k/` |  |
| Factory Floor Simulator | `games/factory-floor/` |  |
| Heron Knights | `games/heron-knights/` |  |
| Hollow Woods | `games/hollow-woods/` |  |
| Hollow Woods II | `games/hollow-woods-2/` |  |
| Lantern Woods | `games/lantern-woods/` |  |
| MultiPiP | `games/multipip/` |  |
| Nuuk Drone Sim | `games/nuuk-drone/` |  |
| Opening Monday | `games/opening-monday/` |  |
| OrigamiStudio | `games/origami-studio/` |  |
| Paper Cutout Cartoon Studio | `games/paper-cutout/` |  |
| Racing World - The Big One | `games/racing-world/` |  |
| TabForge X | `games/tabforge/` | `game-data` branch |
| Tide of Cinders | `games/tide-of-cinders/` |  |
| Verdigris Elsewhere | `games/verdigris-elsewhere/` |  |
| Vesperine | `games/vesperine/` |  |
| Volcano Ring 1974 | `games/volcano-ring-1974/` |  |

## Good to know

- Every game here loads `games/shared/gamekit.js` first. It adds the pause menu (the small button on the edge of the screen, F1, or hold Start), the sound and graphics settings, the iPhone and iPad controls, and the PIN pad that opens every level. What the PIN opens is in each game's own code (`window.GK_ALL`) and in `games/shared/unlocks.js`.
- `games/shared/` is code that games here share. The other repos have their own copy of `games/shared/`, so a change there has to be made in each one.
- The `game-data` branch holds the big maps, music, books and models. Games fetch them as they need them. Do not delete it.
- Some games load files from a neighbour in this repo, so move them together: see the front door's README.
- Buttons that say "Back to DOS" open `index.html` here, which passes people on to the front door.

## The play box, 4K and the F10 menu

Every game page here loads `games/shared/screen.js` first. It starts the game in a box half as wide and half as high as the screen, sets the picture to 4K detail (full screen is 3840 x 2160, the box is its share of that), and lowers the detail by itself if a game runs slow. Phones and tablets fill the screen and keep the game's own detail.

On a phone, every game page with a controller layout loads `games/shared/phonepad.js` first of all. The game then fills the whole screen and see-through controls float over it: a D-pad, a diamond of four buttons (A B X Y, or the four shapes), L, R, L2 and R2. They fade while you play, they step aside for menus, and anything of the game's own that sits under them is moved clear. The small button with three lines switches the controller off for one game or for all of them; a tab on the edge of the screen switches it on again. On a computer or a tablet the file does nothing. Each repo's copy holds the layouts of its own games; all of them together are in `picks/phonepad.js` in JORJ1989F10, which also adds the controls to games in repos that do not have the file yet.

**Big picture** (fills the window) and **Full screen** are buttons under the box, in the top right corner when there is no box, and Alt+Enter works everywhere. A game with its own box tells `screen.js` about it through `window.Box` (`set()` with either `third` or `mode`).

Press F10, or the button under the box, for the options menu (`games/shared/options.js`): more than 200 settings that work in every game. They cover game speed (slow motion to 8x, pause, frame by frame), shaders and filters (2x to 12x upscaling, SuperEagle, 2xSaI, xBR, CRT screens, palettes, art styles; `games/shared/shaders.js`), world mods for 3D games, sound, key and controller remapping, turbo, on-screen readouts, pictures, video recording and presets. Everything starts as the game was made.

Save states are in the same menu: they keep the game's saved progress in slots in your browser, and can be exported to a file and imported again, for one game or for all of them. Loading one restarts the game from that progress.

Adding a game: put `<script src="../shared/screen.js" data-game="folder-name"></script>` straight after `<head>`.
