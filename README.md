# Grand Backgrounds JS

![Grand Backgrounds JS](assets/grand-backgrounds-logo.png)

Fifty-five living WebGL backgrounds in one JavaScript file. Stack up to six, bend one through another, change them while the page runs, and let music move them.

Version 1.2.0 adds 24 old-school styles and the CRT filter. Read `GrandBackgrounds.effects` for each style’s `needsDetailedAudio` flag. When `scene.needsDetailedAudio` is true, pass your existing Web Audio analyser to `scene.connectAudio(analyser)` for live spectrum and waveform data. Check again after changing the scene. Other styles can use `scene.setAudio(levels)` with your own band and beat values.

Created by Travis MacDonald. MIT licensed. No dependencies.

- [Use it on your website](#use-it-on-your-website)
- [Groups](#groups)
- [Defaults](#defaults)
- [Change it while it runs](#change-it-while-it-runs)
- [Blend](#blend)
- [Music](#music)
- [Colours that change by themselves](#colours-that-change-by-themselves)
- [Something beneath it: pictures, video and your page](#something-beneath-it)
- [Morph](#morph)
- [Rain, snow and lightning](#rain-snow-and-lightning)
- [Styles](#styles)
- [All settings](#all-settings)
- [All methods and properties](#all-methods-and-properties)
- [Performance, accessibility and browser support](#performance)
- [Recipes](#recipes) and [troubleshooting](#troubleshooting)
- [Development](#development)

## Use it on your website

Paste this before the closing `</body>` tag:

```html
<script src="https://cdn.jsdelivr.net/gh/travisjmac/grand-backgrounds-js@v1.2.0/dist/GrandBackgrounds.min.js"></script>
<script>
  const scene = GrandBackgrounds.start({
    groups: [{ backgrounds: [{ effect: "aurora", palette: "ocean" }] }]
  });
</script>
```

That is the whole installation. The file is about 46 KB compressed and loads nothing else. To host it yourself, copy `dist/GrandBackgrounds.min.js` to your site and point the script tag at it.

Every number runs from 0 to 100. For most settings, 50 is the style's own normal look.

### One section instead of the whole page

Name a `target`: a selector or an element that has a height. The background fills it, stays behind its content and never takes clicks. Your own `<canvas>` works too. Without a target, it fills the page.

```html
<section id="hero" style="height: 420px">
  <h1>Your heading</h1>
</section>
<script>
  GrandBackgrounds.start({
    target: "#hero",
    groups: [{ backgrounds: [{ effect: "caustics" }] }]
  });
</script>
```

### With npm or a bundler

```sh
npm install github:travisjmac/grand-backgrounds-js#v1.2.0
```

```js
import { start } from "grand-backgrounds-js";

const scene = start({ groups: [{ backgrounds: [{ effect: "aurora" }] }] });
```

TypeScript types are included.

### Files

| File | Use it for |
| --- | --- |
| `dist/GrandBackgrounds.min.js` | A plain script tag. Adds `GrandBackgrounds` to the page. |
| `dist/GrandBackgrounds.js` | The same, readable. |
| `dist/GrandBackgrounds.min.mjs` | `import` in the browser. |
| `dist/GrandBackgrounds.mjs` | `import` through a bundler. |
| `effects/<name>.js` | One style alone, together with the `js/` folder beside it. |

A separate module has the same `start()` and the same settings, but knows only its own style:

```js
import { start } from "./effects/aurora.js";
start({ groups: [{ backgrounds: [{ palette: "ocean" }] }] });
```

## Groups

A scene is a list of groups, and a group is a list of backgrounds. Both are drawn from the bottom up. All backgrounds are equal: each has its own settings, blend, music strengths and transition. One background alone is a group of one.

```js
const scene = GrandBackgrounds.start({
  target: "#hero",
  groups: [
    { group: "sky", backgrounds: [{ effect: "starfield", transition: "never" }] },
    { group: "storm", every: 20, backgrounds: [
      { effect: "fog", transparency: 40 },
      { id: "rain", effect: "rainstorm" }
    ] }
  ]
});
```

- `group` names a group, and `id` names one background. Both are optional, and each name can be used once. A group without a name gets a number.
- A scene holds up to six backgrounds in all. Hidden ones count.
- The change trigger belongs to the group, so everything in it changes style at the same moment:

| Trigger | The group changes |
| --- | --- |
| `every: 20` | Every 20 seconds. |
| `beats: 16` | Every 16 beats, while music is connected. |
| `moments: true` | On the big moments of a song, such as a drop. `every` is then the longest wait. |

Give `every` or `beats` two numbers, such as `every: [3, 15]`, for random timing. Without a trigger, nothing changes by itself.

Each background chooses its own next style, from its own `effects` list if it has one, and gets there with its own `transition`. With `transition: "never"` it keeps its style, but still moves with the music and still morphs. `order: "shuffle"` picks at random, and `vary: true` brings new colours and slider values each time.

## Defaults

Put `default` in front of any setting to give it to every background. A background's own value wins. Leave a value out, or set it to `null`, to use the default.

```js
GrandBackgrounds.start({
  defaultTransition: "fade",
  defaultBass: 60, defaultMid: 30, defaultTreble: 20,
  groups: [
    { backgrounds: [{ effect: "aurora" }] },
    { backgrounds: [{ effect: "bubbles", bass: 0 }] }   // Ignores the bass.
  ]
});
```

`defaultEvery`, `defaultBeats` and `defaultMoments` do the same for groups.

## Change it while it runs

Use a group's name to reach everything in it, or an `id` to reach one background. Everything fades, also while music plays.

```js
scene.change("storm", { speed: 65 });                 // Every background in the group.
scene.change("rain", { effect: "snowstorm" });        // One background melts into another style.
scene.next("storm");                                  // The whole group changes now.

scene.add({ group: "party", backgrounds: [{ effect: "confetti" }] });
scene.hide("storm");                                  // Fades out, keeps its place and settings.
scene.show("storm");
scene.remove("sky", { duration: 3000 });              // Fades out over three seconds and is gone.
```

| Transition | What happens |
| --- | --- |
| `morph` | Each picture is pulled along the other's shapes while one melts into the other. The default. |
| `fade` | A plain crossfade. |
| `dissolve` | The new picture burns through in patches with glowing edges. |
| `ripple` | A wave spreads from the centre and leaves the new picture behind it. |
| `cut` | Immediate. |

Your settings stay when the style changes. If you change style again during a change, the next one starts from exactly what is on screen.

## Blend

`blend` says how a background mixes with what is beneath it.

| Blend | Result |
| --- | --- |
| `screen` | Lays light over what is beneath without burning it out. The default. |
| `add` | Brighter than screen. Good for stars and sparks. |
| `normal` | Covers what is beneath, as far as the transparency allows. |
| `multiply` | Darkens, like tinted glass. |
| `overlay` | More contrast: darkens the dark parts and lightens the light ones. |
| `lighten` | Keeps whichever is brighter. |
| `difference` | Subtracts one from the other. Strange colours. |

## Old-school backgrounds

Try **Spectrum Bars** and **Oscilloscope** in the Playground. They react at normal gain as soon as you connect music. The bass, mid and treble sliders scale the response (50 is unity). Without a source they drift gently. An active, silent signal leaves the caps to fall and the trace flat.

```js
const scene = GrandBackgrounds.start({
  groups: [{ backgrounds: [
    { effect: "spectrum-bars" },
    { effect: "oscilloscope", blend: "screen", transparency: 20 }
  ] }],
  scanlines: 25
});
```

Pass an existing analyser to `scene.connectAudio(analyser)` to share a player without rerouting its sound. The meters use a separate 4096-point analyser. For external measurements, `scene.setAudio({ spectrum, waveform })` accepts low-to-high heights from 0 to 100 and signed waveform samples from −1 to 1. The renderer resamples them to 64 bands and 256 samples. With only the three summary levels the bars interpolate between them and the trace rests flat.

`scanlines` runs from 0 (off) to 100 and filters the combined scene once. `scrolling-text` and `bouncing-logo` accept a `text` string. If omitted, the marquee uses the page title and the logo draws an original neon shape. Scrolling Text, Bouncing Logo and TV Static are available by name and in explicit lists, and excluded from surprise picks. Falling Blocks plays itself. Brick Maze is a continuous eye-level walk through brick corridors. It runs without keyboard controls.

## Music

[Play a file from your device](examples/music.html). The example uses [mp3-player.js](js/mp3-player.js), a copy of Grand Music Player JS that works with the browser's audio controls. Connect `player.audio` to the scene, call `player.play(file)` from your file picker and call `player.clear()` when finished. Changing songs releases the previous file. Playback stays on your device.

```html
<audio id="player" src="song.mp3" controls></audio>
<script>
  const scene = GrandBackgrounds.start({
    defaultBass: 60, defaultMid: 30, defaultTreble: 20,
    groups: [
      { group: "sky", backgrounds: [{ effect: "starfield", transition: "never", bass: 80 }] },
      { group: "storm", beats: 16, backgrounds: [{ effect: "fog" }, { effect: "rainstorm", treble: 70 }] }
    ]
  });

  document.querySelector("#player").addEventListener("play", () => {
    scene.connectAudio("#player");
  }, { once: true });
</script>
```

Each background has three strengths: `bass`, `mid` and `treble`. They start at 0 except on the two meters, which start at 50. 60, 30 and 20 is a good first mix. A sudden rise in the bass counts as a beat, and its strength follows `bass`. Quiet and loud recordings move the picture about equally.

`connectAudio()` accepts an `<audio>` or `<video>` element, a selector for one, a `MediaStream` such as a microphone, or any Web Audio node. It only listens: playing, pausing and volume stay with your page. Your sound is measured in the browser and goes nowhere.

```js
scene.change("sky", { pulse: "treble" });                // The stars open and close with the cymbals.
scene.change("storm", { moments: true, every: 40 });     // New styles when the song drops.
scene.disconnectAudio();
```

`moments: true` listens for the drop after a build-up, or the whole band coming in after a quiet part. A steady song may have none, so `every` sets the longest wait. It needs `connectAudio()` and about five seconds of the song before the first one can count.

Two rules come from the browser. Sound can start only after the visitor clicks or taps something. And music from another website can be measured only if that site allows it: add `crossorigin="anonymous"` to the element, and the other server must send CORS headers. Otherwise browsers silence it.

### Drive it from your own program

A game, or a program that already understands the music, can send its own levels and decide every change itself:

```js
scene.setAudio({ bass: 80, mid: 30, treble: 50, beat: 100 });   // 0 to 100. A beat above 80 counts.
scene.next("storm");                                            // At the moment you choose.
```

## Colours that change by themselves

`colorCycle: true` changes the colours of a background while its style stays. Two sets of random colours fight a tug of war over the picture. Every 3 to 10 seconds one side wins, and the loser comes back in new colours.

```js
scene.change("sky", { colorCycle: {
  colors: ["ocean", "ember", "#7b2ff7", ["#14092b", "#7b2ff7", "#f9f871"]],
  every: [3, 10],
  beats: 8,
  style: "tug"
} });
```

| Part | Default | Meaning |
| --- | --- | --- |
| `colors` | `"random"` | A list of palette names, single colours, lists of colours and `"random"`. |
| `every` | `[3, 10]` | Seconds between new colours, or two numbers for random timing. |
| `beats` | off | Beats between new colours, while music is connected. |
| `moments` | `false` | New colours on the big moments of a song. |
| `style` | `"tug"` | `"tug"`, `"center"` (spreads from the middle) or `"fade"`. |
| `order` | `"sequence"` | Or `"shuffle"`. |
| `duration` | `800` | Milliseconds a change takes. As long as `every`, a fade never stops. |

In a tug of war, bass pulls one way and treble the other when the background has `bass` or `treble` above 0. Otherwise the border sways by itself. A list on its own works too: `colorCycle: ["ocean", "ember"]`.

The cycle has its own timing, apart from the group's. New colours never come faster than three times a second, because faster flashing can trigger seizures.

## Something beneath it

`background` is the one picture that lies beneath every group. It is not one of the six.

```js
GrandBackgrounds.start({
  target: "#hero",
  background: "forest.mp4",
  groups: [{ backgrounds: [{ effect: "fog", transparency: 40 }] }]
});
```

| `background` | Shows |
| --- | --- |
| `"photo.jpg"`, `"forest.mp4"` | A picture, or a video that loops without sound. |
| `"#102040"`, `"linear-gradient(...)"` | Any CSS colour or gradient. |
| an element | An `<img>`, `<video>` or `<canvas>` of your own. |
| `{ source, fit, position }` | Any of the files and elements above, with `fit` `"cover"`, `"contain"` or `"fill"`, and a CSS `position`. |
| `"target"` | The CSS background your element already has. |
| `"none"` | Nothing. Blends then mix with the live page. |

Without `background`, the scene sits on dark navy. A picture from another website needs that site's permission (CORS).

`position: "above"` lays the scene over your page instead, with clicks passing through. The dark parts are empty there. `clearDark: true` does the same behind the page. Bright, sparse styles such as Starfield, Galaxies and Caustics suit it best.

### Blending with the page itself

The browser blends the whole canvas with the page once. That sets three limits:

- Only the blend of the lowest background reaches the page. The others blend among themselves.
- Behind your content it mixes with the background of the target, not with your text. Use `position: "above"` to reach the text as well.
- A section without a background of its own has nothing to mix with. Give it a CSS background, or use the whole page as the target.

## Morph

`morph` says how strongly a background bends what is beneath it. It is separate from `blend`, so the two combine freely.

```js
{ effect: "ripple-glass", blend: "difference", morph: 35, morphType: "provided" }
```

A morph always bends the backgrounds beneath it. `morphType` says what else it bends:

| `morphType` | Bends |
| --- | --- |
| `"none"` | Nothing at all. A normal background, which can still use every blend. The default. |
| `"target"` | The CSS background your element already has. |
| `"provided"` | The `background` you gave. |
| `"page"` | The page itself, text included. Chrome and Edge only. |

Give only an amount, such as `morph: 40`, and it bends your `background`, or the target's own when you gave none. The page is never bent unless you ask for `"page"`.

Bending the page is heavy work for some computers, so the library measures it. If it cannot hold 60 frames a second over three seconds, it halves the detail. If that is not enough, it turns the page bend off. The console says so each time.

## Rain, snow and lightning

Let it rain over your whole page, with every link and button still working:

```js
const scene = GrandBackgrounds.start({
  position: "above",
  groups: [{ group: "weather", backgrounds: [{ effect: "rainstorm" }] }]
});
```

Use `snowstorm` for snow, or `lightning` for strikes over mountains and a forest. Without `position: "above"`, each one is a full scene behind your page. The clouds and hills appear when it is the lowest background with nothing beneath it.

```js
scene.change("weather", { storm: "heavy", lightning: false });  // A downpour without lightning.
button.addEventListener("click", () => scene.playSound({ volume: 50 }));
scene.strike();                                                 // Lightning now.
```

`storm` is `off`, `light`, `steady` or `heavy`. The sound has its own quiet rain, steady rain and downpour to match, wind for snow, and thunder that arrives a moment after each strike. Gusts make the storm louder and faster, then quieter and slower. The browser makes the sound itself, so there is nothing to download, and it waits for a click or key press as browsers require.

A strike flashes at most twice within a second. Set `lightning: false` if flashing does not suit your visitors. Visitors who ask their system for reduced motion get a still picture.

`falling-leaves`, `cherry-blossoms`, `fireflies`, `fog`, `bubbles`, `confetti` and `hearts` work the same way: a full scene behind the page, or only the pieces above it.

## Styles

| Name | `effect` | |
| --- | --- | --- |
| Liquid Silk | `liquid-silk` | Slow folds and travelling ribbons of light. |
| Aurora | `aurora` | Luminous curtains layered across a dark sky. |
| Ripple Glass | `ripple-glass` | Concentric ripples through a watery surface. |
| Ember | `ember` | Glowing coals with a slow, warm pulse. |
| Starfield | `starfield` | Stars at many depths, drifting and quietly twinkling. |
| Oil Slick | `oil-slick` | Iridescent bands flowing across a liquid surface. |
| Ink Drop | `ink-drop` | Soft blooms of colour curling into one another. |
| Caustics | `caustics` | Moving webs of light beneath the water. |
| Lava Lamp | `lava-lamp` | Soft pools of colour that drift and merge. |
| Frost | `frost` | Feathers of ice growing across cold glass. |
| Voronoi | `voronoi` | A shifting mosaic of glowing cells. |
| Circuit | `circuit` | Pulses of light running between chips on a board. |
| Kaleidoscope | `kaleidoscope` | Tumbling coloured glass mirrored into a slow mandala. |
| Rain Glass | `rain-glass` | Drops run down a window in front of blurred city lights. |
| Galaxy | `galaxy` | A luminous spiral against a star-filled sky. |
| Stained Glass | `stained-glass` | Coloured panes divided by dark seams. |
| Magnetic Fields | `magnetic-fields` | Luminous field lines bending through space. |
| Embers Rising | `embers-rising` | Sparks lift off a bed of coals into the dark. |
| Truchet | `truchet` | Turning tiles whose arcs keep joining into new paths. |
| Neon City | `neon-city` | A night skyline of lit windows above a glowing street grid. |
| Galaxies | `galaxies` | Thousands of individual stars in tilted disks collide and stretch into tidal tails. |
| Rainstorm | `rainstorm` | Rain leaning in the wind under heavy cloud, with lightning and sound. |
| Snowstorm | `snowstorm` | Flakes blowing over snowy hills and pines, from a flurry to a blizzard. |
| Lightning | `lightning` | Strikes light up mountains and forest under a storm. |
| Falling Leaves | `falling-leaves` | Autumn leaves swinging and turning on their way down. |
| Cherry Blossoms | `cherry-blossoms` | Pink petals riding a breeze past a dusk sky. |
| Fireflies | `fireflies` | Small lamps wandering and glowing over a dark meadow. |
| Fog | `fog` | Banks of mist sliding between rows of pines. |
| Bubbles | `bubbles` | Thin shells with a rainbow rim, wobbling upward. |
| Confetti | `confetti` | Bright paper tumbling down and catching the light. |
| Hearts | `hearts` | Glossy hearts floating up and swelling with the beat. |
| Spectrum Bars | `spectrum-bars` | Low to high bands with falling peak caps. |
| Oscilloscope | `oscilloscope` | A luminous trace of the sound wave. |
| 3D Pipes | `pipes` | Polished tubes grow through a dark lattice and turn at bright joints. |
| Bouncing Curves | `bouncing-curves` | Two elastic outlines rebound with fading echoes. |
| Brick Maze | `brick-maze` | A first-person walk through brick corridors, with footsteps on the beat. |
| Floating Ribbons | `ribbons` | Broad iridescent ribbons twist in the dark. |
| Scrolling Text | `scrolling-text` | A travelling marquee with letters that ride the spectrum. |
| Plasma | `plasma` | Colour bands swirl through intersecting waves. |
| Fire | `fire` | Orange tongues of flame and rising sparks. |
| Metaballs | `metaballs` | Glossy liquid metal merges and separates. |
| Rotozoomer | `rotozoomer` | A tiled quilt turns and zooms. |
| Copper Bars | `copper-bars` | Horizontal metallic bands weave past one another. |
| Wireframe Shapes | `wireframe` | Turning meshes shift from a cube to a sphere and torus. |
| Falling Code | `falling-code` | Glowing columns of invented symbols. |
| TV Static | `tv-static` | Black-and-white analog snow with flickering scan lines and rolling interference. |
| Bouncing Logo | `bouncing-logo` | A neon emblem changes colour at the edges. |
| Synthwave Sun and Grid | `synthwave` | A slatted sunset, sound-shaped peaks and a neon highway. |
| Pixel Starfield | `pixel-starfield` | Square stars rush out of deep space. |
| Pixel Landscape | `pixel-landscape` | Layered hills, trees and clouds scroll in parallax. |
| Falling Blocks | `falling-blocks` | Pieces stack on contact. Full rows flash and clear, dropping the stack above. |
| Fractal Zoom | `fractal-zoom` | A looping dive into a Mandelbrot coastline. |
| Game of Life | `game-of-life` | Living cells gather and scatter on a glowing grid. |
| Looping Curves | `looping-curves` | Rolling gears trace a luminous rosette. |
| Strange Attractors | `strange-attractors` | A swarm of points follows a changing chaotic orbit. |

`GrandBackgrounds.effects` holds the same list, for building your own menu.

## All settings

Everything is optional. Numbers outside a range are brought back into it. An unknown name for a style, blend, morph type or transition throws an error that lists the valid ones.

### For each background

| Setting | Default | Meaning |
| --- | --- | --- |
| `effect` | `"liquid-silk"` | The style to show. |
| `id` | none | A name for reaching this one background. |
| `blend` | `"screen"` | How it mixes with what is beneath it. |
| `transparency` | `0` | 0 is solid, 100 is invisible. |
| `morph` | `0` | How strongly it bends what is beneath it. |
| `morphType` | `"none"` | What else it bends: `none`, `target`, `provided` or `page`. |
| `bass`, `mid`, `treble` | `0` | How strongly it moves with each part of the music. |
| `pulse` | `"none"` | `bass`, `mid`, `treble`, `level` or `beat`: that part of the music opens and closes the whole background. |
| `speed` | `50` | 0 holds still, 50 is the normal pace, 100 is the fastest. |
| `scale` | `50` | Size of the pattern. Bigger numbers make it bigger. |
| `density` | `50` | How many ribbons, rings, stars or cells. |
| `distortion` | `50` | How strongly the pattern itself bends. |
| `brightness`, `contrast` | `50` | 50 is normal. |
| `pointer` | `0` | How much the pointer disturbs the picture. Off unless you ask. |
| `palette` | `"original"` | `original`, `sunset`, `ocean`, `forest`, `candy` or `ember`. |
| `colors` | | One to 32 `#RRGGBB` values of your own. |
| `colorCycle` | `false` | [Changes the colours](#colours-that-change-by-themselves) while the style stays. |
| `tint` | `"none"` | Recolours the result: `warm`, `cool`, `rainbow` or `mono`. |
| `transition` | `"morph"` | How style changes happen. `"never"` keeps the style when the group changes. |
| `transitionDuration` | `1600` | Milliseconds. Also the length of fades in and out. |
| `effects` | all | The styles an automatic change picks from. |
| `order` | `"sequence"` | Or `"shuffle"`. |
| `vary` | `false` | New colours and slider values with each automatic change. |
| `hidden` | `false` | Keeps its place and settings, but is not drawn. |
| `storm` | `"steady"` | Weather styles: `off`, `light`, `steady` or `heavy`. Lightning starts with `off`. |
| `lightning` | `true` | Weather styles: flashes, and thunder with the sound on. Snowstorm starts with `false`. |
| `galaxyMin`, `galaxyMax` | `3` | Galaxies: how many can start a round, 2 to 8. |

Most styles use the first three colours as dark, middle and highlight. Galaxies gives one colour to each galaxy.

### For each group

| Setting | Default | Meaning |
| --- | --- | --- |
| `backgrounds` | | One or more backgrounds, bottom to top. |
| `group` | a number | Its name. |
| `every`, `beats`, `moments` | off | When it changes by itself. |
| `hidden` | `false` | Start hidden, and bring it in with `show()`. |

### For the whole scene

| Setting | Default | Meaning |
| --- | --- | --- |
| `target` | the page | An element, a canvas or a selector. `start()` only. |
| `background` | navy | What lies beneath every group. |
| `groups` | one Liquid Silk | The groups, bottom to top. |
| `default...` | | A default for any setting of a background or trigger of a group. |
| `position` | `"behind"` | Or `"above"`, over your page with clicks passing through. |
| `clearDark` | `false` | `true` turns dark parts into empty space. |
| `quality` | `100` | Drawing resolution, 25 to 100. |
| `audio` | none | Anything `connectAudio()` accepts. `start()` only. |
| `sound` | off | `true` or `{ volume }`: storm sound, from the first click or key press. `start()` only. |
| `onEffectChange` | none | Called with the background and the scene after each change of style. `start()` only. |

## All methods and properties

`GrandBackgrounds.start(options)` returns a scene. Methods marked "chain" return that scene. A name is a group's name, or the `id` of one background.

| Method | Returns | Purpose |
| --- | --- | --- |
| `change(name, settings)` | chain | Change every background in the group, its triggers, or its whole `backgrounds` list. |
| `add(group, { index }?)` | name | Fade a new group in, on top or at a place in the stack. |
| `hide(name, { duration }?)`, `show(...)` | chain | Fade out and back in. |
| `remove(name, { duration }?)` | chain | Fade out and forget. |
| `move(name, index)` | chain | Another place in the stack. 0 is the bottom. |
| `next(name)` | chain | Change the group now, as its own trigger would. |
| `set(settings)` | chain | Change whole-scene settings and defaults. `groups` replaces the list, keeping what can stay. |
| `getConfig()` | object | The whole scene. Pass it to `start()` to restore it. |
| `connectAudio(source)` | chain | Follow music. |
| `setAudio(levels)` | chain | Send your own `bass`, `mid`, `treble`, `level` and `beat`, 0 to 100. |
| `disconnectAudio()` | chain | Stop following. |
| `playSound({ volume }?)`, `stopSound()` | chain | Rain, wind and thunder. Call it from a click. |
| `strike()` | chain | Make lightning strike now. |
| `pause()`, `resume()` | chain | Hold and continue the motion. |
| `resize()` | chain | Fit to the element now, and read its CSS background again. Normally automatic. |
| `destroy()` | nothing | Stop and free the graphics memory. Safe to call twice. |

| Property | Meaning |
| --- | --- |
| `groups` | The groups, each with its name, triggers, `hidden` and `backgrounds`. |
| `backgrounds` | Every background of every group in one list. |
| `effects` | All except scrolling text, the bouncing logo and TV static. Supply an explicit list to include them. |
| `changing` | Whether anything is fading or changing style. |
| `audioLevels` | Current levels, 0 to 100. |
| `sounding`, `paused`, `destroyed` | State. |
| `supported` | `false` when WebGL 2 is missing. |
| `canvas`, `target` | The canvas in use, and the element it fills. |

Each background in those lists has `id`, `group`, `effect`, `index`, `changing` and `removed`, and its own `get()`, `set()`, `hide()`, `show()`, `move(index, { group })` and `remove()`.

The library itself has `effects`, `palettes`, `blendModes`, `morphTypes`, `transitions` and `version`.

An unknown name, a name used twice or a seventh background throws an error. So does a missing target or audio source. The running picture is left alone in each case.

## Performance

- Each background is another full picture to draw, so two cost about as much as both together. A style change draws both styles only while it runs. A hidden background costs nothing.
- The drawing size is limited to 1920 pixels across and 1.5 device pixels per CSS pixel. `quality: 60` draws about a third of the pixels.
- Hidden tabs stop drawing. So does a scene in which nothing moves, such as `speed: 0` without music.
- Browsers limit how many WebGL canvases a page can hold, often to 16. Use one scene with several backgrounds rather than many scenes, and call `destroy()` on any you remove.

### Accessibility

A visitor who asks for reduced motion sees a still picture. `resume()` overrides that, so call it only when they ask. The canvas is hidden from screen readers. Keep enough contrast behind text: lower `brightness`, or put a dark panel behind your words.

### Browser support

Animation needs WebGL 2, which current versions of Chrome, Edge, Firefox and Safari have. Without it the element keeps a plain navy background, or your CSS colour or gradient, and every method still works without error. If the browser takes the graphics context away, the background returns when the context does.

## Recipes

**React**

```jsx
import { useEffect, useRef } from "react";
import { start } from "grand-backgrounds-js";

export function Background({ effect = "aurora", children }) {
  const host = useRef(null);
  const scene = useRef(null);
  useEffect(() => {
    scene.current = start({ target: host.current, groups: [{ group: "wall", backgrounds: [{ effect }] }] });
    return () => scene.current.destroy();
  }, []);
  useEffect(() => { scene.current.change("wall", { effect }); }, [effect]);
  return <div ref={host} style={{ minHeight: "100vh" }}>{children}</div>;
}
```

**Save and restore a scene**

```js
localStorage.scene = JSON.stringify(scene.getConfig());
GrandBackgrounds.start(JSON.parse(localStorage.scene));
```

The target is not saved. Add it again if you use one: `start({ target: "#hero", ...saved })`.

**Follow a microphone**

```js
const microphone = await navigator.mediaDevices.getUserMedia({ audio: true });
scene.connectAudio(microphone);
```

The [examples](examples/index.html) folder has thirteen complete pages: whole page, one section, live switching, stacking, groups, morph, music, microphone, automatic show, custom colours, colour cycling, weather and game input.

## Troubleshooting

| What you see | Likely reason |
| --- | --- |
| Nothing in a section | The section has no height. |
| Your page's colour covers it | An element between the page and the background has its own solid background. |
| A still picture | The device asks for reduced motion, or `speed` is 0. |
| Plain navy | WebGL 2 is missing or switched off. Check `scene.supported`. |
| Music plays but nothing reacts | `bass`, `mid` and `treble` are all 0, or the audio comes from another site without CORS headers. |
| "Backgrounds go inside a group" | Wrap them: `groups: [{ backgrounds: [{ effect: "aurora" }] }]`. |
| "start() needs a target that exists" | The script ran before the element existed. Move it to the end of the body. |

## Development

```sh
npm install
npm run dev            # Serves the site at http://127.0.0.1:8765/ (needs Python)
npm run build          # Writes effects/ and dist/. Run it after editing js/.
npm test
npm run test:browser   # Needs Chrome. Set CHROME_PATH if it is not found.
npm run typecheck
```

| Source | Holds |
| --- | --- |
| `js/shaders.js` | One entry per style |
| `js/renderer.js` | Groups, backgrounds, changes, fades and lifecycle |
| `js/compositor.js` | Blend modes, morph and transitions |
| `js/backdrop.js` | The picture, video or CSS beneath every group |
| `js/page-morph.js` | Bending the live page, and its speed guard |
| `js/weather.js` | Storm strength, lightning and storm sound |
| `js/audio.js` | Bands, beats and big moments |
| `js/color-cycle.js` | Colours that change by themselves |
| `js/galaxy-simulation.js`, `js/galaxy-renderer.js` | Galaxies |
| `js/catalog.js`, `js/config.js`, `js/settings.js` | Names, defaults, limits, share links |
| `js/library.js` | Entry point of the single file |
| `js/home.js`, `js/playground.js`, `js/guide.js`, `js/scene-controls.js`, `js/setting-help.js`, `js/demo-beat.js` | This website |

[CHANGELOG.md](CHANGELOG.md) lists what changed. The [Configuration & API Guide](detailed-config-guide.html) lets you edit settings and copy the result; the [Workbench](playground.html) has every control.

## Credits and license

MIT, see [LICENSE](LICENSE). Galaxies follows the restricted N-body model of the classic `galaxy.c` screensaver by Uli Siegmund, Harald Backert and Hubert Feyrer; their notice is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

From the same collection: [Grand Fireworks JS](https://travisjmac.github.io/grand-fireworks-js/).
