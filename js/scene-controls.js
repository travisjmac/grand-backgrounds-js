// The controls shared by Start and the Workbench. The live scene holds every
// setting; the controls show one background at a time and change that one.
import { EFFECTS, getEffect } from './catalog.js';
import { COLOR_PRESETS, DEFAULT_SETTINGS, MUSIC_MIX } from './config.js';
import './mp3-player.js';
import { startDemoBeat } from './demo-beat.js';
import { BANDS, FIELDS, GALAXY_LIMITS, MAX_COLORS, MAX_LAYERS, STORMS, TRIGGERS, WEATHER_STYLES, formatScene, isHex, makeSnippet, sceneHash } from './settings.js';
import { CHOICES, CYCLES, CYCLE_COLORS, CYCLE_TIMINGS, TIMINGS, timingOf, triggersFor } from './setting-help.js';

const STORM_NAMES = { snowstorm: ['No snow', 'Light flurry', 'Steady snow', 'Blizzard'], other: ['No rain', 'Quiet rain', 'Steady rain', 'Heavy downpour'] };
// Good company for another background: mostly dark, so both stay visible.
const COMPANIONS = ['starfield', 'bubbles', 'galaxies', 'fireflies', 'hearts', 'confetti', 'caustics'];
const nameOf = slug => getEffect(slug).name;

const slider = (key, { label, help }, more = '') => `<label${more} title="${help}"><span>${label} <output id="${key}-value"></output></span><input id="${key}" data-setting="${key}" type="range" min="0" max="100" step="1" aria-label="${label}"></label>`;
const range = (key, more) => slider(key, FIELDS[key], more), SECONDARY = ' class="secondary-control"'; // Left out of the slim panel.
const choice = key => `<label title="${CHOICES[key].help}">${CHOICES[key].label}<select id="${key}" data-setting="${key}">${CHOICES[key].options.map(([value, name]) => `<option value="${value}">${name}</option>`).join('')}</select></label>`;
const timing = `<label title="Every background in a group changes at the same moment.">Group changes style<select id="timing">${Object.entries(TIMINGS).map(([value, { name }]) => `<option value="${value}">${name}</option>`).join('')}<option value="own" disabled hidden>Its own timing</option></select></label>`;

const TEMPLATE = `
<div class="layers">
  <div class="layer-tabs" id="layer-tabs" role="group" aria-label="Backgrounds, from the bottom up"></div>
  <div class="layer-actions">
    <button type="button" class="button" id="layer-down" title="Move beneath the one below it">Lower</button>
    <button type="button" class="button" id="layer-up" title="Move above the one over it">Raise</button>
    <button type="button" class="button" id="layer-hide">Hide</button>
    <button type="button" class="button" id="layer-remove">Remove</button>
  </div>
</div>
<label id="marquee-row" hidden>Message<input id="marquee-text" type="text" maxlength="256" placeholder="Page title"></label>
<div class="scene-row">
  <label>Style<select id="effect">${EFFECTS.map(({ slug, name }) => `<option value="${slug}">${name}</option>`).join('')}</select></label>
  ${choice('palette')}${choice('blend')}${range('transparency')}
</div>
<div class="scene-row">${range('speed')}${range('scale')}${range('density', SECONDARY)}${range('distortion', SECONDARY)}</div>
<div class="scene-row secondary-control">${range('morph')}${choice('morphType')}${range('brightness')}${range('contrast')}</div>
<div class="weather secondary-control" id="weather" hidden>
  <strong id="weather-title"></strong>
  <div class="scene-row">
    <label><span id="storm-label">Rain</span><select id="storm"></select></label>
    <label class="scene-check"><input id="lightning" type="checkbox"> Lightning &amp; thunder</label>
    <label><span>Sound volume <output id="weather-volume-value"></output></span><input id="weather-volume" type="range" min="0" max="100" step="1" value="60" aria-label="Storm sound volume"></label>
    <button type="button" class="button gold" id="weather-sound">▶ Play storm sound</button>
  </div>
</div>
<details class="over secondary-control"><summary>Colours &amp; finish</summary>
  <div class="layer-colors" id="layer-colors" role="group" aria-label="Colours"></div>
  <p class="over-hint" id="color-hint"></p>
  <div class="scene-row">
    <label title="Changes the colours while the style stays. In a tug of war, bass and treble pull against each other when this background follows them.">Colours cycle<select id="cycle-style">${CYCLES.map(([value, name]) => `<option value="${value}">${name}</option>`).join('')}</select></label>
    <label>New colours<select id="cycle-timing">${Object.entries(CYCLE_TIMINGS).map(([value, { name }]) => `<option value="${value}">${name}</option>`).join('')}<option value="own" disabled hidden>Its own timing</option></select></label>
    <label>Taken from<select id="cycle-colors">${CYCLE_COLORS.map(([value, name]) => `<option value="${value}">${name}</option>`).join('')}<option value="own" disabled hidden>Its own list</option></select></label>
  </div>
  <div class="scene-row">${choice('tint')}${range('pointer')}</div>
  <div class="scene-row" id="galaxy-row">
    <label>Fewest galaxies<input id="galaxyMin" type="number" min="${GALAXY_LIMITS.min}" max="${GALAXY_LIMITS.max}" step="1"></label>
    <label>Most galaxies<input id="galaxyMax" type="number" min="${GALAXY_LIMITS.min}" max="${GALAXY_LIMITS.max}" step="1"></label>
  </div>
</details>
<details class="over secondary-control" open><summary>Music</summary>
  <div class="scene-row">${Object.entries(BANDS).map(([key, label]) => slider(key, { label, help: `How strongly this background moves with the ${label.toLowerCase()}. 0 ignores them.` })).join('')}${choice('pulse')}</div>
  <div class="scene-music">
    <button type="button" class="button gold" id="music-demo">▶ Play demo beat</button>
    <button type="button" class="button" id="music-file">Play my own music</button>
    <input type="file" id="music-input" accept="audio/*,video/*" hidden aria-label="Choose a music file">
    <audio id="music-player" controls hidden></audio>
    <div class="meters" id="meters" aria-hidden="true" hidden>${['bass', 'mid', 'treble', 'beat'].map(name => `<span class="meter" data-band="${name}"><i></i>${name}</span>`).join('')}</div>
  </div>
</details>
<details class="over secondary-control"><summary>Changing &amp; groups</summary>
  <div class="scene-row"><label>Group<select id="group"></select></label>${timing}${choice('transition')}
    <label><span>Change takes <output id="transitionDuration-value"></output></span><input id="transitionDuration" type="range" min="0" max="8000" step="100" aria-label="Length of a change"></label>
  </div>
  <p class="over-hint">Backgrounds in the same group change together. One that never changes still moves with the music.</p>
</details>
<details class="over secondary-control"><summary>Whole scene</summary>
  <div class="scene-row">
    <label><span>CRT scanlines <output id="crt-level">0</output></span><input id="scanlines" type="range" min="0" max="100" value="0"></label>
    <label>Background<select id="backing"><option value="">Dark</option><option value="target">The page’s own</option><option value="none">None: mix with the page</option><option value="own">Picture, video, colour or gradient</option></select></label>
    <label class="wide" id="backing-own">Address or CSS<input id="backing-value" type="text" spellcheck="false" placeholder="photo.jpg, clip.mp4, #203040, linear-gradient(...)"></label>
    <label>Place it<select id="position"><option value="behind">Behind the page</option><option value="above">Above the page (clicks pass through)</option></select></label>
    <label class="scene-check"><input id="clearDark" type="checkbox"> Clear the dark parts</label>
    <label title="Lower draws fewer pixels, which is lighter on the graphics card."><span>Quality <output id="quality-value"></output></span><input id="quality" type="range" min="25" max="100" step="5" aria-label="Quality"></label>
  </div>
</details>
<p class="scene-status" id="scene-status" role="status"></p>`;

/**
 * Build the controls inside `root`. `onChange` runs after every change, with the
 * settings the visitor changed, so the page can refresh its code sample and links.
 */
export function mountSceneControls(root, scene, onChange) {
  root.innerHTML = TEMPLATE;
  const $ = id => root.querySelector(`#${id}`);
  const say = text => { $('scene-status').textContent = text; };
  let selected = scene.backgrounds[0], beat = null, meterFrame = 0;
  const player = window.GrandMusicPlayer({ audio: $('music-player') });

  const groupOf = layer => scene.groups.find(({ group }) => group === layer.group);
  /** Move one step within the group, or move the whole group when it is at its edge. */
  function step(by, tryOnly) {
    const { groups } = scene, group = groupOf(selected), place = groups.findIndex(item => item.group === group.group), next = selected.index + by;
    const inside = next >= 0 && next < group.backgrounds.length, over = place + by >= 0 && place + by < groups.length;
    if (!tryOnly) { if (inside) selected.move(next); else if (over) scene.move(group.group, place + by); }
    return inside || over;
  }
  function syncTabs() {
    const layers = scene.backgrounds;
    $('layer-tabs').replaceChildren(...layers.map((layer, place) => {
      const button = document.createElement('button'), group = groupOf(layer), hidden = layer.get().hidden || group.hidden;
      button.type = 'button'; button.className = 'layer-tab';  button.setAttribute('aria-pressed', String(layer === selected));
      button.textContent = `${place + 1} ${nameOf(layer.effect)}${hidden ? ' (hidden)' : ''}`;
      if (group.backgrounds.length > 1) { const tag = document.createElement('small'); tag.textContent = `group ${group.group}`; button.append(tag); }
      button.addEventListener('click', () => { selected = layer; changed(); $('layer-tabs').querySelector('[aria-pressed=true]')?.focus(); });
      return button;
    }));
    const add = document.createElement('button'); add.type = 'button'; add.id = 'layer-add'; add.className = 'layer-tab'; add.textContent = '+ Add background'; add.disabled = layers.length >= MAX_LAYERS;
    add.title = `Up to ${MAX_LAYERS}`;
    add.addEventListener('click', () => {
      const used = scene.backgrounds.map(({ effect }) => effect);
      scene.add({ backgrounds: [{ effect: COMPANIONS.find(slug => !used.includes(slug)) || 'aurora' }] }); selected = scene.backgrounds.at(-1);
      changed(); say(`${nameOf(selected.effect)} added on top. The controls now belong to it.`);
    });
    $('layer-tabs').append(add);
    $('layer-down').disabled = !step(-1, true); $('layer-up').disabled = !step(1, true);
    $('layer-remove').disabled = layers.length < 2; $('layer-hide').textContent = selected.get().hidden || groupOf(selected).hidden ? 'Show' : 'Hide';
  }
  function colorRows(colors) {
    const set = next => change({ palette: 'custom', colors: next }), current = () => selected.get().colors;
    const rows = colors.map((hex, index) => {
      const row = document.createElement('span'); row.className = 'layer-color';
      const update = value => set(current().map((color, place) => (place === index ? value : color)));
      const color = document.createElement('input'); color.type = 'color'; color.id = `color-${index}`; color.setAttribute('aria-label', `Colour ${index + 1}`);
      color.addEventListener('input', () => update(color.value));
      const field = document.createElement('input'); field.type = 'text'; field.id = `hex-${index}`; field.maxLength = 7; field.spellcheck = false; field.setAttribute('aria-label', `Colour ${index + 1} hex code`);
      field.addEventListener('input', () => { const value = field.value.trim(); field.setAttribute('aria-invalid', String(!isHex(value))); if (isHex(value)) update(value); });
      row.append(color, field); return row;
    });
    const button = (text, label, disabled, next) => { const item = document.createElement('button'); item.type = 'button'; item.className = 'button'; item.textContent = text; item.disabled = disabled; item.setAttribute('aria-label', label); item.addEventListener('click', () => set(next())); return item; };
    $('layer-colors').replaceChildren(...rows, button('+', 'Add colour', colors.length >= MAX_COLORS, () => [...current(), current().at(-1)]), button('−', 'Remove last colour', colors.length <= 1, () => current().slice(0, -1)));
  }
  function syncColors({ colors }) {
    // Keep the pickers in place while one is open; rebuild only when their number changes.
    if (root.querySelectorAll('.layer-color').length !== colors.length) colorRows(colors);
    colors.forEach((hex, index) => {
      const field = $(`hex-${index}`); $(`color-${index}`).value = hex;
      if (document.activeElement !== field) field.value = hex.toUpperCase();
      field.removeAttribute('aria-invalid');
    });
    $('color-hint').textContent = selected.effect === 'galaxies' ? 'Each colour belongs to one galaxy.' : 'Colours run from dark to bright. Keep the first one near black to see what is beneath.';
  }
  function syncWeather(settings) {
    const slug = selected.effect, shown = WEATHER_STYLES.includes(slug);
    $('weather').hidden = !shown;
    $('weather-sound').textContent = scene.sounding ? '■ Stop storm sound' : '▶ Play storm sound';
    $('weather-volume-value').value = $('weather-volume').value;
    if (!shown) return;
    $('weather-title').textContent = nameOf(slug); $('storm-label').textContent = slug === 'snowstorm' ? 'Snow' : 'Rain';
    $('storm').replaceChildren(...(STORM_NAMES[slug] || STORM_NAMES.other).map((name, index) => new Option(name, STORMS[index])));
    $('storm').value = settings.storm; $('lightning').checked = settings.lightning;
  }
  const NAMED = Object.keys(COLOR_PRESETS).filter(name => name !== 'original');
  const sameData = (one, two) => JSON.stringify(one) === JSON.stringify(two);
  function syncCycle({ colorCycle }) {
    const on = Boolean(colorCycle), { colors, style = 'tug', order, ...timing } = on && colorCycle !== true ? colorCycle : {}; void order;
    $('cycle-style').value = on ? style : '';
    $('cycle-timing').value = Object.keys(CYCLE_TIMINGS).find(name => { const { every, beats, moments, duration } = timing, { values } = CYCLE_TIMINGS[name]; return sameData([every, beats, moments, duration], [values.every, values.beats, values.moments, values.duration]); }) || 'own';
    $('cycle-colors').value = !colors || sameData(colors, ['random']) ? 'random' : sameData(colors, NAMED) ? 'named' : sameData(colors, selected.get().colors) ? 'mine' : 'own';
    $('cycle-timing').disabled = $('cycle-colors').disabled = !on;
  }
  /** Change one part of the colour cycle and keep the others. */
  function changeCycle(part) {
    const now = selected.get().colorCycle, { every, beats, moments, duration, ...kept } = now && now !== true ? now : {}, timed = { every, beats, moments, duration };
    const next = Object.fromEntries(Object.entries({ ...kept, ...('values' in part ? part.values : timed), ...part, values: undefined }).filter(([, value]) => value !== undefined));
    if (next.style === 'tug') delete next.style; // The usual one.
    change({ colorCycle: next.style === '' ? false : Object.keys(next).length ? next : true });
  }
  function sync() {
    if (!selected || selected.removed) selected = scene.backgrounds.at(-1);
    const settings = selected.get(), group = groupOf(selected), whole = scene.getConfig();
    syncTabs(); syncColors(settings); syncCycle(settings); syncWeather(settings);
    $('effect').value = selected.effect;
    for (const field of root.querySelectorAll('[data-setting]')) {
      const key = field.dataset.setting; field.value = String(settings[key]);
      if (field.type === 'range') $(`${key}-value`).value = String(Math.round(settings[key]));
    }
    $('marquee-text').placeholder = selected.effect === 'scrolling-text' ? 'Page title' : 'Bouncing emblem';
    $('marquee-row').hidden = !['scrolling-text','bouncing-logo'].includes(selected.effect);
    if (document.activeElement !== $('marquee-text')) $('marquee-text').value = settings.text || '';
    $('crt-level').value = $('scanlines').value = String(whole.scanlines || 0);
    $('galaxy-row').hidden = selected.effect !== 'galaxies'; $('galaxyMin').value = String(settings.galaxyMin); $('galaxyMax').value = String(settings.galaxyMax);
    $('timing').value = timingOf(group);
    $('transitionDuration').value = String(settings.transitionDuration); $('transitionDuration-value').value = `${(settings.transitionDuration / 1000).toFixed(1)} s`; $('transitionDuration').disabled = ['cut', 'never'].includes(settings.transition);
    // A group of one without a name of its own is simply "Alone".
    const shared = scene.groups.filter(item => item.backgrounds.length > 1 || typeof item.group === 'string');
    $('group').replaceChildren(...(shared.some(item => item.group === group.group) ? [new Option('Alone', ' alone')] : [new Option('Alone', ' now')]), ...shared.map(item => new Option(String(item.group), String(item.group))), new Option('New group', ' new'));
    $('group').value = shared.some(item => item.group === group.group) ? String(group.group) : ' now';
    const backing = whole.background ?? '', named = ['', 'target', 'none'].includes(backing);
    $('backing').value = named && $('backing').value !== 'own' ? backing : named && document.activeElement !== $('backing') && !$('backing-value').value ? backing : 'own';
    $('backing-own').hidden = $('backing').value !== 'own'; if (!named && document.activeElement !== $('backing-value')) $('backing-value').value = backing;
    $('position').value = whole.position; $('clearDark').checked = whole.clearDark || whole.position === 'above'; $('clearDark').disabled = whole.position === 'above';
    $('quality').value = String(whole.quality); $('quality-value').value = String(whole.quality);
    // A checkerboard behind the picture shows which parts are empty.
    document.documentElement.classList.toggle('see-through', whole.clearDark);
  }
  function changed(partial = {}) { sync(); onChange(partial); }
  function change(partial) { selected.set(partial); changed(partial); }
  function changeScene(partial) { scene.set(partial); changed(); }

  $('marquee-text').addEventListener('input', event => change({ text: event.target.value || null }));
  $('scanlines').addEventListener('input', event => changeScene({ scanlines: Number(event.target.value) }));
  $('effect').addEventListener('change', event => change({ effect: event.target.value }));
  for (const field of root.querySelectorAll('[data-setting]')) field.addEventListener(field.type === 'range' ? 'input' : 'change', () => {
    const key = field.dataset.setting, value = field.type === 'range' ? Number(field.value) : field.value;
    // Colours chosen by hand stay at hand when a palette is only looked at.
    change(key === 'palette' && value === 'custom' ? { palette: 'custom', colors: selected.get().colors } : { [key]: value });
    if (key === 'morphType' && value === 'provided' && !scene.getConfig().background) say('There is no background picture yet. Give one under Whole scene.');
    if (key === 'morphType' && value === 'page') say('Bends the text and pictures of this page. If your computer cannot keep up at 60 frames a second, it steps down and then turns itself off.');
  });
  $('cycle-style').addEventListener('change', event => {
    changeCycle({ style: event.target.value });
    if (event.target.value === 'tug') say(scene.audioLevels.level > 0 ? 'Bass pulls one way and treble the other, for a background that follows both.' : 'Two sets of colours fight over the picture. Play some music and bass pulls against treble.');
  });
  $('cycle-timing').addEventListener('change', event => changeCycle({ values: CYCLE_TIMINGS[event.target.value].values }));
  $('cycle-colors').addEventListener('change', event => changeCycle({ colors: { random: undefined, named: NAMED, mine: selected.get().colors }[event.target.value] }));
  $('storm').addEventListener('change', event => change({ storm: event.target.value }));
  $('lightning').addEventListener('change', event => change({ lightning: event.target.checked }));
  // Raising the fewest above the most carries the other along, and the reverse.
  $('galaxyMin').addEventListener('change', event => change({ galaxyMin: event.target.value, galaxyMax: Math.max(Number(event.target.value), selected.get().galaxyMax) }));
  $('galaxyMax').addEventListener('change', event => change({ galaxyMax: event.target.value, galaxyMin: Math.min(Number(event.target.value), selected.get().galaxyMin) }));
  $('timing').addEventListener('change', event => { scene.change(selected.group, triggersFor(event.target.value)); changed(); });
  $('transitionDuration').addEventListener('input', event => change({ transitionDuration: Number(event.target.value) }));
  $('group').addEventListener('change', event => {
    const { value } = event.target;
    let name = value === ' alone' ? null : scene.groups.find(({ group }) => String(group) === value)?.group;
    if (value === ' new') { let number = 1; while (scene.groups.some(({ group }) => group === `group-${number}`)) number++; name = `group-${number}`; }
    selected.move(undefined, { group: name }); changed();
    if (value === ' new') say(`${name} made. Choose it as the group of another background to link the two.`);
  });
  $('layer-down').addEventListener('click', () => { step(-1); changed(); });
  $('layer-up').addEventListener('click', () => { step(1); changed(); });
  $('layer-hide').addEventListener('click', () => { const group = groupOf(selected); if (group.hidden) scene.show(group.group); if (selected.get().hidden) selected.show(); else if (!group.hidden) selected.hide(); changed(); });
  $('layer-remove').addEventListener('click', () => { const place = scene.backgrounds.indexOf(selected); selected.remove(); selected = scene.backgrounds[Math.max(0, place - 1)]; changed(); });
  $('backing').addEventListener('change', event => {
    if (event.target.value === 'own') { $('backing-own').hidden = false; $('backing-value').focus(); return; }
    $('backing-value').value = ''; changeScene({ background: event.target.value || null });
  });
  $('backing-value').addEventListener('change', event => { changeScene({ background: event.target.value.trim() || null }); });
  $('position').addEventListener('change', event => changeScene({ position: event.target.value }));
  $('clearDark').addEventListener('change', event => changeScene({ clearDark: event.target.checked }));
  $('quality').addEventListener('change', event => changeScene({ quality: Number(event.target.value) }));

  $('weather-volume').addEventListener('input', event => { if (scene.sounding) scene.playSound({ volume: Number(event.target.value) }); $('weather-volume-value').value = event.target.value; });
  $('weather-sound').addEventListener('click', () => {
    if (scene.sounding) { scene.stopSound(); say('Storm sound stopped.'); }
    else {
      try { scene.playSound({ volume: Number($('weather-volume').value) }); say('Playing. Gusts speed the storm up and slow it down, and thunder follows each strike.'); }
      catch (error) { say('This browser could not play the storm sound.'); console.error('Grand Backgrounds JS:', error); }
    }
    syncWeather(selected.get());
  });

  function meter() {
    const levels = scene.audioLevels;
    for (const item of root.querySelectorAll('.meter')) item.style.setProperty('--level', (levels[item.dataset.band] / 100).toFixed(3));
    meterFrame = requestAnimationFrame(meter);
  }
  function showMeters(on) { cancelAnimationFrame(meterFrame); $('meters').hidden = !on; if (on) meter(); }
  /** Backgrounds ignore music until they are given a strength, so the first song brings a good mix. */
  function listen(source) {
    scene.connectAudio(source); showMeters(true);
    if (scene.backgrounds.some(layer => { const { bass, mid, treble, pulse } = layer.get(); return bass || mid || treble || pulse !== 'none'; })) return;
    scene.set({ defaultBass: MUSIC_MIX.bass, defaultMid: MUSIC_MIX.mid, defaultTreble: MUSIC_MIX.treble }); changed();
  }
  function stopMusic() {
    beat?.stop(); beat = null;
    player.clear(); player.audio.hidden = true;
    scene.disconnectAudio(); showMeters(false);
    $('music-demo').textContent = '▶ Play demo beat';
  }
  $('music-demo').addEventListener('click', () => {
    if (beat) { stopMusic(); say('Music stopped.'); return; }
    stopMusic();
    try {
      beat = startDemoBeat(); listen(beat.node);
      $('music-demo').textContent = '■ Stop demo beat';
      say(scene.paused ? 'Playing. Motion is paused, so resume it to see the reaction.' : 'Playing a beat made by your browser. Bass, Mids and Treble set how strongly each background follows.');
    } catch (error) { stopMusic(); say('This browser could not play the demo beat.'); console.error('Grand Backgrounds JS:', error); }
  });
  $('music-file').addEventListener('click', () => $('music-input').click());
  $('music-input').addEventListener('change', async event => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    stopMusic();
    player.audio.hidden = false;
    try {
      listen(player.audio);
      if (await player.play(file)) say(`Playing ${file.name}. The file stays on this device.`);
    } catch (error) {
      if (error.name === 'NotAllowedError') { say('Press Play to start the song.'); return; }
      stopMusic();
      say('That file could not be played. Try an MP3, M4A, OGG or WAV file.');
    }
  });
  window.addEventListener('pagehide', event => { if (!event.persisted) { showMeters(false); beat?.stop(); player.clear(); } });

  const cleared = Object.fromEntries([...Object.keys(DEFAULT_SETTINGS), ...TRIGGERS, 'palette', 'colors'].map(key => [`default${key[0].toUpperCase()}${key.slice(1)}`, null]));
  sync();
  return {
    sync, change,
    get selected() { return selected; },
    get hash() { return sceneHash(scene.getConfig()); },
    get code() { return formatScene(scene.getConfig()); },
    get snippet() { return makeSnippet(scene.getConfig()); },
    /** Show another scene, such as one from a share link. */
    load(next) {
      scene.set({ background: null, position: 'behind', clearDark: false, scanlines: 0, quality: 100, ...cleared, ...next });
      $('backing').value = ''; $('backing-value').value = ''; [selected] = scene.backgrounds; changed();
    },
  };
}
