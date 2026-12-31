import { DEFAULT_SETTINGS, COLOR_PRESETS } from './config.js';
import { EFFECTS, getEffect, ordinary } from './catalog.js';
import { CYCLE_STYLES, SHORTEST } from './color-cycle.js';
import { BLEND_MODES, TRANSITIONS } from './compositor.js';

/** Every setting that runs from 0 to 100, in the order the pages show them. */
export const FIELDS = Object.freeze({
  transparency: { label: 'Transparency', help: '0 is solid and 100 is invisible.' },
  morph: { label: 'Morph', help: 'How strongly this layer bends what is beneath it. 0 bends nothing. It works with every blend.' },
  speed: { label: 'Speed', help: '0 holds a still frame, 50 is the normal pace and 100 is the fastest.' },
  scale: { label: 'Scale', help: 'Size of the pattern. 50 is the normal size; bigger numbers make it bigger.' },
  density: { label: 'Density', help: 'How many ribbons, rings, stars or cells there are. 50 is normal.' },
  distortion: { label: 'Distortion', help: 'How strongly the pattern itself bends. 0 keeps the clean geometry and 50 is normal.' },
  brightness: { label: 'Brightness', help: '0 is black and 50 is normal.' },
  contrast: { label: 'Contrast', help: '0 is flat grey and 50 is normal.' },
  pointer: { label: 'Pointer', help: 'How strongly the pointer disturbs the picture. 0 turns this off, which is the default.' },
});
/** The parts of the music a layer can follow, each with its own strength from 0 to 100. */
export const BANDS = Object.freeze({ bass: 'Bass', mid: 'Mids', treble: 'Treble' });
export const isHex = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
export const GALAXY_LIMITS = Object.freeze({ min: 2, max: 8 });
export const MAX_COLORS = 32;
export const MAX_LAYERS = 6;
export const STORMS = Object.freeze(['off', 'light', 'steady', 'heavy']);
export const TINTS = Object.freeze(['none', 'warm', 'cool', 'rainbow', 'mono']);
export const PULSES = Object.freeze(['none', 'bass', 'mid', 'treble', 'level', 'beat']);
/** What a layer bends besides the layers beneath it. `auto` is what a morph amount alone gives. */
export const MORPH_TYPES = Object.freeze(['auto', 'none', 'target', 'provided', 'page']);
/** Where the picture sits: behind the page's content, or above it with clicks passing through. */
export const POSITIONS = Object.freeze(['behind', 'above']);
/** Styles with weather: a storm strength, lightning and sound. */
export const WEATHER_STYLES = Object.freeze(['rainstorm', 'snowstorm', 'lightning']);
const NAMES = { blend: BLEND_MODES, transition: [...TRANSITIONS, 'never'], morphType: MORPH_TYPES, pulse: PULSES, order: ['sequence', 'shuffle'] };
/** What makes a group change by itself: seconds, beats, and the big moments of a song. */
export const TRIGGERS = Object.freeze(['every', 'beats', 'moments']);
const SWITCHES = { true: true, 1: true, false: false, 0: false };
const MAX_BACKGROUND = 4000;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const given = value => value !== undefined && value !== null && value !== '';
/** A number from 0 to 100, or the fallback when it is not a number. */
export const percent = (value, fallback) => (given(value) && Number.isFinite(Number(value)) ? clamp(Number(value), 0, 100) : fallback);

/** The settings a layer has when nothing but its effect is chosen. */
export function defaultSettings(effect = 0) {
  const { slug, defaults } = getEffect(effect);
  const meter = slug === 'spectrum-bars' || slug === 'oscilloscope';
  return { ...DEFAULT_SETTINGS, ...(meter ? { bass: 50, mid: 50, treble: 50 } : {}), palette: 'original', colors: [...COLOR_PRESETS.original.colors], storm: defaults.storm || DEFAULT_SETTINGS.storm, lightning: slug !== 'snowstorm' };
}

// Each value is a number, or [low, high] for a new random one every time.
function readSpan(value, low) {
  const list = (Array.isArray(value) ? value : [value]).map(Number);
  if (!list.length || list.length > 2 || !list.every(Number.isFinite)) return undefined;
  const kept = list.map(item => Math.max(low, item)).sort((one, two) => one - two);
  return kept.length === 1 ? kept[0] : kept;
}
/**
 * A colour cycle as plain data: false, true for one with nothing but defaults, or
 * the parts that were given. A list alone means its colours.
 */
function readColorCycle(value, lenient) {
  if (value === 'random' || String(value) in SWITCHES) return value === 'random' || SWITCHES[value];
  const wrong = text => { if (!lenient) throw new RangeError(`colorCycle: ${text}`); }, source = Array.isArray(value) ? { colors: value } : value, result = {};
  if (typeof source !== 'object') { wrong('use true, a list of colours or an object such as { every: 5, style: "tug" }.'); return undefined; }
  if (given(source.colors)) {
    const usable = item => item === 'random' || (item !== 'custom' && Object.hasOwn(COLOR_PRESETS, item)) || isHex(item) || (Array.isArray(item) && item.length >= 1 && item.length <= MAX_COLORS && item.every(isHex));
    const list = Array.isArray(source.colors) ? source.colors : [source.colors], known = list.filter(usable).slice(0, MAX_COLORS);
    if (known.length < list.length) wrong(`colors holds palette names (${Object.keys(COLOR_PRESETS).join(', ')}), "random", #RRGGBB colours, or lists of those colours.`);
    if (known.length) result.colors = known.map(item => (Array.isArray(item) ? item.map(hex => hex.toLowerCase()) : isHex(item) ? item.toLowerCase() : item));
  }
  for (const [key, low] of [['every', SHORTEST], ['beats', 1]]) if (given(source[key]) && Number(source[key]) !== 0) { const own = readSpan(source[key], low); if (own !== undefined) result[key] = own; }
  if (given(source.moments)) result.moments = Boolean(source.moments);
  for (const [key, names] of [['style', CYCLE_STYLES], ['order', NAMES.order]]) if (given(source[key])) { if (names.includes(source[key])) result[key] = source[key]; else wrong(`unknown ${key} "${source[key]}". Choose ${names.join(', ')}.`); }
  if (given(source.duration) && Number.isFinite(Number(source.duration))) result.duration = clamp(Number(source.duration), 0, 60000);
  return Object.keys(result).length ? result : true;
}
/** The triggers in `source` that can be used. Null stays, meaning "use the default". */
export function readTriggers(source = {}) {
  const result = {};
  for (const [key, low] of [['every', 1], ['beats', 1]]) if (source[key] === null) result[key] = null; else if (source[key] !== undefined) { const own = Number(source[key]) === 0 || source[key] === false ? 0 : readSpan(source[key], low); if (own !== undefined) result[key] = own; }
  if (source.moments === null) result.moments = null; else if (source.moments !== undefined) result.moments = Boolean(source.moments);
  return result;
}
/**
 * Check settings and keep only the usable ones. Numbers are brought between 0 and
 * 100, invalid values are left out, and null stays, meaning "use the default". An
 * unknown name throws, unless `lenient` is set.
 */
export function readSettings(source = {}, { lenient = false } = {}) {
  const result = {}, put = (key, read) => { if (source[key] === null) result[key] = null; else if (given(source[key])) { const own = read(source[key]); if (own !== undefined) result[key] = own; } };
  for (const key of [...Object.keys(FIELDS), ...Object.keys(BANDS)]) put(key, value => percent(value, undefined));
  for (const [key, names] of Object.entries(NAMES)) put(key, value => {
    if (names.includes(value)) return value;
    if (key === 'pulse' && value === false) return 'none';
    if (!lenient) throw new RangeError(`Unknown ${key} "${value}". Choose ${names.filter(name => name !== 'auto').join(', ')}.`);
  });
  put('transitionDuration', value => (Number.isFinite(Number(value)) ? clamp(Number(value), 0, 60000) : undefined));
  put('text', value => typeof value === 'string' ? value.slice(0,256) : undefined);
  put('palette', value => (value === 'custom' || Object.hasOwn(COLOR_PRESETS, value) ? value : undefined));
  put('colors', value => (Array.isArray(value) && value.length >= 1 && value.length <= MAX_COLORS && value.every(isHex) ? value.map(hex => hex.toLowerCase()) : undefined));
  put('tint', value => (TINTS.includes(value) ? value : undefined));
  for (const key of ['galaxyMin', 'galaxyMax']) put(key, value => (Number.isFinite(Number(value)) ? clamp(Math.round(Number(value)), GALAXY_LIMITS.min, GALAXY_LIMITS.max) : undefined));
  put('colorCycle', value => readColorCycle(value, lenient));
  put('storm', value => (STORMS.includes(value) ? value : undefined));
  for (const key of ['lightning', 'vary', 'hidden']) put(key, value => SWITCHES[String(value)]);
  put('effects', value => {
    const known = (Array.isArray(value) ? value : [value]).filter(name => { const found = EFFECTS.some(({ slug }) => slug === name); if (!found && !lenient) throw new RangeError(`Unknown effect "${name}" in effects.`); return found; });
    return known.length ? known : undefined;
  });
  return result;
}
const DEFAULT_NAMES = Object.fromEntries([...Object.keys(DEFAULT_SETTINGS), 'palette', 'colors', ...TRIGGERS].filter(key => key !== 'hidden').map(key => [`default${key[0].toUpperCase()}${key.slice(1)}`, key]));
/** The settings given as defaultSpeed, defaultBass and so on, under their own names: { settings, triggers }. */
export function readDefaults(scene, options) {
  const found = {};
  for (const [name, key] of Object.entries(DEFAULT_NAMES)) if (scene[name] !== undefined) found[key] = scene[name];
  return { settings: readSettings(found, options), triggers: readTriggers(found) };
}
/** The same the other way round, for a scene written out as data. */
export const nameDefaults = defaults => Object.fromEntries(Object.entries(DEFAULT_NAMES).filter(([, key]) => defaults[key] !== undefined).map(([name, key]) => [name, defaults[key]]));
/** A group's name or a background's id: any short text or number. */
export const readName = value => ((typeof value === 'string' && value.trim() && value.length <= 64) || Number.isFinite(value) ? value : undefined);
const isPlain = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const without = value => Object.fromEntries(Object.entries(value).filter(([, own]) => own !== null));
/** Lay checked settings over earlier ones. Null takes a setting away again. */
export function mergeSettings(earlier, later) {
  const result = { ...earlier };
  for (const [key, value] of Object.entries(later)) {
    if (value === null) delete result[key];
    else result[key] = value;
  }
  // Naming colours means using them; naming a palette means its own colours.
  if (later.colors && !later.palette) result.palette = 'custom';
  if (later.palette && later.palette !== 'custom') delete result.colors;
  if ((later.palette || later.colors || later.colorCycle) && later.tint === undefined) delete result.tint;
  return result;
}
/** Every setting of a layer: its own, then the scene's defaults, then the effect's. */
export function resolveSettings(effect, defaults = {}, own = {}) {
  const base = defaultSettings(effect), result = { ...base, ...defaults, ...own };
  const { morph, morphType } = { ...defaults, ...own };
  // An amount alone picks the background; a type alone picks a middling amount.
  result.morphType = morphType ?? (morph > 0 ? 'auto' : 'none');
  result.morph = morph ?? (result.morphType === 'none' ? 0 : 50);
  const colors = own.palette ? own.colors : own.colors || defaults.colors;
  result.colors = [...(result.palette === 'custom' ? colors || defaults.colors || base.colors : COLOR_PRESETS[result.palette].colors)];
  if (result.galaxyMin > result.galaxyMax) [result.galaxyMin, result.galaxyMax] = [result.galaxyMax, result.galaxyMin];
  return result;
}

// A smooth curve through three points: `low` at 0, `normal` at 50 and `high` at 100.
function curve(value, low, normal, high) {
  const growth = (high - normal) / (normal - low), share = value / 100;
  return Math.abs(growth - 1) < 0.001 ? low + (high - low) * share : low + (normal - low) * (growth ** (2 * share) - 1) / (growth - 1);
}
/** What the shaders use, worked out from settings that run from 0 to 100. */
export function engineOptions(effect, settings) {
  const own = getEffect(effect).defaults;
  return {
    speed: curve(settings.speed, 0, 3.5, 30),
    zoom: own.zoom * 2.5 ** ((50 - settings.scale) / 50), // The shaders count the other way: larger fits more in.
    density: curve(settings.density, 0.4, own.density, Math.max(4, own.density * 1.6)),
    distortion: curve(settings.distortion, 0, own.distortion, Math.max(2.5, own.distortion * 1.5)),
    brightness: settings.brightness / 50 * (own.brightness || 1),
    contrast: settings.contrast / 50 * (own.contrast || 1),
    influence: settings.pointer / 100 * 3,
    // Bass, mids, treble and beat. A beat is a sudden rise in the bass, so it follows that strength.
    felt: [settings.bass, settings.mid, settings.treble, settings.bass].map(value => value / 50),
    reactivity: (settings.bass + settings.mid + settings.treble) / 150,
    range: TINTS.indexOf(settings.tint),
    text: settings.text,
    palette: settings.palette, colors: settings.colors,
    galaxyMin: settings.galaxyMin, galaxyMax: settings.galaxyMax,
    storm: settings.storm, lightning: settings.lightning,
  };
}

/** A random look that stays close to the effect's own, so it varies without going wild. */
export function randomSettings(effect, random = Math.random) {
  const palettes = Object.keys(COLOR_PRESETS), between = (low, high) => Math.round(low + random() * (high - low));
  return {
    palette: palettes[Math.floor(random() * palettes.length)], speed: between(48, 53), scale: between(38, 62), density: between(40, 60),
    distortion: between(35, 60), brightness: between(45, 55), contrast: between(45, 55), pointer: 0,
    ...(WEATHER_STYLES.includes(getEffect(effect).slug) ? { storm: STORMS[1 + Math.floor(random() * 3)] } : {}),
  };
}

const SCENE_DEFAULTS = { position: 'behind', clearDark: false, scanlines: 0, quality: 100 };
const same = (one, two) => JSON.stringify(one) === JSON.stringify(two);
/** A scene as short plain data, without anything that says what would happen anyway. */
export function compactScene(scene) {
  const { background, groups } = scene, short = {}, read = readDefaults(scene, { lenient: true }), defaults = mergeSettings({}, read.settings);
  if (background) short.background = background;
  for (const [key, value] of Object.entries(SCENE_DEFAULTS)) if (scene[key] !== undefined && scene[key] !== value) short[key] = scene[key];
  Object.assign(short, nameDefaults({ ...defaults, ...without(read.triggers) }));
  const compact = ({ effect, id, ...own }) => {
    const plain = resolveSettings(effect, defaults), full = resolveSettings(effect, defaults, own), kept = {};
    for (const [key, value] of Object.entries(own)) {
      if (key === 'colors' ? full.palette !== 'custom' : key !== 'morph' && key !== 'morphType' && same(full[key], plain[key])) continue;
      kept[key] = value;
    }
    if (kept.colors && kept.palette === 'custom') delete kept.palette;
    if (same([full.morph, full.morphType], [plain.morph, plain.morphType]) || (full.morph === 0 && plain.morph === 0)) { delete kept.morph; delete kept.morphType; }
    if (kept.morphType === 'auto') delete kept.morphType;
    return { effect, ...(id === undefined ? {} : { id }), ...kept };
  };
  short.groups = groups.map(({ hidden, backgrounds, ...rest }) => ({ ...rest, ...(hidden ? { hidden } : {}), backgrounds: backgrounds.map(compact) }));
  return short;
}
/** Share links carry the scene as JSON after #scene=. */
export const sceneHash = scene => `#scene=${encodeURIComponent(JSON.stringify(compactScene(scene)))}`;
export const hasScene = (hash = '') => new URLSearchParams(hash.replace(/^#/, '')).has('scene');
/** Read a share link. Anyone can write one, so everything in it is checked. Returns null when there is no usable scene. */
export function readScene(hash = '') {
  if (!hasScene(hash)) return null;
  let saved;
  try { saved = JSON.parse(new URLSearchParams(hash.replace(/^#/, '')).get('scene')); } catch { return null; }
  if (!saved || !Array.isArray(saved.groups)) return null;
  const taken = new Set(); let count = 0;
  const named = (key, value) => { if (readName(value) === undefined || taken.has(String(value))) return {}; taken.add(String(value)); return { [key]: value }; };
  const groups = saved.groups.map(item => {
    const name = named('group', item?.group), own = (Array.isArray(item?.backgrounds) ? item.backgrounds : []).filter(one => one && EFFECTS.some(({ slug }) => slug === one.effect) && count++ < MAX_LAYERS)
      .map(one => ({ effect: one.effect, ...named('id', one.id), ...mergeSettings({}, readSettings(one, { lenient: true })) }));
    return own.length ? { ...name, ...without(readTriggers(item)), ...(item.hidden === true ? { hidden: true } : {}), backgrounds: own } : null;
  }).filter(Boolean);
  if (!groups.length) return null;
  const { settings, triggers } = readDefaults(saved, { lenient: true });
  const scene = { ...SCENE_DEFAULTS, ...nameDefaults({ ...mergeSettings({}, settings), ...without(triggers) }), groups };
  if (typeof saved.background === 'string' && saved.background.length <= MAX_BACKGROUND) scene.background = saved.background;
  if (POSITIONS.includes(saved.position)) scene.position = saved.position;
  if (typeof saved.clearDark === 'boolean') scene.clearDark = saved.clearDark;
  scene.scanlines = percent(saved.scanlines, 0);
  scene.quality = percent(saved.quality, 100);
  return scene;
}

export const VERSION = '1.2.1';
export const CDN_BASE = `https://cdn.jsdelivr.net/gh/travisjmac/grand-backgrounds-js@v${VERSION}/`;
/** A scene written as JavaScript, with each short background on its own line. */
export function formatScene(scene) {
  const name = key => (/^[a-z_$][\w$]*$/i.test(key) ? key : JSON.stringify(key));
  const value = item => (Array.isArray(item) ? `[${item.map(value).join(', ')}]` : item && typeof item === 'object' ? `{ ${Object.entries(item).map(([key, own]) => `${name(key)}: ${value(own)}`).join(', ')} }` : JSON.stringify(item));
  const block = (item, pad) => {
    const lists = ['groups', 'backgrounds'].filter(key => item[key]), inner = `${pad}  `;
    const parts = Object.entries(item).map(([key, own]) => `${name(key)}: ${!lists.includes(key) ? value(own) : own.length === 1 && key === 'backgrounds' ? `[${block(own[0], inner)}]` : `[\n${own.map(one => `${inner}  ${block(one, `${inner}  `)}`).join(',\n')}\n${inner}]`}`);
    const line = `{ ${parts.join(', ')} }`;
    return !item.groups && line.length <= 84 && !line.includes('\n') ? line : `{\n${inner}${parts.join(`,\n${inner}`)}\n${pad}}`;
  };
  return block(compactScene(scene), '');
}
/** Paste-ready HTML using the single-file library. */
export function makeSnippet(scene, prefix = CDN_BASE) {
  // Text from a shared link must not be able to close the script tag it is printed into.
  return `<script src="${prefix}dist/GrandBackgrounds.min.js"></script>\n<script>\n  const scene = GrandBackgrounds.start(${formatScene(scene).replace(/</g, '\\u003c').replace(/\n/g, '\n  ')});\n</script>`;
}

// Starfield's approved look and the scenes with natural colours open as they are.
const OWN_COLORS = ['spectrum-bars','oscilloscope','falling-blocks','synthwave','falling-code','fire','pixel-landscape','plasma','starfield', ...WEATHER_STYLES, 'falling-leaves', 'cherry-blossoms', 'fireflies', 'fog', 'bubbles', 'confetti', 'hearts'];
/** Ordinary visits are fresh; a shared scene always takes precedence. */
export function openingScene(hash = '', random = Math.random) {
  const saved = readScene(hash);
  if (saved) return saved;
  const pool = EFFECTS.filter(({ slug }) => ordinary(slug));
  const { slug } = pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
  return { ...SCENE_DEFAULTS, groups: [{ backgrounds: [{ effect: slug, ...(OWN_COLORS.includes(slug) ? {} : { palette: 'ocean' }) }] }] };
}
