# What was done to make these games load faster

Produced by Jack Orville Rose Jr

Every page in this repo was loaded and timed. The slow ones were profiled, and the slowest start-up steps were rewritten. The numbered lists below say what was changed in each one. Levels, rules, sounds and pictures are meant to be the same as before.

**On a Windows PC with Intel graphics.** The first visit is mostly spent building shaders, and the table below does not show that, because it was timed without a graphics card. Measured on a Windows PC with Intel UHD 630 graphics: twenty ordinary shaders took about 10 seconds one after another and 4.7 seconds started together. The texture painters that were split up went from 9 to 2.4 seconds (Kitefur), from 7.8 to 1.2 seconds (Duskbell, Quiltwake, Tidelost) and from over 60 seconds to about 1 second for ten materials (Seamrippers). These are shader timings, not whole page loads. After the first visit Chrome keeps the finished shaders.

**How it was timed.** The original page and the patched page were opened one after the other in Chrome with an empty profile, over a stand-in for GitHub Pages held to 100 Mbit a second and 30 ms, on a slow two-core computer with no graphics card. "Ready" is when the first screen is up and answers. Each figure is one visit, and two visits to the same page can differ by a tenth, so a small change either way means nothing. That computer cannot show what is gained from more processor cores or from a graphics driver that builds shaders side by side.

**Later visits.** What a game has downloaded is kept on the computer, so it starts without asking the site for each file again, and it also starts without a connection. A new publish clears it.

**If you build a game again** from its source folder, run `node speed/repatch.mjs ../JORJ1989F06/games/the-game` from the JORJ1989F10 repo afterwards. It puts the three.js patches back.

| Game | Ready before | Ready now | Changes |
|---|---:|---:|---:|
| Apex Rally | 4.6 s | 4.0 s | 9 |
| Card Arcade | 0.6 s | 0.6 s | 4 |
| Cathedral of Light | 3.2 s | 2.9 s | 13 |
| Charlie West | 5.8 s | 5.5 s | 15 |
| Chord Progression Pro | 0.3 s | 0.3 s | 3 |
| Elk River Bandit | 0.4 s | 0.4 s | 5 |
| Elk River Bandit Remastered | 5.5 s | 2.3 s | 12 |
| Factory Floor Simulator | 3.9 s | 2.9 s | 11 |
| Heron Knights | 5.1 s | 5.0 s | 14 |
| Hollow Woods | 1.4 s | 1.2 s | 4 |
| Hollow Woods II | 0.6 s | 0.5 s | 2 |
| Lantern Woods | 0.5 s | 0.5 s | 2 |
| MultiPiP | 0.3 s | 0.2 s | 3 |
| Nuuk Drone Sim | 2.3 s | 1.7 s | 12 |
| Opening Monday | 4.6 s | 4.3 s | 12 |
| Origami Studio | 3.1 s | 1.6 s | 12 |
| Paper Cutout Cartoon Studio | 0.4 s | 0.4 s | 4 |
| Racing World - The Big One | 3.4 s | 3.1 s | 15 |
| TabForge X | 1.7 s | 1.1 s | 5 |
| Tide of Cinders | 0.3 s | 0.3 s | 5 |
| Verdigris Elsewhere | 0.3 s | 0.2 s | 3 |
| Vesperine | 3.6 s | 3.2 s | 11 |
| Volcano Ring 1974 | 3.4 s | 2.9 s | 12 |

## Apex Rally
`games/apex-rally/`

1. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
2. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
3. 30 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
4. 3 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
5. 17 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
6. 5 typeface files are fetched with the page, so words do not appear late.
7. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
8. Its libraries were shipped with every comment and space. They are now squeezed, which saves 476 KB of download.
9. Pointing at Play in the library starts its downloads before you click.

## Card Arcade
`games/card-arcade/`

1. 3 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
2. Its libraries were shipped with every comment and space. They are now squeezed, which saves 11 KB of download.
3. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
4. Pointing at Play in the library starts its downloads before you click.

## Cathedral of Light
`games/cathedral-of-light/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 14 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 14 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 3 typeface files are fetched with the page, so words do not appear late.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. 1 PNG picture is packed tighter with not one pixel changed, which saves 9 KB.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Charlie West
`games/charlie-west/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
6. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
7. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
8. 37 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
9. 3 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
10. 68 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
11. 4 typeface files are fetched with the page, so words do not appear late.
12. Its libraries were shipped with every comment and space. They are now squeezed, which saves 244 KB of download.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## Chord Progression Pro
`games/chord-progression-pro/`

1. 2 typeface files are fetched with the page, so words do not appear late.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Pointing at Play in the library starts its downloads before you click.

## Elk River Bandit
`games/elk-river-bandit/`

1. 5 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
2. 5 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
3. 5 PNG pictures are packed tighter with not one pixel changed, which saves 39 KB.
4. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
5. Pointing at Play in the library starts its downloads before you click.

## Elk River Bandit Remastered
`games/elk-river-bandit-4k/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 25 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 5 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 43 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 1 typeface file is fetched with the page, so words do not appear late.
10. Its libraries were shipped with every comment and space. They are now squeezed, which saves 18 KB of download.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Factory Floor Simulator
`games/factory-floor/`

1. Painted concrete, steel and rubber: the noise behind them uses whole-number steps instead of four slow remainders per point (same picture).
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 26 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Heron Knights
`games/heron-knights/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 16 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 68 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 3 typeface files are fetched with the page, so words do not appear late.
10. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. 1 PNG picture is packed tighter with not one pixel changed, which saves 20 KB.
13. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
14. Pointing at Play in the library starts its downloads before you click.

## Hollow Woods
`games/hollow-woods/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. 2 typeface files are fetched with the page, so words do not appear late.
3. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
4. Pointing at Play in the library starts its downloads before you click.

## Hollow Woods II
`games/hollow-woods-2/`

1. 2 typeface files are fetched with the page, so words do not appear late.
2. Pointing at Play in the library starts its downloads before you click.

## Lantern Woods
`games/lantern-woods/`

1. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
2. Pointing at Play in the library starts its downloads before you click.

## MultiPiP
`games/multipip/`

1. 4 typeface files are fetched with the page, so words do not appear late.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Pointing at Play in the library starts its downloads before you click.

## Nuuk Drone Sim
`games/nuuk-drone/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. 10 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 4 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 4 typeface files are fetched with the page, so words do not appear late.
8. Its libraries were shipped with every comment and space. They are now squeezed, which saves 89 KB of download.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. 2 PNG pictures are packed tighter with not one pixel changed, which saves 325 KB.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Opening Monday
`games/opening-monday/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Laptops with two graphics chips are asked for the faster one.
5. 18 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 58 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 77 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 2 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Origami Studio
`games/origami-studio/`

1. The title card counts loading time as part of its show, and leaves after 1.2 seconds instead of 2.6.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. 32 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
8. 56 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. Its libraries were shipped with every comment and space. They are now squeezed, which saves 258 KB of download.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Paper Cutout Cartoon Studio
`games/paper-cutout/`

1. 4 typeface files are fetched with the page, so words do not appear late.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
4. Pointing at Play in the library starts its downloads before you click.

## Racing World - The Big One
`games/racing-world/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
7. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
8. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
9. 26 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
10. 19 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
11. 4 typeface files are fetched with the page, so words do not appear late.
12. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## TabForge X
`games/tabforge/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. 1 code file is asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
3. 6 typeface files are fetched with the page, so words do not appear late.
4. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
5. Pointing at Play in the library starts its downloads before you click.

## Tide of Cinders
`games/tide-of-cinders/`

1. 2 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
2. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
3. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
4. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
5. Pointing at Play in the library starts its downloads before you click.

## Verdigris Elsewhere
`games/verdigris-elsewhere/`

1. 5 typeface files are fetched with the page, so words do not appear late.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Pointing at Play in the library starts its downloads before you click.

## Vesperine
`games/vesperine/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 18 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 3 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 3 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Volcano Ring 1974
`games/volcano-ring-1974/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Laptops with two graphics chips are asked for the faster one.
5. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
6. 24 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. 1 PNG picture is packed tighter with not one pixel changed, which saves 19 KB.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.
