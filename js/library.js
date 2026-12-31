// The single-file library: every style behind one start() call.
import { DETAILS } from './scope.js';
import { EFFECTS } from './catalog.js';
import { COLOR_PRESETS } from './config.js';
import { BLEND_MODES as blendModes, TRANSITIONS as transitions } from './compositor.js';
import { createGalaxyLayer } from './galaxy-renderer.js';
import { createScene } from './renderer.js';
import { MORPH_TYPES, VERSION as version } from './settings.js';
import { SHARED_GLSL, styleGlsl } from './shaders.js';

const styles = EFFECTS.map(({ id, slug }) => {
  const own = styleGlsl(slug);
  // The shared code is stored once and joined to a style only when that style is used.
  return own ? { id, slug, get shader() { return SHARED_GLSL + own; } } : { id, slug, layer: createGalaxyLayer };
});

export const effects = Object.freeze(EFFECTS.map(({ slug, name, description }) => Object.freeze({ slug, name, description, needsDetailedAudio: DETAILS.includes(slug) })));
export const palettes = Object.freeze(Object.keys(COLOR_PRESETS));
export const morphTypes = Object.freeze(MORPH_TYPES.filter(name => name !== 'auto'));
export { blendModes, transitions, version };

/** Start a scene: `target`, `background`, and `groups` of backgrounds from bottom to top. */
export function start(options = {}) {
  return createScene(options, styles);
}
