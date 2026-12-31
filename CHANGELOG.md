# Changelog

## 1.2.1

- Fixed an error when a change of style interrupted a running transition into Spectrum Bars or Oscilloscope before its next frame, for example right after `connectAudio()` or `disconnectAudio()`.

## 1.2.0

- Added 24 old-school backgrounds, including Spectrum Bars, Oscilloscope and Brick Maze, plus optional CRT scanlines.
- Added detailed audio input, effect and scene `needsDetailedAudio` flags and local playback in the music example.

## 1.1.0

First public release.

### What it does

- One file with every style: `dist/GrandBackgrounds.min.js`, plus readable and ES module versions. Load it with a plain script tag and choose any style by name.
- A scene is a list of `groups`, each holding one or more equal backgrounds, drawn from the bottom up. Up to six in all, each with its own style, seven blend modes, `transparency`, colours and transition.
- A group changes style by itself after seconds (`every`), on the beat (`beats`) or on the big moments of a song (`moments`). Everything in it changes at the same moment, and a background with `transition: "never"` keeps its style.
- `change()`, `add()`, `hide()`, `show()`, `remove()`, `move()` and `next()` reach a whole group by name, or one background by its `id`, while the page runs. Morph, fade, dissolve, ripple and cut transitions can be interrupted.
- `morph` bends what is beneath a background, together with any blend: the backgrounds below, your `background`, the target's own CSS background, or, in Chrome and Edge, the page itself. Bending the page steps down and then off when it cannot hold 60 frames a second.
- `background` puts a picture, a looping video, a CSS colour or gradient, or an element beneath every group.
- `bass`, `mid` and `treble` say how strongly each background moves with each part of the music, through `connectAudio()` or your own numbers with `setAudio()`. `pulse` opens and closes a background with one of them.
- `colorCycle` changes the colours while the style stays, on a timer, on the beat or on big moments: as a tug of war between two sets of colours, out from the centre, or as a fade.
- `default` in front of any setting gives it to every background.
- Every number runs from 0 to 100, and 50 is a style's normal look.
- `getConfig()` saves a complete scene. `quality` lowers the drawing resolution.
- Rainstorm, Snowstorm and Lightning, with four storm strengths, lightning on or off, and rain, wind and thunder made by the browser.
- Falling Leaves, Cherry Blossoms, Fireflies, Fog, Bubbles, Confetti and Hearts.
- `clearDark` empties the dark parts of any style, and `position: "above"` lays the scene over the page with clicks passing through.
- TypeScript types, thirteen example pages, and controls for all of it on Start and Workbench.

### Changed since the November 2026 preview

- The package and repository name is now `grand-backgrounds-js`.
- `start()` takes one object, and backgrounds go inside `groups`. `start(element, { effect })` no longer works.
- `zoom` is now `scale`, and bigger numbers make the pattern bigger. `influence` is now `pointer`, and `range` is now `tint`.
- Share links from the preview no longer open.
- Voronoi, Stained Glass, Frost, Truchet, Circuit, Kaleidoscope, Neon City, Embers Rising and Rain Glass are redrawn. Voronoi and Stained Glass now colour whole cells, Frost no longer restarts from an empty picture, and Truchet tiles turn continuously.
- Styles start three and a half times as fast, because the old pace was too slow. Random settings stay near each style's own look.
- Starfield drifts in depth and starts with its approved look.
- Start and Workbench run on the same single file that visitors download.
- Copy Config produces a plain script tag instead of a module import.
- The pages load a 157 KB logo instead of the 1.5 MB original.
- Workbench shows a real picture of every style instead of a drawn stand-in, and code on a phone scrolls sideways instead of wrapping.

### Removed since the preview

- The Webamp test player and its remote downloads. The pages now make their own demo beat and can play a file from the visitor's device.
- `setAudioLevel()`, an undocumented test method. Use `setAudio()`.

The separate modules under `effects/` take the same `start()` call as the single file.
