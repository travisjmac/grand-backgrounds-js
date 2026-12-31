import { createDrawing } from './retro-art.js';
import { DETAILS, createScope, readSamples } from './scope.js';
import { ordinary } from './catalog.js';
import { shaderColors } from './config.js';
import { SILENCE, audioContext, createAudioInput } from './audio.js';
import { createColorCycle } from './color-cycle.js';
import { createBackdrop, isEmpty, ownBackground, readBackground } from './backdrop.js';
import { QUAD_VERTEX, buildProgram, createCompositor } from './compositor.js';
import { canBendPage, createPageMorph } from './page-morph.js';
import { MAX_LAYERS, POSITIONS, PULSES, TRIGGERS, engineOptions, mergeSettings, nameDefaults, percent, randomSettings, readDefaults, readName, readSettings, readTriggers, resolveSettings } from './settings.js';
import { createWeather, createWeatherSound } from './weather.js';

const UNIFORMS = ['resolution', 'elapsedSeconds', 'pointerPosition', 'density', 'bend', 'patternScale', 'pointerInfluence', 'brightness', 'contrast', 'colorRange', 'firstColors', 'secondColors', 'recolored', 'colorFront', 'audio', 'audioFlow', 'weather', 'seeThrough', 'bands', 'caps', 'trace', 'studio', 'audioGain'];
// Effects that are mostly dark, so what is beneath stays visible through them.
const SEE_THROUGH = ['starfield', 'galaxies', 'aurora', 'caustics', 'circuit', 'embers-rising', 'truchet', 'magnetic-fields', 'ripple-glass', 'galaxy', 'frost', 'neon-city', 'rainstorm', 'snowstorm', 'falling-leaves', 'cherry-blossoms', 'fireflies', 'fog', 'bubbles', 'confetti', 'hearts'];
const NAVY = '#070816', ABOVE = '2147483000', EASE_MS = 300;
const pickOne = list => list[Math.floor(Math.random() * list.length)];
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const finite = (value, fallback) => (value === undefined || value === null || value === '' || !Number.isFinite(Number(value)) ? fallback : Number(value));
const given = value => value !== undefined && value !== null;
const ease = t => t * t * (3 - 2 * t);
const toward = (value, goal, step) => (value < goal ? Math.min(goal, value + step) : Math.max(goal, value - step));

function findTarget(value) {
  if (value === undefined) value = document.body;
  if (typeof value === 'string') {
    const found = document.querySelector(value);
    if (!found) throw new TypeError(`start() found no element for target "${value}".`);
    value = found;
  }
  if (!(value instanceof HTMLElement)) throw new TypeError('start() needs a target that exists: an HTML element, a canvas or a selector. Run it after the page body exists.');
  return value;
}

/**
 * The engine behind start(). `styles` lists the effects this build can draw:
 * one for an individual effect module, all of them for the single-file library.
 */
export function createScene(options, styles) {
  if (options instanceof Element || options === null || typeof options !== 'object') throw new TypeError('start() takes one object: start({ target, background, groups: [{ backgrounds: [{ effect }] }] }).');
  const target = findTarget(options.target);
  function findStyle(name) {
    if (name === undefined) return styles[0];
    const style = styles.find(item => item.slug === name);
    if (!style) throw new RangeError(`Unknown effect "${name}". Available here: ${styles.map(item => item.slug).join(', ')}.`);
    return style;
  }
  function readPlacement(source, now) {
    if (source.position !== undefined && !POSITIONS.includes(source.position)) throw new RangeError(`Unknown position "${source.position}". Choose ${POSITIONS.join(' or ')}.`);
    const read = readDefaults(source), triggers = { ...now.triggers, ...read.triggers };
    return {
      background: 'background' in source ? source.background : now.background,
      backing: 'background' in source ? readBackground(source.background) : now.backing,
      position: source.position ?? now.position, clearDark: source.clearDark === undefined ? now.clearDark : Boolean(source.clearDark),
      scanlines: percent(source.scanlines, now.scanlines),
      quality: percent(source.quality, now.quality),
      defaults: mergeSettings(now.defaults, read.settings),
      triggers: Object.fromEntries(Object.entries(triggers).filter(([, value]) => value !== null)),
    };
  }
  let scene = readPlacement(options, { background: undefined, backing: null, position: 'behind', clearDark: false, scanlines: 0, quality: 100, defaults: {}, triggers: {} });
  const warned = new Set();
  const warn = text => { if (!warned.has(text)) { warned.add(text); console.warn(`Grand Backgrounds: ${text}.`); } };

  const suppliedCanvas = target instanceof HTMLCanvasElement, wholePage = target === document.body;
  const canvas = suppliedCanvas ? target : document.createElement('canvas');
  const canvasBackground = suppliedCanvas ? ownBackground(canvas) : null; // Read before anything is changed.
  const originalStyle = Object.fromEntries(['position', 'isolation', 'zIndex', 'pointerEvents', 'background', 'mixBlendMode'].map(key => [key, target.style[key]]));
  if (!suppliedCanvas) {
    if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
    Object.assign(canvas.style, { position: wholePage ? 'fixed' : 'absolute', inset: '0', width: '100%', height: '100%' });
    canvas.setAttribute('aria-hidden', 'true');
    target.prepend(canvas);
  }

  const events = new AbortController();
  const on = (object, name, handler) => object.addEventListener(name, handler, { signal: events.signal });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, destroyed = false, lost = false, ready = false;
  let frameId = 0, last = 0, clock = 0;
  let pointer = [0.5, 0.5];
  let buffer = null, compositor = null, backdrop = null, pageMorph = null, observer = null;
  const programs = new Map();

  let groups = []; // Bottom to top, each with its layers. A layer is one background on screen.
  let layers = []; // Every layer of every group, including those still fading out.
  let audio = null, manual = null, levels = { ...SILENCE }, manualBeats = 0;
  let scope, spectrum, waveform;
  const quietBands = new Float32Array(64);
  function readScope(seconds) {
    if (!layers.some(({ picture, change }) => DETAILS.includes(picture.style.slug) || DETAILS.includes(change?.from?.style.slug))) {
      scope = null;
      return;
    }
    scope ??= createScope();
    scope.update(seconds, audio || (manual ? { spectrum, waveform } : null), levels);
  }
  let sound = null, volume = 0.6; // The storm's own sound, once playSound() has been called.
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true });

  // --- What the scene is made of ---------------------------------------------
  const staying = () => layers.filter(layer => !layer.leaving);
  const shown = () => staying().filter(layer => !hiddenNow(layer));
  const hiddenNow = layer => layer.settings.hidden || layer.group.hidden;
  /** Hidden and faded out: nothing to draw or move until it is shown again. */
  const asleep = layer => hiddenNow(layer) && layer.presence === 0 && !layer.leaving;
  const wantedBend = layer => (hiddenNow(layer) || layer.settings.morphType === 'none' ? 0 : layer.settings.morph / 100);
  const morphing = layer => wantedBend(layer) > 0 || layer.bend > 0;
  /** The layer that bends the live page: the highest one that asks for it. */
  const pageLayer = () => layers.findLast(layer => layer.settings.morphType === 'page' && morphing(layer)) || null;
  /** Which picture lies beneath the layers: `target`, `provided` or null. */
  function backingKind() {
    const { backing, position } = scene, own = backing && backing.kind !== 'target' && backing.kind !== 'none';
    const asked = shown().findLast(layer => wantedBend(layer) > 0 && ['target', 'provided'].includes(layer.settings.morphType))?.settings.morphType;
    if (asked === 'provided' && !own) warn('morphType "provided" needs a picture, and no background was given. Only the layers beneath are bent');
    if (position === 'above') { if (asked || own || backing?.kind === 'target') warn('a background is not drawn while position is "above", because it would cover the page. Only the layers are drawn'); return null; }
    if (backing?.kind === 'none') return null;
    if (asked === 'target') return 'target';
    if (own) return 'provided';
    if (backing?.kind === 'target') return 'target';
    return !backing && shown().some(layer => wantedBend(layer) > 0 && layer.settings.morphType === 'auto') ? 'target' : null;
  }
  /**
   * The blend between the whole picture and the live page, done by the browser.
   * It belongs to the lowest layer, which has nothing else beneath it. Null when
   * the picture does not mix with the page.
   */
  function pageBlend(kind = backingKind()) {
    const lowest = shown()[0]?.settings.blend;
    if (!lowest || kind) return null;
    // With no background named, screen shows the effect as it is; any other blend was asked for.
    return scene.backing?.kind === 'none' || (!scene.backing && !['screen', 'normal'].includes(lowest)) ? lowest : null;
  }
  const fallback = () => Boolean(backdrop?.behind && backingKind());
  const clearing = () => scene.clearDark || (scene.position === 'above' && !pageBlend()) || fallback();
  function sizes() {
    const rect = canvas.getBoundingClientRect();
    return { cssWidth: Math.max(1, rect.width), cssHeight: Math.max(1, rect.height), width: canvas.width, height: canvas.height };
  }
  function applyPlacement() {
    const kind = backingKind(), blend = pageBlend(kind), above = scene.position === 'above', { backing } = scene;
    const css = kind === 'provided' ? (backing.kind === 'css' ? backing.css : typeof backing.source === 'string' && backdrop?.behind ? `url(${JSON.stringify(backing.source)}) ${backing.position} / ${backing.fit === 'fill' ? '100% 100%' : backing.fit} no-repeat` : NAVY) : null;
    canvas.style.background = css ? css : blend || kind === 'target' || clearing() || scene.backing?.kind === 'none' ? 'transparent' : NAVY;
    canvas.style.mixBlendMode = !blend || blend === 'normal' ? (suppliedCanvas ? originalStyle.mixBlendMode : 'normal') : blend === 'add' ? 'plus-lighter' : blend;
    // Above the page, the picture covers everything but lets every click through.
    canvas.style.zIndex = above ? ABOVE : suppliedCanvas ? originalStyle.zIndex : '-1';
    canvas.style.pointerEvents = above || !suppliedCanvas ? 'none' : originalStyle.pointerEvents;
    if (!suppliedCanvas) {
      // A blend stops at an isolated element. The body's own background is painted
      // outside the body, so isolating the body would hide it from the blend.
      const outside = wholePage && isEmpty(ownStyle(document.documentElement));
      target.style.isolation = blend && outside ? originalStyle.isolation : 'isolate';
    }
    if (!backdrop || !ready) return;
    if (!kind) backdrop.show(null, sizes());
    else if (kind === 'target') {
      const style = canvasBackground || ownBackground(target);
      if (isEmpty(style)) warn('the target has no CSS background of its own, so there is no picture beneath the layers');
      backdrop.show({ style }, sizes());
    } else backdrop.show(backing.kind === 'css' ? { style: computed(backing.css) } : backing, sizes());
  }
  const ownStyle = element => { const style = getComputedStyle(element); return { 'background-image': style.backgroundImage, 'background-color': style.backgroundColor }; };
  /** CSS as the page understands it: variables, relative addresses and all. */
  function computed(css) {
    const probe = document.createElement('i'); probe.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden'; probe.style.background = css;
    (suppliedCanvas ? document.body : target).append(probe);
    try { return ownBackground(probe); } finally { probe.remove(); }
  }

  // --- Drawing -------------------------------------------------------------
  const makePicture = (style, settings) => { const engine = engineOptions(style.slug, settings); return { style, engine, elapsed: 0, flow: 0, particles: null, weather: createWeather(style.slug, engine) }; };
  const ownColors = ({ palette, colors }) => ({ custom: palette !== 'original', colors });
  function dropPicture(picture) {
    if (!picture) return;
    if (!lost) {
      picture.particles?.destroy();
      picture.drawing?.destroy();
    }
    picture.particles = picture.drawing = null;
  }
  function prepare(picture) {
    if (!ready || lost) return; // Restoring the context prepares every picture again.
    if (picture.style.layer) { picture.particles ??= picture.style.layer(gl, picture.engine); return; }
    if (programs.has(picture.style.slug)) return;
    const program = buildProgram(gl, QUAD_VERTEX, picture.style.shader);
    programs.set(picture.style.slug, { program, uniforms: Object.fromEntries(UNIFORMS.map(name => [name, gl.getUniformLocation(program, name)])) });
  }
  function drawPicture(picture, destination, seeThrough, cycle) {
    const { engine } = picture;
    gl.bindFramebuffer(gl.FRAMEBUFFER, destination ? destination.framebuffer : null);
    const felt = [levels.bass, levels.mid, levels.treble, levels.beat].map((value, band) => Math.min(1.5, value * engine.felt[band]));
    if (picture.style.layer) { picture.particles.draw({ ...engine, seeThrough }, pointer, felt, cycle); return; }
    const { program, uniforms } = programs.get(picture.style.slug);
    gl.useProgram(program);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.elapsedSeconds, picture.elapsed);
    gl.uniform2f(uniforms.pointerPosition, ...pointer);
    gl.uniform1f(uniforms.density, engine.density); gl.uniform1f(uniforms.bend, engine.distortion);
    gl.uniform1f(uniforms.patternScale, engine.zoom); gl.uniform1f(uniforms.pointerInfluence, engine.influence);
    gl.uniform1f(uniforms.brightness, engine.brightness); gl.uniform1f(uniforms.contrast, engine.contrast);
    gl.uniform1i(uniforms.colorRange, engine.range);
    const reactive = engine.reactivity > 0;
    const bands = reactive ? scope?.bands : quietBands;
    if (uniforms.studio) {
      picture.drawing ??= createDrawing(gl,picture.style.slug);
      picture.drawing.draw(picture,bands,beatCount(),listening() && engine.felt[3]>0,felt);
      gl.uniform1i(uniforms.studio,0);
    }
    if (uniforms.audioGain) gl.uniform3f(uniforms.audioGain,engine.felt[0],engine.felt[1],engine.felt[2]);
    if (uniforms.bands) {
      gl.uniform1fv(uniforms.bands, bands);
      if (uniforms.caps) gl.uniform1fv(uniforms.caps, scope.peaks);
    }
    if (uniforms.trace) gl.uniform1fv(uniforms.trace, scope.wave);
    gl.uniform4f(uniforms.audio, ...felt); gl.uniform1f(uniforms.audioFlow, picture.flow);
    gl.uniform4f(uniforms.weather, ...(picture.weather ? picture.weather.uniform : [0, 0, 1, 0])); gl.uniform1i(uniforms.seeThrough, seeThrough ? 1 : 0);
    const [first, second = first] = cycle ? cycle.sides : [ownColors(engine)];
    gl.uniform3fv(uniforms.firstColors, shaderColors(first.colors).flat()); gl.uniform3fv(uniforms.secondColors, shaderColors(second.colors).flat());
    gl.uniform2f(uniforms.recolored, first.custom ? 1 : 0, second.custom ? 1 : 0); gl.uniform4f(uniforms.colorFront, ...(cycle ? cycle.front : [0, 0, 0, 0]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (uniforms.studio) gl.bindTexture(gl.TEXTURE_2D,null);
  }
  /** One layer on its own, halfway through a change of effect if need be. */
  function drawLayer(layer, seeThrough) {
    const now = compositor.acquire(); drawPicture(layer.picture, now, seeThrough, layer.cycle);
    const { change } = layer;
    if (!change) return now;
    let from = change.still;
    if (!from) { from = compositor.acquire(); drawPicture(change.from, from, seeThrough, layer.cycle); }
    const joined = compositor.acquire();
    compositor.join(from, now, change.type, ease(change.progress), clock, joined);
    if (!change.still) compositor.release(from);
    compositor.release(now);
    return joined;
  }
  function strength(layer) {
    // A pulsing layer keeps a trace of itself in silence and opens up with its band.
    const { pulse } = layer.settings, drive = pulse !== 'none' && listening() ? 0.15 + 0.85 * Math.min(1, levels[pulse]) : 1;
    return clamp(layer.presence * layer.shown * drive, 0, 1);
  }
  const bendOf = layer => layer.presence * layer.bend;
  // Scenery such as clouds and hills belongs at the very bottom, with nothing beneath it.
  const hidesScenery = (layer, bare) => !bare || (shown()[0] || layers[0]) !== layer;
  const isBare = kind => !kind && !clearing() && !pageBlend(kind) && scene.backing?.kind !== 'none';
  function compose() {
    const kind = backingKind(), clearDark = clearing(), bare = isBare(kind), bender = pageLayer();
    const visible = layers.filter(layer => strength(layer) > 0.002 || bendOf(layer) > 0.002);
    let picture = kind ? backdrop.picture(compositor) : null;
    const release = image => { if (image && !image.shared) compositor.release(image); };
    if (!scene.scanlines && visible.length === 1 && !picture && !clearDark && !visible[0].change && !bender && strength(visible[0]) > 0.998) { drawPicture(visible[0].picture, null, hidesScenery(visible[0], bare), visible[0].cycle); return; }
    if (!visible.length) {
      if (picture && scene.scanlines) compositor.crt(picture, scene.scanlines/100, clock, levels.bass);
      else if (picture) compositor.copy(picture, null); else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      release(picture); return;
    }
    visible.forEach((layer, index) => {
      const over = drawLayer(layer, hidesScenery(layer, bare));
      let bend = bendOf(layer);
      if (layer === bender && pageMorph?.active) {
        pageMorph.capture(compositor, over, bend, sizes());
        if (scene.position === 'behind') bend = 0; // The page filter already bends what is drawn here.
      }
      const joined = index < visible.length - 1 || scene.scanlines ? compositor.acquire() : null;
      compositor.join(picture, over, layer.settings.blend, strength(layer), clock, joined, { bend: picture ? bend : 0, clearDark });
      compositor.release(over); release(picture); picture = joined;
    });
    if (scene.scanlines) {
      compositor.crt(picture, scene.scanlines/100, clock, levels.bass);
      release(picture);
    }
  }
  function draw(seconds = 0) {
    if (!ready || lost || destroyed) return;
    readScope(seconds);
    compose();
  }

  // --- Time ----------------------------------------------------------------
  const listening = () => Boolean(audio || manual);
  function checkListeners() {
    if (staying().some(layer => DETAILS.includes(layer.picture.style.slug))) return;
    const responds = ({ group, settings: { pulse, bass, mid, treble, colorCycle } }) => pulse !== 'none' || bass || mid || treble || triggersOf(group).beats || triggersOf(group).moments || colorCycle?.beats || colorCycle?.moments;
    if (staying().length && !staying().some(responds)) warn('music is connected, but no background responds to it yet. Try bass: 60, mid: 30, treble: 20 on one of them, or defaultBass, defaultMid and defaultTreble for all');
  }
  const goal = layer => (layer.leaving || hiddenNow(layer) ? 0 : 1);
  const settled = layer => !layer.change && !layer.leaving && layer.presence === goal(layer) && layer.shown === 1 - layer.settings.transparency / 100 && layer.bend === wantedBend(layer);
  const moving = () => listening() || Boolean(backdrop?.live) || layers.some(layer => !asleep(layer) && (layer.settings.speed > 0 || layer.cycle || !settled(layer))) || live().some(changesItself);
  function stopFrame() { cancelAnimationFrame(frameId); frameId = 0; last = 0; pageMorph?.guard.restart(); }
  function schedule() { if (!frameId && ready && !lost && !destroyed && !paused && !document.hidden && moving()) frameId = requestAnimationFrame(frame); }
  function advancePicture(picture, seconds) {
    const { weather, engine } = picture;
    const step = seconds * engine.speed * (weather ? weather.pace : 1);
    const strike = weather && engine.speed > 0 ? weather.advance(seconds, engine, levels, audio ? audio.moments : 0) : null;
    if (strike !== null) sound?.thunder(strike);
    // Music adds travel of its own; the Speed setting is left alone.
    const push = seconds * (levels.bass * 2.6 * engine.felt[0] + levels.beat * 1.8 * engine.felt[3] + levels.level * 0.8 * engine.reactivity);
    picture.elapsed += step; picture.flow += push;
    picture.particles?.advance(step + push * 0.35, engine);
  }
  function endChange(layer) {
    const { change } = layer;
    if (!change) return;
    dropPicture(change.from);
    if (change.still) compositor?.release(change.still);
    layer.change = null;
  }
  function dropLayer(layer) { endChange(layer); dropPicture(layer.picture); const list = layer.group.layers; if (list.includes(layer)) list.splice(list.indexOf(layer), 1); arrange(); }
  /** Jump to where the fades are heading, for a picture that is standing still. */
  function settle(layer) {
    layer.presence = goal(layer); layer.shown = 1 - layer.settings.transparency / 100; layer.bend = wantedBend(layer);
    layer.picture.weather?.settle(layer.picture.engine);
    if (!layer.settings.colorCycle) layer.cycle = null;
    if (layer.leaving) dropLayer(layer);
  }
  function advance(seconds) {
    clock += seconds;
    if (audio) levels = { ...audio.read(seconds) };
    else if (manual) levels = { ...levels, ...manual };
    const fade = seconds * 1000 / EASE_MS;
    for (const layer of [...layers]) {
      if (asleep(layer)) { endChange(layer); continue; }
      const { change } = layer;
      advancePicture(layer.picture, seconds);
      if (change) {
        if (change.from) advancePicture(change.from, seconds);
        change.progress += seconds * 1000 / change.duration;
        if (change.progress >= 1) endChange(layer);
      }
      if (layer.cycle) {
        const { bass, treble } = layer.settings;
        // Bass pulls one way and treble the other, for a background that follows them.
        layer.cycle.advance(seconds, { bass: bass ? levels.bass : 0, treble: treble ? levels.treble : 0, beats: beatCount(), moments: audio ? audio.moments : 0, listening: listening() });
        if (layer.cycle.done) layer.cycle = null;
      }
      layer.presence = toward(layer.presence, goal(layer), seconds * 1000 / Math.max(1, layer.fade));
      layer.shown = toward(layer.shown, 1 - layer.settings.transparency / 100, fade);
      layer.bend = toward(layer.bend, wantedBend(layer), fade);
      if (layer.leaving && layer.presence <= 0) { dropLayer(layer); applyPlacement(); }
    }
    if (!pageLayer()) closePageMorph();
    if (sound) hearWeather();
    if (!scene.scanlines && compositor.size && layers.length < 2 && !layers[0]?.change && !backingKind() && !clearing()) compositor.trim();
    changeByThemselves(seconds);
  }
  // The sound follows whatever storm is on screen, and falls silent when there is none.
  function hearWeather() {
    let rain = 0, blow = 0;
    for (const { picture, change, presence } of layers) for (const [heard, share] of [[picture, change && !change.still ? change.progress : 1], [change?.from, change ? 1 - change.progress : 0]]) {
      if (!heard?.weather) continue;
      const { style, amount } = heard.weather, loud = amount * share * presence;
      if (style === 'snowstorm') blow = Math.max(blow, loud);
      else { rain = Math.max(rain, loud); blow = Math.max(blow, 0.12 * share * presence + 0.3 * loud); }
    }
    sound.update(rain, blow, Math.sin(clock * 0.7) * 0.6 + Math.sin(clock * 1.9) * 0.4);
  }
  const wakeSound = () => { if (sound) audioContext().resume().catch(() => {}); };
  function frame(now) {
    frameId = 0;
    const seconds = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (pageLayer()) pageMorph?.guard.frame(now);
    advance(seconds); draw(seconds); schedule();
  }
  function openPageMorph() {
    if (pageMorph || !ready || !pageLayer()) return;
    if (suppliedCanvas) { warn('morphType "page" needs an element as the target, not a canvas. Only the layers beneath are bent'); return; }
    if (!canBendPage()) { warn('this browser cannot bend the page itself, so morphType "page" bends only the layers beneath. Chrome and Edge can'); return; }
    pageMorph = createPageMorph({ gl, host: target, fixed: wholePage, warn });
  }
  function closePageMorph() { pageMorph?.destroy(); pageMorph = null; }
  function refresh() {
    if (paused) for (const layer of [...layers]) settle(layer);
    if (pageLayer()) openPageMorph(); else closePageMorph();
    applyPlacement();
    if (!frameId) draw();
    schedule();
  }

  // --- Groups and backgrounds ----------------------------------------------
  // Every entry of `groups` has the same shape, and one background alone is a group of one.
  function assertActive() { if (destroyed) throw new Error('This scene has been destroyed. Start a new one.'); }
  function assertPresent(layer) { assertActive(); if (layer.leaving || !layers.includes(layer)) throw new Error('This background has been removed from the scene.'); }
  function assertRoom(count) { if (count > MAX_LAYERS) throw new RangeError(`A scene can hold ${MAX_LAYERS} backgrounds, and this would make ${count}. Remove some first.`); }
  const present = group => group.layers.filter(layer => !layer.leaving);
  const live = () => groups.filter(group => present(group).length);
  const count = list => list.reduce((sum, { backgrounds }) => sum + backgrounds.length, 0);
  const sameName = (one, two) => given(one) && given(two) && String(one) === String(two);
  const names = () => live().flatMap(group => [group.name, ...present(group).map(layer => layer.id)]).filter(given).map(String);
  let lastName = 0;
  function freeName() { do lastName++; while (names().includes(String(lastName))); return lastName; }
  function checkName(what, name, used) {
    if (!given(name)) return;
    if (readName(name) === undefined) throw new TypeError(`${what} has to be a short text or a number.`);
    if (used.has(String(name))) throw new RangeError(`The name "${name}" is used twice. Every group needs its own, and so does every id.`);
    used.add(String(name));
  }
  function checkBackgrounds(list, used) {
    if (!Array.isArray(list) || !list.length) throw new TypeError('A group needs a backgrounds list with at least one background in it, such as { backgrounds: [{ effect: "aurora" }] }.');
    for (const item of list) {
      const { effect, id, ...settings } = item || {}, stray = ['group', 'backgrounds', ...TRIGGERS].filter(key => key in settings);
      if (stray.length) throw new TypeError(`${stray.join(', ')} belongs to the group, not to a background inside it.`);
      checkName('id', id, used); findStyle(effect); readSettings(settings);
    }
  }
  /** Refuse a list with a mistake in it before anything changes. */
  function checkGroups(list, used = new Set()) {
    if (!Array.isArray(list)) throw new TypeError('groups has to be a list, such as [{ backgrounds: [{ effect: "aurora" }] }].');
    for (const item of list) {
      const { group, hidden, backgrounds, ...rest } = item || {}, stray = Object.keys(rest).filter(key => !TRIGGERS.includes(key));
      if (stray.length) throw new TypeError(`${stray.join(', ')} belongs to a background. Put it inside the group: { backgrounds: [{ ${stray[0]}: ... }] }.`);
      checkName('group', group, used); readTriggers(rest); checkBackgrounds(backgrounds, used);
    }
  }
  /** Bring the flat list up to date after the groups have changed. */
  function arrange() { groups = groups.filter(group => group.layers.length); layers = groups.flatMap(group => group.layers); }
  function put(item, list, index, stays) {
    const place = list.filter(stays), next = index === undefined ? null : place[clamp(Math.round(finite(index, place.length)), 0, place.length)];
    list.splice(next ? list.indexOf(next) : list.length, 0, item);
  }
  /** The group with this name, or the single background with this id. */
  function find(name) {
    assertActive();
    const item = live().find(group => sameName(group.name, name)) || staying().find(layer => sameName(layer.id, name));
    if (!item) throw new RangeError(`There is no group named "${name}". The scene has ${live().map(group => `"${group.name}"`).join(', ') || 'no groups'}.`);
    return item;
  }
  const inside = item => (item.layers ? present(item) : [item]);
  function makeLayer({ effect, id, ...rest }, group, arriving = false) {
    const style = findStyle(effect), own = mergeSettings({}, readSettings(rest)), settings = resolveSettings(style.slug, scene.defaults, own);
    const layer = { id: id ?? undefined, group, picture: makePicture(style, settings), own, settings, change: null, cycle: null, cycling: '', presence: 1, shown: 1 - settings.transparency / 100, bend: 0, fade: transitionOf(settings) === 'cut' ? 0 : settings.transitionDuration, leaving: false };
    prepare(layer.picture);
    layer.presence = arriving && !paused && ready && !document.hidden ? 0 : goal(layer);
    syncCycle(layer); layer.bend = wantedBend(layer); layer.handle = makeHandle(layer);
    return layer;
  }
  /** Start, replace or wind down the colour cycle after the settings have changed. */
  function syncCycle(layer) {
    const { colorCycle } = layer.settings, wanted = JSON.stringify(colorCycle), own = ownColors(layer.settings);
    if (wanted === layer.cycling) return;
    layer.cycling = wanted;
    if (colorCycle) layer.cycle = createColorCycle(colorCycle, own, layer.cycle?.main);
    else layer.cycle?.end(own);
  }
  const without = source => Object.fromEntries(Object.entries(source).filter(([, value]) => value !== null));
  const makeGroup = ({ group, hidden, ...rest }) => ({ name: group ?? freeName(), named: given(group), own: without(readTriggers(rest)), hidden: Boolean(hidden), timer: null, layers: [] });
  function addGroup(request, index, arriving) {
    const group = makeGroup(request);
    group.layers = request.backgrounds.map(item => makeLayer(item, group, arriving));
    put(group, groups, index, item => present(item).length); arrange();
    return group;
  }
  const copy = value => (Array.isArray(value) ? value.map(copy) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, own]) => [key, copy(own)])) : value);
  // "never" only stops changes that happen by themselves. One asked for still needs a transition.
  const transitionOf = ({ transition }) => (transition !== 'never' ? transition : scene.defaults.transition && scene.defaults.transition !== 'never' ? scene.defaults.transition : 'morph');
  /**
   * Change a background's settings, and its effect when `request` names another one.
   * Returns whether the effect changed.
   */
  function changeLayer(layer, { effect, ...request }, from = layer.own) {
    const before = layer.picture.style, style = effect === undefined ? before : findStyle(effect);
    const own = mergeSettings(from, readSettings(request)), settings = resolveSettings(style.slug, scene.defaults, own), type = transitionOf(settings), duration = settings.transitionDuration;
    if (settings.hidden !== layer.settings.hidden) layer.fade = type === 'cut' ? 0 : duration;
    if (style === before) { layer.own = own; layer.settings = settings; layer.picture.engine = engineOptions(style.slug, settings); syncCycle(layer); return false; }
    const next = makePicture(style, settings);
    prepare(next); // Compile first, so a failure leaves the current picture running.
    const instant = type === 'cut' || duration === 0 || paused || document.hidden || !ready || lost || asleep(layer);
    // Interrupted halfway: carry on from exactly what this background shows now.
    let still = null;
    if (!instant && layer.change) {
      readScope(0); // This draws outside draw(), possibly before the first frame of a music style.
      still = drawLayer(layer, hidesScenery(layer, isBare(backingKind())));
    }
    endChange(layer);
    const previous = layer.picture;
    layer.picture = next; layer.own = own; layer.settings = settings; syncCycle(layer);
    if (instant || still) dropPicture(previous);
    if (!instant) layer.change = { from: still ? null : previous, still, type, duration, progress: 0 };
    return true;
  }
  const announce = layer => options.onEffectChange?.(layer.handle, api);
  const fadeTime = (layer, { duration } = {}) => (duration === undefined && transitionOf(layer.settings) === 'cut' ? 0 : clamp(finite(duration, layer.settings.transitionDuration), 0, 60000));
  /** Change a whole group: its own trigger, and any other setting in every background it holds. */
  function changeGroup(group, { group: name, hidden, backgrounds, ...request }) {
    const triggers = readTriggers(request), settings = Object.fromEntries(Object.entries(request).filter(([key]) => !TRIGGERS.includes(key))), used = new Set(names());
    used.delete(String(group.name));
    if (name !== undefined) checkName('group', name, used);
    if (backgrounds !== undefined) {
      for (const { id } of present(group)) used.delete(String(id));
      checkBackgrounds(backgrounds, used); assertRoom(staying().length - present(group).length + backgrounds.length);
    }
    if (given(settings.id)) throw new RangeError('An id belongs to one background, so it cannot be set on a whole group.');
    findStyle(settings.effect); readSettings(settings);
    if (name !== undefined) { group.named = name !== null; group.name = name ?? freeName(); }
    group.own = without({ ...group.own, ...triggers });
    const changed = backgrounds === undefined ? [] : fill(group, backgrounds);
    if (Object.keys(settings).length) for (const layer of present(group)) if (changeLayer(layer, settings) && !changed.includes(layer)) changed.push(layer);
    if (given(hidden)) reveal(group, !hidden);
    refresh(); changed.forEach(announce);
  }
  function changeOne(layer, request) {
    const { id, ...settings } = request;
    if (id !== undefined) { const used = new Set(names()); used.delete(String(layer.id)); checkName('id', id, used); }
    checkBackgrounds([{ effect: layer.picture.style.slug, ...settings }], new Set());
    if (id !== undefined) layer.id = id ?? undefined;
    const changed = changeLayer(layer, settings);
    refresh(); if (changed) announce(layer);
  }
  function reveal(item, visible, how) {
    if (item.layers) item.hidden = !visible; else changeLayer(item, { hidden: visible ? null : true });
    for (const layer of inside(item)) layer.fade = fadeTime(layer, how);
    refresh();
  }
  function fadeOut(layer, how) { layer.leaving = true; layer.fade = fadeTime(layer, how); if (!ready || lost || document.hidden || layer.presence === 0) dropLayer(layer); }
  function remove(item, how) { for (const layer of inside(item)) fadeOut(layer, how); refresh(); }
  /** Make a group hold what `wanted` lists: change what is there, add what is missing and fade out the rest. */
  function fill(group, wanted) {
    const now = present(group), changed = [], matches = wanted.map(({ id }) => now.find(layer => sameName(layer.id, id)));
    const rest = now.filter(layer => !matches.includes(layer)); // Those without a matching id are taken in order.
    const list = wanted.map((request, place) => {
      const layer = matches[place] || rest.shift(), { effect = styles[0].slug, id, ...settings } = request;
      if (!layer) return makeLayer(request, group, true);
      layer.id = id ?? undefined;
      if (changeLayer(layer, { ...settings, effect }, {})) changed.push(layer);
      return layer;
    });
    group.layers = [...list, ...group.layers.filter(layer => !list.includes(layer))]; arrange();
    for (const layer of rest) fadeOut(layer);
    return changed;
  }
  function replaceGroups(wanted) {
    checkGroups(wanted); assertRoom(count(wanted));
    const now = live(), changed = [], matches = wanted.map(({ group }) => now.find(item => item.named && sameName(item.name, group)));
    const rest = now.filter(group => !matches.includes(group));
    const list = wanted.map((request, place) => {
      const found = matches[place] || rest.shift();
      if (!found) return { made: request };
      found.own = without(readTriggers(request)); found.hidden = Boolean(request.hidden);
      return { found, request };
    });
    for (const group of rest) for (const layer of present(group)) fadeOut(layer);
    // Names first, so that a number the library made up never stands in the way of one the page chose.
    for (const { found, request } of list) if (found) { found.named = given(request.group); found.name = request.group ?? null; for (const layer of present(found)) layer.id = undefined; }
    const order = list.map(({ found, request, made }) => {
      if (!found) return addGroup({ ...made, group: made.group ?? undefined }, undefined, true);
      found.name ??= freeName();
      const ids = request.backgrounds; changed.push(...fill(found, ids)); return found;
    });
    groups = [...order, ...groups.filter(group => !order.includes(group))]; arrange();
    return changed;
  }
  /** Move a background inside its group, or into another one. `group: null` gives it a group of its own. */
  function moveLayer(layer, index, name) {
    const from = layer.group, to = name === undefined ? from : name === null ? null : live().find(group => sameName(group.name, name));
    if (to === undefined) { checkName('group', name, new Set(names())); }
    const target = to || makeGroup({ group: name ?? undefined });
    if (!to) groups.splice(groups.indexOf(from) + 1, 0, target);
    from.layers.splice(from.layers.indexOf(layer), 1); layer.group = target;
    put(layer, target.layers, index, item => !item.leaving); arrange(); refresh();
  }
  function makeHandle(layer) {
    const handle = {
      get id() { return layer.id; },
      /** The name of the group it is in. */
      get group() { return layer.group.name; },
      get effect() { return layer.picture.style.slug; },
      /** Its place in its group, from the bottom. */
      get index() { return present(layer.group).indexOf(layer); },
      get changing() { return Boolean(layer.change); },
      get removed() { return layer.leaving || !layers.includes(layer); },
      /** Every setting in effect now, defaults included. */
      get() { return { effect: layer.picture.style.slug, ...(given(layer.id) ? { id: layer.id } : {}), ...copy(layer.settings) }; },
      set(request = {}) { assertPresent(layer); changeOne(layer, request); return handle; },
      hide(how) { assertPresent(layer); reveal(layer, false, how); return handle; },
      show(how) { assertPresent(layer); reveal(layer, true, how); return handle; },
      move(index, { group } = {}) { assertPresent(layer); moveLayer(layer, index, group); return handle; },
      remove(how) { assertPresent(layer); remove(layer, how); },
    };
    return handle;
  }
  const triggersOf = group => ({ every: 0, beats: 0, moments: false, ...scene.triggers, ...group.own });
  const describe = group => ({
    ...(group.named ? { group: group.name } : {}), ...copy(group.own), ...(group.hidden ? { hidden: true } : {}),
    backgrounds: present(group).map(layer => ({ effect: layer.picture.style.slug, ...(given(layer.id) ? { id: layer.id } : {}), ...copy(layer.own) })),
  });

  // --- Changing by itself ----------------------------------------------------
  // A number stays as it is; [low, high] gives a new value every time.
  const within = value => (Array.isArray(value) ? value[0] + Math.random() * (value[1] - value[0]) : value);
  const beatCount = () => (audio ? audio.beats : manualBeats);
  const plan = ({ every, beats }) => ({ wait: 0, seconds: within(every), beats: Math.round(within(beats)), lastBeat: beatCount(), lastMoment: audio ? audio.moments : 0 });
  const changesItself = group => { const { every, beats, moments } = triggersOf(group); return Boolean(within(every) || within(beats) || moments); };
  function nextEffect(layer) {
    const { effects, order } = layer.settings, others = staying().filter(item => item !== layer).map(item => item.picture.style.slug), now = layer.picture.style.slug;
    const wanted = effects?.filter(slug => styles.some(item => item.slug === slug)), all = wanted?.length ? wanted : styles.map(item => item.slug).filter(ordinary);
    const free = slug => slug !== now && !others.includes(slug);
    // Above another background, prefer effects that leave it visible.
    const clear = !wanted?.length && shown()[0] !== layer ? all.filter(slug => SEE_THROUGH.includes(slug)) : [], pool = clear.some(free) ? clear : all;
    if (order === 'shuffle') return pickOne(pool.filter(free));
    const start = pool.indexOf(now);
    return pool.map((slug, step) => pool[(start + 1 + step) % pool.length]).find(free);
  }
  const randomLook = (effect, lowest) => ({ ...randomSettings(effect), ...(lowest ? {} : { blend: pickOne(['screen', 'add', 'lighten']), transparency: Math.round(within([10, 50])) }) });
  /** Whether it is time for the group to change. Starts the next wait when it is. */
  function isDue(group, triggers, seconds) {
    const plans = JSON.stringify(triggers);
    if (group.timer?.plans !== plans) group.timer = { ...plan(triggers), plans };
    const { timer } = group, moments = audio ? audio.moments : 0;
    timer.wait += seconds;
    // A big moment may interrupt a change of effect; waiting would miss it.
    const moment = triggers.moments && audio && moments !== timer.lastMoment;
    timer.lastMoment = moments;
    const due = moment || (timer.beats && listening() ? beatCount() - timer.lastBeat >= timer.beats : timer.seconds > 0 && timer.wait >= timer.seconds);
    if (!due || (group.layers.some(layer => layer.change) && !moment)) return false;
    group.timer = { ...plan(triggers), plans };
    return true;
  }
  /** Give every background of a group its next effect, at the same moment. Returns those that changed. */
  function advanceGroup(group) {
    // One set to never stays. Those with a list of their own choose first, because they have fewer to choose from.
    const list = present(group).filter(layer => !hiddenNow(layer) && layer.settings.transition !== 'never').sort((one, two) => Boolean(two.settings.effects) - Boolean(one.settings.effects));
    return list.filter(layer => {
      const effect = nextEffect(layer);
      return effect && changeLayer(layer, { ...(layer.settings.vary ? randomLook(effect, shown()[0] === layer) : {}), effect });
    });
  }
  function changeByThemselves(seconds) {
    const changed = [];
    for (const group of groups) {
      if (!present(group).some(layer => !hiddenNow(layer)) || !changesItself(group)) group.timer = null;
      else if (isDue(group, triggersOf(group), seconds)) changed.push(...advanceGroup(group));
    }
    if (!changed.length) return;
    applyPlacement();
    changed.forEach(announce); // Everything that changes at this moment is in place by now.
  }

  // --- GPU lifetime --------------------------------------------------------
  function resize() {
    if (destroyed || lost || !ready) return;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width), height = Math.max(1, rect.height);
    const ratio = Math.min(devicePixelRatio || 1, 1.5, 1920 / width) * Math.max(25, scene.quality) / 100;
    const w = Math.max(1, Math.round(width * ratio)), h = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      for (const layer of layers) if (layer.change?.still) endChange(layer); // The saved picture no longer fits.
    }
    gl.viewport(0, 0, w, h); applyPlacement(); draw();
  }
  function release() {
    stopFrame();
    for (const layer of layers) { endChange(layer); dropPicture(layer.picture); }
    closePageMorph();
    if (gl && !lost) {
      backdrop?.destroy(); compositor?.destroy();
      for (const { program } of programs.values()) gl.deleteProgram(program);
      if (buffer) gl.deleteBuffer(buffer);
    } else backdrop?.pause();
    programs.clear(); compositor = buffer = backdrop = null; ready = false;
  }
  function initialize() {
    // Old handles died with a lost context; deleting them now would raise errors.
    programs.clear(); compositor = createCompositor(gl); lost = false; ready = true;
    if (backdrop) backdrop.forget(); else backdrop = createBackdrop({ gl, warn, redraw() { if (destroyed) return; applyPlacement(); if (!frameId) draw(); schedule(); } });
    if (paused) backdrop.pause();
    buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    for (const layer of layers) prepare(layer.picture);
    resize(); refresh();
  }

  const api = {
    get canvas() { return canvas; },
    get target() { return target; },
    get supported() { return Boolean(gl); },
    get paused() { return paused; },
    get destroyed() { return destroyed; },
    get effects() { return styles.map(item => item.slug); },
    /** The groups, bottom to top, each with its name, triggers and backgrounds. */
    get groups() { return live().map(group => ({ group: group.name, ...copy(triggersOf(group)), hidden: group.hidden, backgrounds: present(group).map(layer => layer.handle) })); },
    /** Every background of every group, bottom to top. */
    get backgrounds() { return staying().map(layer => layer.handle); },
    // Include scheduled styles so switching within a group keeps the same audio input.
    get needsDetailedAudio() {
      return staying().some(({ picture, settings }) => DETAILS.includes(picture.style.slug)
        || settings.effects?.some(slug => DETAILS.includes(slug)));
    },
    get changing() { return layers.some(layer => Boolean(layer.change) || layer.leaving || layer.presence !== goal(layer)); },
    get sounding() { return Boolean(sound); },
    get audioLevels() { return Object.fromEntries(Object.entries(levels).map(([name, value]) => [name, value * 100])); },
    /** The scene as it was asked for. Pass it to start() to get it back. */
    getConfig() {
      const { background, position, clearDark, scanlines, quality, defaults, triggers } = scene;
      return { ...(background === undefined ? {} : { background }), position, clearDark, scanlines, quality, ...copy(nameDefaults({ ...defaults, ...triggers })), groups: live().map(describe) };
    },
    /** Add a group on top, or at a place in the list. Returns its name, which is a number when you give none. */
    add(request = {}, { index } = {}) {
      assertActive(); checkGroups([request], new Set(names())); assertRoom(staying().length + count([request]));
      const group = addGroup(request, index, true); refresh(); return group.name;
    },
    // These take a group's name and act on every background in it. The id of a single background works as well.
    change(name, request = {}) { const item = find(name); if (item.layers) changeGroup(item, request); else changeOne(item, request); return api; },
    /** Let a group change now, as its own trigger would: every background goes to its next effect. */
    next(name) { const item = find(name), group = item.layers ? item : item.group; group.timer = null; const changed = advanceGroup(group); refresh(); changed.forEach(announce); return api; },
    hide(name, how) { reveal(find(name), false, how); return api; },
    show(name, how) { reveal(find(name), true, how); return api; },
    remove(name, how) { remove(find(name), how); return api; },
    /** Move a group to another place in the stack. 0 is the bottom. */
    move(name, index) {
      const item = find(name), group = item.layers ? item : item.group;
      groups.splice(groups.indexOf(group), 1); put(group, groups, index, own => present(own).length); arrange(); refresh(); return api;
    },
    /** Change whole-scene settings. `groups` replaces the list, changing what it can. */
    set(request = {}) {
      assertActive();
      const before = scene; scene = readPlacement(request, scene);
      let changed = [];
      try { if (request.groups !== undefined) changed = replaceGroups(request.groups); } catch (error) { scene = before; throw error; }
      const sharper = scene.quality !== before.quality;
      for (const layer of layers) changeLayer(layer, {}); // The defaults may have changed.
      if (sharper) resize();
      refresh(); changed.forEach(announce); return api;
    },
    connectAudio(source) {
      assertActive();
      const input = createAudioInput(source);
      audio?.destroy(); audio = input; manual = null; scope = null; for (const { timer } of groups) if (timer) timer.lastBeat = timer.lastMoment = 0; setTimeout(() => { if (audio === input) checkListeners(); }, 1000); schedule(); return api;
    },
    setAudio(values) {
      assertActive();
      if (!values) return api.disconnectAudio();
      audio?.destroy(); audio = null;
      const next = { ...(manual || SILENCE) };
      for (const key of PULSES) if (key !== 'none' && values[key] !== undefined) next[key] = percent(values[key], 0) / 100;
      if (values.level === undefined) next.level = next.bass * 0.5 + next.mid * 0.3 + next.treble * 0.2;
      if (next.beat > 0.8 && !(manual?.beat > 0.8)) manualBeats++;
      if (values.spectrum !== undefined || !manual) spectrum = readSamples(values.spectrum,64);
      if (values.waveform !== undefined || !manual) waveform = readSamples(values.waveform,256,true);
      manual = next; levels = { ...next }; refresh(); return api;
    },
    disconnectAudio() { assertActive(); audio?.destroy(); audio = manual = null; scope = null; levels = { ...SILENCE }; refresh(); return api; },
    /** Rain, wind and thunder for the storm styles. Browsers wait for a click or key press first. */
    playSound(request = {}) {
      assertActive();
      volume = percent(request.volume, volume * 100) / 100;
      sound ??= createWeatherSound(audioContext());
      sound.setVolume(volume); hearWeather(); wakeSound(); schedule(); return api;
    },
    stopSound() { assertActive(); sound?.stop(); sound = null; return api; },
    /** Make lightning strike now, in every storm on screen. */
    strike() {
      assertActive();
      for (const { picture } of layers) if (picture.weather) { const far = picture.weather.strike(); sound?.thunder(far); }
      refresh(); return api;
    },
    pause() { assertActive(); paused = true; stopFrame(); backdrop?.pause(); return api; },
    resume() { assertActive(); paused = false; stopFrame(); backdrop?.play(); schedule(); return api; },
    /** Fit to the target now, and read its CSS background again. */
    resize() { assertActive(); resize(); return api; },
    destroy() {
      if (destroyed) return;
      release(); audio?.destroy(); audio = null; sound?.stop(); sound = null; destroyed = true; events.abort(); observer?.disconnect();
      if (!suppliedCanvas) { canvas.remove(); target.style.position = originalStyle.position; target.style.isolation = originalStyle.isolation; }
      else for (const key of ['zIndex', 'pointerEvents', 'background', 'mixBlendMode']) canvas.style[key] = originalStyle[key];
    },
  };

  observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
  observer?.observe(suppliedCanvas ? canvas : target);
  on(window, 'resize', resize);
  on(window, 'pointermove', event => {
    const rect = canvas.getBoundingClientRect();
    pointer = [clamp((event.clientX - rect.left) / Math.max(1, rect.width), 0, 1), clamp(1 - (event.clientY - rect.top) / Math.max(1, rect.height), 0, 1)];
    if (!frameId && layers.some(layer => layer.settings.pointer > 0)) draw();
  });
  on(document, 'visibilitychange', () => { stopFrame(); schedule(); });
  on(reduced, 'change', () => { if (reduced.matches) api.pause(); else api.resume(); });
  on(canvas, 'webglcontextlost', event => {
    event.preventDefault(); for (const layer of layers) endChange(layer);
    lost = true; stopFrame(); backdrop?.forget(); pageMorph?.destroy(); pageMorph = null;
    for (const layer of layers) dropPicture(layer.picture);
  });
  on(canvas, 'webglcontextrestored', () => {
    try { initialize(); } catch (error) { release(); console.error('Grand Backgrounds: unable to restore graphics.', error); }
  });
  on(window, 'pagehide', event => { if (event.persisted) stopFrame(); else api.destroy(); });
  on(window, 'pageshow', schedule);
  for (const name of ['pointerdown', 'keydown']) on(window, name, wakeSound);
  try {
    if (options.backgrounds !== undefined || options.effect !== undefined) throw new TypeError('Backgrounds go inside a group: start({ groups: [{ backgrounds: [{ effect: "aurora" }] }] }).');
    const wanted = options.groups === undefined ? [{ backgrounds: [{}] }] : options.groups;
    checkGroups(wanted); assertRoom(count(wanted));
    for (const request of wanted) addGroup(request);
    if (gl) initialize(); else applyPlacement();
    if (options.audio) api.connectAudio(options.audio);
    if (options.sound) api.playSound(options.sound === true ? {} : options.sound);
  } catch (error) { api.destroy(); throw error; }
  return api;
}
