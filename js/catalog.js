import { EFFECT_DEFAULTS } from './config.js';

const entries = [
  ['liquid-silk', 'Liquid Silk', 'Slow folds and travelling ribbons of light.'],
  ['aurora', 'Aurora', 'Luminous curtains layered across a dark sky.'],
  ['ripple-glass', 'Ripple Glass', 'Concentric ripples through a watery surface.'],
  ['ember', 'Ember', 'Glowing coals with a slow, warm pulse.'],
  ['starfield', 'Starfield', 'Stars at many depths, drifting and quietly twinkling.'],
  ['oil-slick', 'Oil Slick', 'Iridescent bands flowing across a liquid surface.'],
  ['ink-drop', 'Ink Drop', 'Soft blooms of colour curling into one another.'],
  ['caustics', 'Caustics', 'Moving webs of light beneath the water.'],
  ['lava-lamp', 'Lava Lamp', 'Soft pools of colour that drift and merge.'],
  ['frost', 'Frost', 'Feathers of ice growing across cold glass.'],
  ['voronoi', 'Voronoi', 'A shifting mosaic of glowing cells.'],
  ['circuit', 'Circuit', 'Pulses of light running between chips on a board.'],
  ['kaleidoscope', 'Kaleidoscope', 'Tumbling coloured glass mirrored into a slow mandala.'],
  ['rain-glass', 'Rain Glass', 'Drops run down a window in front of blurred city lights.'],
  ['galaxy', 'Galaxy', 'A luminous spiral against a star-filled sky.'],
  ['stained-glass', 'Stained Glass', 'Coloured panes divided by dark seams.'],
  ['magnetic-fields', 'Magnetic Fields', 'Luminous field lines bending through space.'],
  ['embers-rising', 'Embers Rising', 'Sparks lift off a bed of coals into the dark.'],
  ['truchet', 'Truchet', 'Turning tiles whose arcs keep joining into new paths.'],
  ['neon-city', 'Neon City', 'A night skyline of lit windows above a glowing street grid.'],
  ['galaxies', 'Galaxies', 'Thousands of individual stars in tilted disks collide and stretch into tidal tails.'],
  ['rainstorm', 'Rainstorm', 'Rain leaning in the wind under heavy cloud, with lightning and sound.'],
  ['snowstorm', 'Snowstorm', 'Flakes blowing over snowy hills and pines, from a flurry to a blizzard.'],
  ['lightning', 'Lightning', 'Strikes light up mountains and forest under a storm.'],
  ['falling-leaves', 'Falling Leaves', 'Autumn leaves swinging and turning on their way down.'],
  ['cherry-blossoms', 'Cherry Blossoms', 'Pink petals riding a breeze past a dusk sky.'],
  ['fireflies', 'Fireflies', 'Small lamps wandering and glowing over a dark meadow.'],
  ['fog', 'Fog', 'Banks of mist sliding between rows of pines.'],
  ['bubbles', 'Bubbles', 'Thin shells with a rainbow rim, wobbling upward.'],
  ['confetti', 'Confetti', 'Bright paper tumbling down and catching the light.'],
  ['hearts', 'Hearts', 'Glossy hearts floating up and swelling with the beat.'],
  ['spectrum-bars', 'Spectrum Bars', 'Low to high bands with falling peak caps.'],
  ['oscilloscope', 'Oscilloscope', 'A luminous trace of the sound wave.'],
  ['pipes', '3D Pipes', 'Polished tubes grow through a dark lattice and turn at bright joints.'],
  ['bouncing-curves', 'Bouncing Curves', 'Two elastic outlines rebound with fading echoes.'],
  ['brick-maze', 'Brick Maze', 'An eye-level walk through a maze of warm brick passages.'],
  ['ribbons', 'Floating Ribbons', 'Broad iridescent ribbons twist in the dark.'],
  ['scrolling-text', 'Scrolling Text', 'A travelling marquee with letters that ride the spectrum.'],
  ['plasma', 'Plasma', 'Colour bands swirl through intersecting waves.'],
  ['fire', 'Fire', 'Orange tongues of flame and rising sparks.'],
  ['metaballs', 'Metaballs', 'Glossy liquid metal merges and separates.'],
  ['rotozoomer', 'Rotozoomer', 'A tiled quilt turns and zooms.'],
  ['copper-bars', 'Copper Bars', 'Horizontal metallic bands weave past one another.'],
  ['wireframe', 'Wireframe Shapes', 'Turning meshes shift from a cube to a sphere and torus.'],
  ['falling-code', 'Falling Code', 'Glowing columns of invented symbols.'],
  ['tv-static', 'TV Static', 'Black-and-white analog snow with flickering scan lines and rolling interference.'],
  ['bouncing-logo', 'Bouncing Logo', 'A neon emblem changes colour at the edges.'],
  ['synthwave', 'Synthwave Sun and Grid', 'A slatted sunset, sound-shaped peaks and a neon highway.'],
  ['pixel-starfield', 'Pixel Starfield', 'Square stars rush out of deep space.'],
  ['pixel-landscape', 'Pixel Landscape', 'Layered hills, trees and clouds scroll in parallax.'],
  ['falling-blocks', 'Falling Blocks', 'Pieces stack on contact. Full rows flash and clear, dropping the stack above.'],
  ['fractal-zoom', 'Fractal Zoom', 'A looping dive into a Mandelbrot coastline.'],
  ['game-of-life', 'Game of Life', 'Living cells gather and scatter on a glowing grid.'],
  ['looping-curves', 'Looping Curves', 'Rolling gears trace a luminous rosette.'],
  ['strange-attractors', 'Strange Attractors', 'A swarm of points follows a changing chaotic orbit.'],
];

export const EFFECTS = Object.freeze(entries.map(([slug, name, description], id) =>
  Object.freeze({ id, slug, name, description, defaults: EFFECT_DEFAULTS[id] })));
export function getEffect(value = 0) {
  return EFFECTS.find(effect => effect.slug === value || effect.id === Number(value)) ?? EFFECTS[0];
}

const BY_REQUEST = new Set(['scrolling-text', 'bouncing-logo', 'tv-static']);
export const ordinary = slug => !BY_REQUEST.has(slug);
