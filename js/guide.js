import { EFFECTS, getEffect } from './catalog.js';
import { BANDS, FIELDS, GALAXY_LIMITS, MAX_COLORS, POSITIONS, STORMS, WEATHER_STYLES, isHex, makeSnippet, mergeSettings, openingScene, readDefaults, readScene, readSettings, resolveSettings, sceneHash } from './settings.js';
import { CHOICES, CYCLES, TIMINGS, timingOf, triggersFor } from './setting-help.js';
import { copyText } from './site.js';

const $ = id => document.getElementById(id);
const editor = $('settings-editor');
// The scene being edited, as plain data. `place` says which background the lines show.
let scene = readScene(location.hash) || openingScene('', () => 0), place = [0, 0];
const group = () => scene.groups[place[0]], background = () => group().backgrounds[place[1]];
const settings = () => { const { effect, id, ...own } = background(); return resolveSettings(effect, mergeSettings({}, readDefaults(scene).settings), own); };

function makeHelp(name, description, detail = '') {
  const wrapper = document.createElement('span'); wrapper.className = 'config-help';
  const button = document.createElement('button'); button.className = 'config-help-button'; button.type = 'button'; button.textContent = '?';
  button.setAttribute('aria-label', `Help for ${name}`); button.title = description;
  const tooltip = document.createElement('span'); tooltip.className = 'config-tooltip'; tooltip.textContent = description;
  button.addEventListener('click', () => {
    $('help-title').textContent = name; $('help-description').textContent = description; $('help-detail').textContent = detail;
    $('help-dialog').showModal();
  });
  wrapper.append(button, tooltip); return wrapper;
}
const lines = []; // Each shows its setting and hides itself when it has no use.
function line(key, input, help, detail, { indent = 3, show, when } = {}) {
  const row = document.createElement('div'); row.className = 'json-line'; row.style.setProperty('--indent', indent);
  const label = document.createElement('label'); label.htmlFor = input.id; label.textContent = `${key}: `;
  const comma = document.createElement('span'); comma.textContent = ','; comma.className = 'punctuation';
  row.append(label, input, comma, makeHelp(key, help, detail)); editor.append(row);
  lines.push(() => { row.hidden = Boolean(when) && !when(); show(); });
}
function bracket(text, indent) { const row = document.createElement('div'); row.className = 'json-line json-bracket'; row.style.setProperty('--indent', indent); row.textContent = text; editor.append(row); return row; }
function choices(id, label, entries) {
  const select = document.createElement('select'); select.id = id; select.setAttribute('aria-label', label);
  for (const [value, text] of entries) select.add(new Option(text, value));
  return select;
}
function typed(id, label, values) { const input = document.createElement('input'); Object.assign(input, { id, ...values }); input.setAttribute('aria-label', label); return input; }
function change(partial) {
  const { effect, id, ...own } = background(), { effect: next = effect, ...rest } = partial;
  group().backgrounds[place[1]] = { effect: next, ...(id === undefined ? {} : { id }), ...mergeSettings(own, readSettings(rest, { lenient: true })) };
  sync();
}
function pick(key, more = {}) {
  const { label, help, options } = CHOICES[key], select = choices(`guide-${key}`, label, options.filter(([value]) => value !== 'auto').map(([value]) => [value, `"${value}"`]));
  line(key, select, help, `Choose ${options.filter(([value]) => value !== 'auto').map(([value, name]) => `${value} (${name})`).join(', ')}.`, { show() { select.value = settings()[key]; }, ...more });
  select.addEventListener('change', () => change(key === 'palette' && select.value === 'custom' ? { palette: 'custom', colors: settings().colors } : { [key]: select.value }));
}
function number(key, label, help, detail, { min = 0, max = 100, step = 'any', when } = {}) {
  const input = typed(`guide-${key}`, label, { type: 'number', min, max, step, required: true });
  line(key, input, help, detail, { indent: 4, when, show() { if (document.activeElement !== input || input.checkValidity()) { if (Number(input.value) !== settings()[key] || input.value === '') input.value = String(settings()[key]); input.removeAttribute('aria-invalid'); } } });
  input.addEventListener('input', () => { input.setAttribute('aria-invalid', String(!input.checkValidity())); if (input.checkValidity()) change({ [key]: Number(input.value) }); else updateOutput(); });
}

bracket('const scene = GrandBackgrounds.start({', 0);
const backing = typed('guide-background', 'Background', { type: 'text', spellcheck: false, placeholder: 'nothing' });
line('background', backing, 'What lies beneath every group: a picture, a video, a CSS colour or gradient, "target" or "none".', 'Write "target" to use the CSS background your element already has. Write "none" to put nothing there, so blends such as difference mix with the live page. In code you can also give an image, video or canvas element, or { source, fit: "contain", position: "left" }. Files from another website need that site’s permission (CORS).', { indent: 1, show() { if (document.activeElement !== backing) backing.value = scene.background || ''; } });
backing.addEventListener('change', () => { scene = { ...scene, background: backing.value.trim().replace(/^"|"$/g, '') || undefined }; sync(); });
const position = choices('guide-position', 'Position', POSITIONS.map(name => [name, `"${name}"`]));
line('position', position, 'Behind your content, or above it with clicks passing through.', 'Above leaves the dark parts empty. Use it to let rain or snow fall over your whole page.', { indent: 1, show() { position.value = scene.position; } });
position.addEventListener('change', () => { scene = { ...scene, position: position.value }; sync(); });
bracket('groups: [', 1);
const which = choices('guide-which', 'Background to edit', []);
which.addEventListener('change', () => { place = which.value.split(' ').map(Number); sync(); });
const picker = bracket('// Editing ', 2); picker.classList.add('json-comment'); picker.append(which);
lines.push(() => {
  const all = scene.groups.flatMap(({ backgrounds }, one) => backgrounds.map(({ effect }, two) => new Option(`group ${one + 1}, ${getEffect(effect).name}`, `${one} ${two}`)));
  picker.hidden = all.length < 2; which.replaceChildren(...all); which.value = place.join(' ');
});
bracket('{', 2);
const name = typed('guide-group', 'Group name', { type: 'text', spellcheck: false, placeholder: 'optional', maxLength: 64 });
line('group', name, 'A name of your own, so your code can reach the group.', 'With group: "sky" you can call scene.change("sky", { ... }), hide("sky"), show("sky") and remove("sky"). Every name is used once. Without one, the library makes up a number.', { show() { if (document.activeElement !== name) name.value = group().group ?? ''; } });
name.addEventListener('change', () => {
  const { group: _, ...rest } = group(), text = name.value.trim(), taken = scene.groups.some((item, index) => index !== place[0] && String(item.group) === text) || scene.groups.some(({ backgrounds }) => backgrounds.some(({ id }) => String(id) === text));
  name.setAttribute('aria-invalid', String(Boolean(text) && taken)); if (text && taken) return;
  scene.groups[place[0]] = { ...(text ? { group: text } : {}), ...rest }; sync();
});
const timing = choices('guide-timing', 'Change by itself', [...Object.entries(TIMINGS).map(([key, item]) => [key, item.name]), ['own', 'Its own timing']]);
line('every, beats, moments', timing, 'What makes the whole group change style by itself.', 'every is a number of seconds. beats counts beats while music is connected. moments: true waits for the big moments of a song, such as a drop, with every as the longest wait. Two numbers, such as every: [3, 15], give random timing. Everything in the group changes at the same moment.', { show() { const { every = 0, beats = 0, moments = false } = { ...readDefaults(scene).triggers, ...group() }; timing.value = timingOf({ every, beats, moments }); timing.lastChild.hidden = timing.value !== 'own'; } });
timing.addEventListener('change', () => {
  if (timing.value === 'own') return;
  const { group: own, hidden, backgrounds } = group(), triggers = Object.fromEntries(Object.entries(triggersFor(timing.value)).filter(([, value]) => value !== null));
  scene.groups[place[0]] = { ...(own === undefined ? {} : { group: own }), ...triggers, ...(hidden ? { hidden } : {}), backgrounds }; sync();
});
bracket('backgrounds: [{', 3);
const inner = { indent: 4 };
const style = choices('guide-effect', 'Style', EFFECTS.map(({ slug }) => [slug, `"${slug}"`]));
line('effect', style, 'The style to draw.', 'Change it later with scene.change(name, { effect: "ember" }). The old style melts into the new one.', { ...inner, show() { style.value = background().effect; } });
style.addEventListener('change', () => change({ effect: style.value }));
for (const key of ['palette', 'blend', 'morphType']) pick(key, inner);
for (const [key, field] of Object.entries(FIELDS)) number(key, field.label, field.help, `From 0 to 100. Its usual value is ${key === 'morph' || key === 'transparency' || key === 'pointer' ? 0 : 50}.`);
for (const [key, label] of Object.entries(BANDS)) number(key, label, `How strongly this background moves with the ${label.toLowerCase()} of connected music.`, 'From 0 to 100. It starts at 0, which ignores the music. A good first mix is bass 60, mid 30 and treble 20.');
pick('pulse', inner); pick('tint', inner);
const galaxies = { min: GALAXY_LIMITS.min, max: GALAXY_LIMITS.max, step: 1, when: () => background().effect === 'galaxies' };
number('galaxyMin', 'Fewest galaxies', 'Fewest galaxies when a round starts.', 'A whole number from 2 to 8. Each round picks a count from this through galaxyMax.', galaxies);
number('galaxyMax', 'Most galaxies', 'Most galaxies when a round starts.', 'A whole number from 2 to 8. When it equals galaxyMin, every round has that many.', galaxies);
const stormy = { ...inner, when: () => WEATHER_STYLES.includes(background().effect) };
const storm = choices('guide-storm', 'Storm', STORMS.map(value => [value, `"${value}"`]));
line('storm', storm, 'How hard it rains or snows.', 'A heavier storm also moves faster and sounds louder.', { ...stormy, show() { storm.value = settings().storm; } });
storm.addEventListener('change', () => change({ storm: storm.value }));
const strikes = choices('guide-lightning', 'Lightning', [['false', 'false'], ['true', 'true']]);
line('lightning', strikes, 'Flashes, with thunder when the sound is on.', 'Call scene.playSound() from a click to hear rain, wind and thunder.', { ...stormy, show() { strikes.value = String(settings().lightning); } });
strikes.addEventListener('change', () => change({ lightning: strikes.value }));
pick('transition', inner);
const swatches = document.createElement('span'); swatches.id = 'guide-colors'; swatches.className = 'json-colors';
const cycle = choices('guide-colorCycle', 'Colour cycle', CYCLES.map(([value]) => [value, value ? `{ style: "${value}" }` : 'false']));
line('colorCycle', cycle, 'Changes the colours while the style stays.', 'true gives a tug of war between random colours, with a new one every 3 to 10 seconds. An object says more: colors, every, beats, moments, style ("tug", "center" or "fade"), order and duration. See Colours below.', { indent: 4, show() { const { colorCycle } = settings(); cycle.value = colorCycle ? colorCycle.style || 'tug' : ''; } });
cycle.addEventListener('change', () => { const now = settings().colorCycle; change({ colorCycle: cycle.value ? { ...(now && now !== true ? now : {}), style: cycle.value } : false }); });
line('colors', swatches, 'Any number of #RRGGBB colours. Changing one selects the custom palette.', 'Most styles use the first three as dark, middle and highlight. Galaxies gives one colour to each galaxy. Up to 32 colours.', { ...inner, show() {
  const { colors } = settings(), set = next => change({ palette: 'custom', colors: next });
  if (swatches.querySelectorAll('input').length === colors.length) { swatches.querySelectorAll('input').forEach((input, index) => { input.value = colors[index]; }); return; }
  const button = (text, label, disabled, next) => { const item = document.createElement('button'); item.type = 'button'; item.className = 'button'; item.textContent = text; item.disabled = disabled; item.setAttribute('aria-label', label); item.addEventListener('click', () => set(next(settings().colors))); return item; };
  swatches.replaceChildren(...colors.map((value, index) => {
    const input = typed(`guide-color-${index}`, `Colour ${index + 1}`, { type: 'color', value });
    input.addEventListener('input', () => { if (isHex(input.value)) set(settings().colors.map((color, spot) => (spot === index ? input.value : color))); });
    return input;
  }), button('+', 'Add colour', colors.length >= MAX_COLORS, list => [...list, list.at(-1)]), button('−', 'Remove last colour', colors.length <= 1, list => list.slice(0, -1)));
} });
bracket('}]', 3); bracket('}', 2); bracket(']', 1); bracket('});', 0);

function updateOutput() {
  const invalid = [...editor.querySelectorAll('.json-line:not([hidden]) input[type=number]')].some(input => !input.checkValidity()), hash = sceneHash(scene);
  $('guide-snippet').textContent = makeSnippet(scene);
  $('try-config').disabled = $('copy-config').disabled = invalid;
  $('try-workbench').href = `playground.html${hash}`; $('try-workbench').setAttribute('aria-disabled', String(invalid));
  $('guide-status').textContent = invalid ? 'Enter values within the displayed ranges before copying or previewing.' : `${getEffect(background().effect).name} · Settings ready to copy or preview.`;
  for (const page of ['index.html', 'playground.html']) document.querySelector(`.section-nav a[href^="${page}"]`).href = `${page}${hash}`;
}
function sync() { for (const show of lines) show(); $('style-description').textContent = getEffect(background().effect).description; updateOutput(); }

$('reset-config').addEventListener('click', () => {
  scene = { ...openingScene('', () => 0), groups: [{ backgrounds: [{ effect: background().effect }] }] }; place = [0, 0];
  for (const input of editor.querySelectorAll('input')) input.value = ''; sync();
});
$('copy-config').addEventListener('click', event => copyText(makeSnippet(scene), event.currentTarget));
$('try-config').addEventListener('click', () => { location.href = `index.html${sceneHash(scene)}`; });
$('try-workbench').addEventListener('click', event => { if (event.currentTarget.getAttribute('aria-disabled') === 'true') event.preventDefault(); });
$('close-help').addEventListener('click', () => $('help-dialog').close());

const tabs = [...document.querySelectorAll('[role=tab]')];
function selectTab(tab) {
  for (const item of tabs) {
    const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1;
    $(item.getAttribute('aria-controls')).hidden = !active;
  }
}
for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    selectTab(tabs[index]); tabs[index].focus();
  });
}
for (const item of EFFECTS) {
  const row = document.createElement('tr');
  for (const value of [item.name, item.slug, `effects/${item.slug}.js`]) { const cell = document.createElement('td'); cell.textContent = value; row.append(cell); }
  $('style-catalog').append(row);
}
if (location.hash === '#methods') selectTab($('methods-tab'));
sync();
