/**
 * Start here when customizing Grand Backgrounds JS.
 *
 * Every setting with a number runs from 0 to 100. For most of them 50 is the
 * style's own normal look. engineOptions() turns them into what the shaders use.
 */
export const DEFAULT_SETTINGS = Object.freeze({
  blend: 'screen',      // How the background mixes with what is beneath it.
  transparency: 0,      // 0 = solid, 100 = invisible.
  morph: 0,             // How strongly it bends what is beneath it.
  morphType: 'none',    // What it bends besides the backgrounds beneath: none, target, provided or page.
  pulse: 'none',        // bass, mid, treble, level or beat: the music opens and closes the background.
  speed: 50,            // 0 = a still image; 50 = the normal pace; 100 = the fastest.
  scale: 50,            // Bigger numbers make the pattern bigger.
  density: 50,          // More ribbons, rings, stars or cells.
  distortion: 50,       // 0 = clean geometry; larger numbers create more twisted folds.
  brightness: 50,
  contrast: 50,
  pointer: 0,           // Pointer disturbance is opt-in. Zero means no pointer effect.
  bass: 0,              // How strongly each part of the music moves the background. Zero ignores it.
  mid: 0,
  treble: 0,
  tint: 'none',         // Recolours the result: warm, cool, rainbow or mono.
  colorCycle: false,    // Changes the colours while the style stays: true, or { colors, every, beats, moments, style, order, duration }.
  storm: 'steady',      // Weather styles: 'off', 'light', 'steady' or 'heavy'.
  lightning: true,      // Weather styles: flashes, and thunder when their sound is on.
  galaxyMin: 3,         // Galaxies: how many can start a round, 2 to 8.
  galaxyMax: 3,
  transition: 'morph',  // How it goes from one effect to another. 'never' keeps the effect when its group changes.
  transitionDuration: 1600, // Milliseconds.
  effects: null,        // null uses the automatic pool; explicit lists can request any style.
  order: 'sequence',    // Or 'shuffle'.
  vary: false,          // Pick new colours and slider values with each automatic change as well.
  hidden: false,        // A hidden background keeps its place and settings but is not drawn.
});

/** A good starting mix: bass gives a readable pulse, and too much treble looks jittery. */
export const MUSIC_MIX = Object.freeze({ bass: 60, mid: 30, treble: 20 });

// Original preserves each shader's built-in colours. Its three hex values are
// starting points for a custom palette, rather than an exact copy of every hue.
export const COLOR_PRESETS = Object.freeze({
  original: { name: 'Original', custom: false, colors: ['#160b27', '#b54778', '#ffc18a'] },
  sunset: { name: 'Sunset', custom: true, colors: ['#251339', '#db4a6b', '#ffce8d'] },
  ocean: { name: 'Ocean', custom: true, colors: ['#06182e', '#187eaa', '#b0f6ef'] },
  forest: { name: 'Emerald', custom: true, colors: ['#071f20', '#258e71', '#d3f3ad'] },
  candy: { name: 'Candy', custom: true, colors: ['#1a0b2e', '#ff4f9a', '#7af0ff'] },
  ember: { name: 'Campfire', custom: true, colors: ['#140604', '#e23b12', '#ffd27a'] },
});

/** Convert a validated #RRGGBB colour to the GPU's red/green/blue range (0..1). */
export function hexToRgb(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error('Expected a six-digit hex colour.');
  return [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16) / 255);
}

/** First three colours for shader styles. A short list repeats its last colour. */
export function shaderColors(colors) {
  const list = Array.isArray(colors) ? colors.filter(hex => /^#[0-9a-f]{6}$/i.test(hex)) : [];
  const pick = index => list[Math.min(index, Math.max(0, list.length - 1))] || '#000000';
  return [0, 1, 2].map(index => hexToRgb(pick(index)));
}

// What 50 means for each effect, in the shaders' own units.
export const EFFECT_DEFAULTS = Object.freeze([
  { zoom: 1, density: 1, distortion: 1 },
  { zoom: 1.7, density: 2.2, distortion: 1.25 },
  { zoom: 1.6, density: 2.4, distortion: 0.7 },
  { zoom: 1.15, density: 1.4, distortion: 1.1 },
  // Starfield defaults.
  { zoom: 2.2, density: 4, distortion: 1.85, brightness: 1.55, contrast: 1.4 },
  { zoom: 1.2, density: 1.2, distortion: 1.3 },
  { zoom: 1.1, density: 1, distortion: 1.4 },
  { zoom: 1.4, density: 2.2, distortion: 0.6 },
  { zoom: 1, density: 1.1, distortion: 0.8 },
  { zoom: 1.2, density: 1.3, distortion: 0.8 },
  { zoom: 1.3, density: 1.6, distortion: 0.4 },
  { zoom: 1.2, density: 1.4, distortion: 0.4 },
  { zoom: 1.1, density: 1.3, distortion: 1 },
  { zoom: 1, density: 1.2, distortion: 0.6 },
  { zoom: 1.2, density: 1.4, distortion: 0.5 },
  { zoom: 1.1, density: 1.2, distortion: 0.2 },
  { zoom: 1, density: 1.5, distortion: 0.8 },
  { zoom: 1, density: 1.3, distortion: 0.6 },
  { zoom: 1.2, density: 1.5, distortion: 0.6 },
  { zoom: 1.2, density: 1.8, distortion: 0.3 },
  { zoom: 1, density: 1.5, distortion: 0.4 },
  { zoom: 1, density: 1, distortion: 0.5 },
  { zoom: 1, density: 1, distortion: 0.5 },
  // Lightning keeps its rain off until you ask for it.
  { zoom: 1, density: 1, distortion: 0.8, storm: 'off' },
  { zoom: 1, density: 1.2, distortion: 0.7 },
  { zoom: 1, density: 1.2, distortion: 0.7 },
  { zoom: 1, density: 1.4, distortion: 0.6 },
  { zoom: 1, density: 1, distortion: 0.8 },
  { zoom: 1, density: 1.2, distortion: 0.6 },
  { zoom: 1, density: 1.2, distortion: 0.6 },
  { zoom: 1, density: 1.2, distortion: 0.6 },
  // Old-school styles share a neutral coordinate system.
  ...Array.from({ length: 24 }, () => ({ zoom: 1, density: 1, distortion: 1 })),
]);
