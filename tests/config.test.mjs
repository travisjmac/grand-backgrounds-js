import test from 'node:test';
import { DETAILS, createScope, readSamples } from '../js/scope.js';
import { ordinary } from '../js/catalog.js';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { BLEND_MODES, TRANSITIONS } from '../js/compositor.js';
import { COLOR_PRESETS } from '../js/config.js';
import { SHORTEST, createColorCycle } from '../js/color-cycle.js';
import { EFFECTS, getEffect } from '../js/catalog.js';
import { createSpeedGuard } from '../js/page-morph.js';
import { BANDS, FIELDS, MAX_LAYERS, MORPH_TYPES, VERSION, compactScene, defaultSettings, engineOptions, formatScene, makeSnippet, mergeSettings, openingScene, randomSettings, readDefaults, readScene, readSettings, readTriggers, resolveSettings, sceneHash } from '../js/settings.js';

const PLAIN = { position: 'behind', clearDark: false, scanlines: 0, quality: 100 };
const one = background => ({ groups: [{ backgrounds: [background] }] });
const link = data => `#scene=${encodeURIComponent(JSON.stringify(data))}`;

test('ordinary visits open any style, mostly in Ocean, while a shared scene takes priority', () => {
  assert.equal(openingScene('', () => 0).groups[0].backgrounds[0].effect, EFFECTS[0].slug);
  assert.equal(openingScene('', () => 0.9999).groups[0].backgrounds[0].effect, EFFECTS.at(-1).slug);
  assert.equal(openingScene('#quick-start', () => 0).groups[0].backgrounds[0].palette, 'ocean');
  assert.equal(openingScene('', () => 4.5 / EFFECTS.length).groups[0].backgrounds[0].palette, undefined, 'Starfield keeps its own colours');
  assert.deepEqual(openingScene(link(one({ effect: 'ember', speed: 0 })), () => 0.9).groups, [{ backgrounds: [{ effect: 'ember', speed: 0 }] }]);
});
test('a whole scene survives a share link', () => {
  const scene = {
    ...PLAIN, background: 'forest.mp4', position: 'above', quality: 60, defaultTransition: 'fade', defaultBass: 60, defaultEvery: 20,
    groups: [
      { group: 'sky', backgrounds: [{ effect: 'starfield', transition: 'never', bass: 80, colors: ['#ff0000', '#00ff00'], palette: 'custom' }] },
      { group: 'storm', beats: [4, 32], moments: true, hidden: true, backgrounds: [{ effect: 'fog', transparency: 40 }, { effect: 'rainstorm', id: 'rain', storm: 'heavy', lightning: false, morph: 35, morphType: 'provided', blend: 'difference' }] },
    ],
  };
  assert.deepEqual(readScene(sceneHash(scene)), scene);
});
test('every style survives a share link with its own colours', () => {
  for (const { slug } of EFFECTS) {
    const scene = { ...PLAIN, ...one({ effect: slug, palette: 'custom', colors: ['#06182e', '#187eaa', '#b0f6ef'], tint: 'rainbow', speed: 0 }) };
    assert.deepEqual(readScene(sceneHash(scene)), scene);
  }
});
test('nonsense in a share link is left out', () => {
  assert.equal(readScene('#scene=%7Bbroken'), null); assert.equal(readScene('#quick-start'), null); assert.equal(readScene(link({ groups: [] })), null);
  assert.equal(readScene(link({ groups: [{ backgrounds: [{ effect: '__proto__' }] }, null, 7] })), null);
  const read = readScene(link({ position: 'sideways', quality: 'x', background: 7, defaultBlend: 'burn', groups: [
    { group: 'a', every: 'soon', backgrounds: [{ effect: 'ember', id: 'a', speed: 'NaN', density: 999, scale: -2, blend: 'burn', storm: 'hail', palette: '__proto__', colors: ['red'], evil: 1 }] },
    { group: 'a', backgrounds: Array(9).fill({ effect: 'frost' }) },
  ] }));
  assert.deepEqual(read, { ...PLAIN, groups: [{ group: 'a', backgrounds: [{ effect: 'ember', density: 100, scale: 0 }] }, { backgrounds: Array(MAX_LAYERS - 1).fill({ effect: 'frost' }) }] });
});
test('copied code is complete, runs, says only what was changed and cannot be broken out of', () => {
  const scene = { ...PLAIN, defaultBass: 60, background: '</script><script>alert(1)</script>', groups: [{ group: 'my "sky"', every: 12, backgrounds: [{ effect: 'aurora', speed: 50, palette: 'ocean', bass: 60 }, { effect: 'fog', transparency: 40 }] }] };
  const code = makeSnippet(scene);
  const bars = { groups: [{ backgrounds: [{ effect: 'spectrum-bars' }] }] };
  assert.ok(makeSnippet(bars).includes(`@v${VERSION}/dist/GrandBackgrounds.min.js`));
  assert.ok(makeSnippet(bars, '/custom/').includes('/custom/dist/GrandBackgrounds.min.js'));
  assert.ok(code.startsWith(`<script src="https://cdn.jsdelivr.net/gh/travisjmac/grand-backgrounds-js@v${VERSION}/dist/GrandBackgrounds.min.js"></script>`));
  assert.equal(code.match(/<\/script>/g).length, 2); assert.equal(code.match(/<script/g).length, 2);
  let given; const body = code.slice(code.lastIndexOf('<script>') + 8, code.lastIndexOf('</script>'));
  new Function('GrandBackgrounds', body)({ start(options) { given = options; } });
  assert.deepEqual(given, { background: scene.background, defaultBass: 60, groups: [{ group: 'my "sky"', every: 12, backgrounds: [{ effect: 'aurora', palette: 'ocean' }, { effect: 'fog', transparency: 40 }] }] });
  assert.deepEqual(new Function(`return ${formatScene(scene)}`)(), compactScene(scene));
});
test('a background keeps what differs from the defaults, even when it equals the normal value', () => {
  const short = compactScene({ ...PLAIN, defaultSpeed: 70, defaultMorph: 40, ...one({ effect: 'ember', speed: 50, morph: 0 }) });
  assert.deepEqual(short.groups[0].backgrounds[0], { effect: 'ember', speed: 50, morph: 0 });
});
test('settings: numbers stay within 0 to 100, bad values are ignored and unknown names are refused', () => {
  for (const key of [...Object.keys(FIELDS), ...Object.keys(BANDS)]) {
    assert.deepEqual(readSettings({ [key]: 250 }), { [key]: 100 }); assert.deepEqual(readSettings({ [key]: -3 }), { [key]: 0 });
    for (const bad of [NaN, 'fast', Infinity, '', undefined, {}]) assert.deepEqual(readSettings({ [key]: bad }), {}, `${key} ${bad}`);
  }
  assert.deepEqual(readSettings({ speed: null }), { speed: null });
  for (const bad of [{ blend: 'burn' }, { blend: 'morph' }, { transition: 'spin' }, { morphType: 'webcam' }, { pulse: 'drums' }, { effects: ['lava'] }]) assert.throws(() => readSettings(bad), RangeError, JSON.stringify(bad));
  assert.deepEqual(readSettings({ blend: 'burn' }, { lenient: true }), {});
  assert.deepEqual(readSettings({ colors: ['#12', '#123456'] }), {}); assert.equal(readSettings({ colors: Array(5).fill('#ABCDEF') }).colors[4], '#abcdef');
  const swapped = resolveSettings('galaxies', {}, readSettings({ galaxyMin: 99, galaxyMax: 1 }));
  assert.deepEqual([swapped.galaxyMin, swapped.galaxyMax], [2, 8]);
});
test('triggers read seconds, beats, random spans and big moments', () => {
  assert.deepEqual(readTriggers({ every: [15, 3], beats: 16, moments: true }), { every: [3, 15], beats: 16, moments: true });
  assert.deepEqual(readTriggers({ every: 0.01, beats: 0, moments: null }), { every: 1, beats: 0, moments: null });
  assert.deepEqual(readTriggers({ every: 'soon', beats: [1, 2, 3] }), {});
});
test('a background inherits each default until it has a value of its own, and null goes back', () => {
  const { settings: defaults, triggers } = readDefaults({ defaultBass: 60, defaultMid: 30, defaultTransition: 'fade', defaultBeats: 16, defaultSpeed: null });
  assert.deepEqual(triggers, { beats: 16 }); const plain = mergeSettings({}, defaults);
  let own = readSettings({ bass: 0, transition: 'never', mid: null }), full = resolveSettings('ember', plain, mergeSettings({}, own));
  assert.deepEqual([full.bass, full.mid, full.treble, full.transition, full.speed], [0, 30, 0, 'never', 50]);
  own = mergeSettings(own, readSettings({ bass: null })); full = resolveSettings('ember', plain, mergeSettings({}, own));
  assert.equal(full.bass, 60);
});
test('morph is off by default; an amount alone finds a background, a type alone gets a middling amount', () => {
  const look = own => { const { morph, morphType } = resolveSettings('ember', {}, own); return [morph, morphType]; };
  assert.deepEqual(look({}), [0, 'none']); assert.deepEqual(look({ morph: 40 }), [40, 'auto']); assert.deepEqual(look({ morphType: 'page' }), [50, 'page']);
  assert.deepEqual(look({ morph: 40, morphType: 'none' }), [40, 'none']); assert.ok(MORPH_TYPES.includes('provided'));
});
const QUIET = { bass: 0, treble: 0, beats: 0, moments: 0, listening: false }, HOME = { custom: true, colors: ['#111111', '#222222', '#333333'] };
test('a colour cycle reads short and long forms, survives a share link and refuses mistakes', () => {
  const read = colorCycle => readSettings({ colorCycle }).colorCycle;
  assert.equal(read(true), true); assert.equal(read('random'), true); assert.equal(read(false), false); assert.equal(read({}), true); assert.equal(read(null), null);
  assert.deepEqual(read(['ocean', '#ABCDEF']), { colors: ['ocean', '#abcdef'] }); assert.deepEqual(read({ every: 0.01, beats: 0, duration: 1e9 }), { every: SHORTEST, duration: 60000 });
  for (const bad of [{ style: 'spin' }, { colors: ['lava'] }, { colors: ['custom'] }, { order: 'up' }, 'sideways']) assert.throws(() => read(bad), RangeError, JSON.stringify(bad));
  assert.deepEqual(readSettings({ colorCycle: { style: 'spin', colors: ['lava', 'ember'] } }, { lenient: true }), { colorCycle: { colors: ['ember'] } });
  const scene = { ...PLAIN, defaultColorCycle: true, ...one({ effect: 'fog', colorCycle: { colors: ['ocean', ['#112233', '#445566']], every: [3, 10], beats: 8, style: 'center' } }) };
  assert.deepEqual(readScene(sceneHash(scene)), scene); assert.deepEqual(new Function(`return ${formatScene(scene)}`)(), compactScene(scene));
});
test('a colour cycle goes through its list in order, and never faster than three times a second', () => {
  for (const style of ['fade', 'center']) {
    const cycle = createColorCycle({ colors: ['#ff0000', '#00ff00', '#0000ff'], every: SHORTEST, duration: 0, style }, HOME), seen = [cycle.main.colors[1]];
    for (let step = 0; step < 200; step++) { cycle.advance(0.01, QUIET); if (cycle.main.colors[1] !== seen.at(-1)) seen.push(cycle.main.colors[1]); }
    assert.deepEqual(seen.slice(0, 4), ['#ff0000', '#00ff00', '#0000ff', '#ff0000'], style); assert.ok(seen.length <= 7, `${style}: ${seen.length} colours in two seconds`);
  }
});
test('a tug of war is fought in the middle, every loser returns in new colours and no side keeps winning', () => {
  const cycle = createColorCycle({ every: 2, duration: 500 }, HOME), wins = [0, 0]; let before = [...cycle.sides], crossed = 0, last = -1;
  assert.deepEqual(cycle.sides[0], HOME); assert.equal(cycle.front[1], -1);
  for (let step = 0; step < 6000; step++) {
    cycle.advance(1 / 60, QUIET); const pull = cycle.front[1]; assert.ok(pull >= -1 && pull <= 1);
    if (Math.sign(pull) !== last && pull) { crossed++; last = Math.sign(pull); }
    cycle.sides.forEach((side, index) => { if (side !== before[index]) { wins[1 - index]++; assert.equal(Math.abs(pull), 1, 'colours swapped in view'); assert.notDeepEqual(side, before[index]); } }); before = [...cycle.sides];
  }
  assert.ok(wins[0] > 10 && wins[1] > 10 && crossed > 20, `${wins} ${crossed}`);
});
test('bass and treble pull a tug of war opposite ways, and beats decide the rounds', () => {
  const lean = levels => { const cycle = createColorCycle({ every: 900 }, HOME); for (let step = 0; step < 240; step++) cycle.advance(1 / 60, { ...QUIET, listening: true, bass: 0.3, treble: 0.3 }); for (let step = 0; step < 30; step++) cycle.advance(1 / 60, { ...QUIET, ...levels, listening: true }); return cycle.front[1]; };
  assert.ok(lean({ bass: 1 }) > 0.4 && lean({ treble: 1 }) < -0.4);
  const cycle = createColorCycle({ beats: 4 }, HOME), start = [...cycle.sides]; let changes = 0;
  for (let step = 0; step < 1200; step++) { cycle.advance(1 / 60, { ...QUIET, listening: true, beats: Math.floor(step / 30) }); cycle.sides.forEach((side, index) => { if (side !== start[index]) { changes++; start[index] = side; } }); }
  assert.ok(changes >= 7 && changes <= 10, `${changes} rounds in 40 beats`);
});
test('ending a colour cycle leads back to the colours of the background', () => {
  for (const style of ['tug', 'center', 'fade']) for (const steps of [0, 50, 200]) {
    const cycle = createColorCycle({ every: 1, style }, HOME); for (let step = 0; step < steps; step++) cycle.advance(1 / 60, QUIET);
    const home = { custom: false, colors: ['#000000'] }; cycle.end(home); for (let step = 0; step < 300 && !cycle.done; step++) cycle.advance(1 / 60, QUIET);
    assert.ok(cycle.done && cycle.main === home, `${style} after ${steps}`);
  }
});
test('palettes hand out their own colour lists, and choosing colours selects them', () => {
  const first = defaultSettings('ember'); first.colors[0] = '#ffffff';
  assert.notEqual(defaultSettings('ember').colors[0], '#ffffff');
  assert.deepEqual(resolveSettings('ember', {}, { palette: 'ocean' }).colors, [...COLOR_PRESETS.ocean.colors]);
  const own = mergeSettings({ palette: 'ocean' }, { colors: ['#112233'] });
  assert.deepEqual(own, { palette: 'custom', colors: ['#112233'] }); assert.deepEqual(mergeSettings(own, { palette: 'candy' }), { palette: 'candy' });
});
test('50 is each style\'s own look, 0 and 100 stay sensible, and bigger numbers mean more', () => {
  for (const { slug, defaults } of EFFECTS) {
    assert.equal(getEffect(slug).slug, slug);
    const at = value => engineOptions(slug, { ...defaultSettings(slug), ...Object.fromEntries(Object.keys(FIELDS).map(key => [key, value])) }), [low, normal, high] = [0, 50, 100].map(at);
    assert.ok(Math.abs(normal.speed - 3.5) < 1e-9 && low.speed === 0 && Math.abs(high.speed - 30) < 1e-9, `${slug} speed ${normal.speed}`);
    for (const key of ['zoom', 'density', 'distortion']) assert.ok(Math.abs(normal[key] - defaults[key]) < 1e-9, `${slug} ${key}`);
    for (const key of ['speed', 'density', 'distortion', 'brightness', 'contrast', 'influence']) assert.ok(Number.isFinite(low[key]) && low[key] < normal[key] && normal[key] < high[key], `${slug} ${key}`);
    assert.ok(low.zoom > normal.zoom && normal.zoom > high.zoom && high.zoom > 0, `${slug} scale`);
  }
});
test('every style starts faster than 300%, and random looks stay near the style and between 300% and 400%', () => {
  for (const { slug } of EFFECTS) {
    assert.ok(engineOptions(slug, defaultSettings(slug)).speed > 3, slug);
    for (const roll of [0, 0.5, 0.9999]) {
      const look = readSettings(randomSettings(slug, () => roll)), { speed } = engineOptions(slug, resolveSettings(slug, {}, look));
      assert.ok(speed > 3 && speed <= 4.2, `${slug} ${speed}`);
      for (const key of ['scale', 'density', 'distortion', 'brightness', 'contrast']) assert.ok(look[key] >= 35 && look[key] <= 62, `${slug} ${key}`);
    }
  }
});
test('bass, mids and treble each have their own strength, and the beat follows the bass', () => {
  assert.deepEqual(engineOptions('ember', defaultSettings('ember')).felt, [0, 0, 0, 0]);
  assert.deepEqual(engineOptions('ember', resolveSettings('ember', {}, { bass: 50, mid: 25, treble: 100 })).felt, [1, 0.5, 2, 1]);
});
test('bending the page steps down to an eighth and then off, and never back up', () => {
  const run = rates => { const steps = [], guard = createSpeedGuard(level => steps.push(level)); let now = 0; for (const [fps, seconds] of rates) for (let frame = 0; frame < fps * seconds; frame++) guard.frame(now += 1000 / fps); return [guard.level, steps]; };
  assert.deepEqual(run([[60, 20]]), [0, []]); assert.deepEqual(run([[59, 20]]), [0, []]);
  assert.deepEqual(run([[45, 5], [60, 20]]), [1, [1]]); assert.deepEqual(run([[45, 20]]), [2, [1, 2]]);
  assert.deepEqual(run([[60, 8], [40, 1.5], [60, 9]]), [0, []], 'one slow patch is forgiven'); assert.deepEqual(run([[8, 8]]), [2, [1, 2]]);
});
test('each importable effect contains one shader, with no dependency on the combined shader catalogue', async () => {
  assert.equal(EFFECTS.length, 55);
  for (const effect of EFFECTS) {
    const source = await readFile(new URL(`../effects/${effect.slug}.js`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /effectMode|shaders\.js/);
    assert.match(source, /createScene/);
    const module = await import(`../effects/${effect.slug}.js`);
    assert.equal(typeof module.start, 'function');
  }
});
test('all static page resources and local page links exist', async () => {
  const root = new URL('../', import.meta.url);
  for (const name of ['index.html','detailed-config-guide.html','playground.html',...(await readdir(new URL('../examples/', import.meta.url))).filter(file=>file.endsWith('.html')).map(file=>`examples/${file}`)]) {
    const source = await readFile(new URL(name, root), 'utf8');
    const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${name} duplicate IDs`);
    for (const match of source.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const path = match[1].split(/[?#]/)[0];
      if (/^(?:https?:|data:|mailto:)/.test(path)) continue;
      await access(new URL(path, new URL(name, root)));
    }
  }
  const files = await readdir(new URL('../effects/', import.meta.url));
  assert.equal(files.filter(file => file.endsWith('.js')).length, EFFECTS.length);
});

test('the version is the same everywhere, and nothing points at the old repository name',async()=>{
  const root=new URL('../',import.meta.url), read=name=>readFile(new URL(name,root),'utf8');
  assert.equal(JSON.parse(await read('package.json')).version,VERSION);
  assert.match(await read('CHANGELOG.md'),new RegExp(`^## ${VERSION}`,'m'));
  for(const name of ['index.html','playground.html','detailed-config-guide.html','README.md','js/settings.js','dist/GrandBackgrounds.min.js']) {
    const source=await read(name);
    assert.ok(source.includes(VERSION),`${name} has another version`);
    assert.doesNotMatch(source,/cool-webgl-backgrounds/,name);
  }
});
test('the single file works as a plain script and as a module, and lists every style',async()=>{
  const names=EFFECTS.map(({slug})=>slug);
  for(const file of ['GrandBackgrounds.js','GrandBackgrounds.min.js']) {
    const library=new Function(`${await readFile(new URL(`../dist/${file}`,import.meta.url),'utf8')};return GrandBackgrounds;`)();
    for (const effect of library.effects) {
      assert.equal(effect.needsDetailedAudio, DETAILS.includes(effect.slug));
    }
    assert.deepEqual(library.effects.map(({slug})=>slug),names); assert.equal(library.version,VERSION); assert.equal(typeof library.start,'function');
  }
  for(const file of ['GrandBackgrounds.mjs','GrandBackgrounds.min.mjs']) assert.equal((await import(`../dist/${file}`)).effects.length,EFFECTS.length);
  const types=await readFile(new URL('../index.d.ts',import.meta.url),'utf8');
  for(const name of [...names,...BLEND_MODES,...TRANSITIONS,...MORPH_TYPES]) assert.ok(types.includes(`'${name}'`),`${name} missing from index.d.ts`);
});

test('scope input keeps signed samples separate from percent bands and reuses storage', () => {
  const scope = createScope();
  const source = [0, 100];
  const spectrum = readSamples(source, 64);
  source.fill(0);
  const waveform = readSamples([-1, 1], 256, true);
  scope.update(0, { spectrum, waveform }, {});
  assert.equal(scope.bands[0], 0);
  assert.equal(scope.bands[63], 1);
  assert.equal(scope.wave[0], -1);
  assert.equal(scope.wave[255], 1);
  const silence = { bass: 0, mid: 0, treble: 0 };
  scope.update(.1, {}, silence);
  assert.equal(scope.bands[63], 0);
  assert.equal(scope.peaks[63], 1);
  assert.ok(scope.wave.every(v => v === 0));
  for (let i = 0; i < 10; i++) scope.update(.1, {}, silence);
  assert.ok(scope.peaks[63] < .6);
  scope.update(1, { paused: true }, silence);
  assert.ok(scope.bands.every(v => v >= 0 && v <= .26));
  assert.ok(scope.bands.some(v => v > .1));
  scope.update(0, {}, { bass: 1, mid: .5, treble: 0 });
  assert.equal(scope.bands[0], 1);
  assert.equal(scope.bands[63], 0);
});
test('the retro collection keeps stable IDs, safe automatic choices and scene links', () => {
  assert.equal(getEffect(30).slug, 'hearts');
  const special = EFFECTS.filter(({ slug }) => !ordinary(slug)).map(item => item.slug);
  assert.deepEqual(special,['scrolling-text','tv-static','bouncing-logo']);
  assert.equal(defaultSettings('spectrum-bars').bass,50);
  assert.equal(defaultSettings('oscilloscope').treble,50);
  assert.equal(defaultSettings('plasma').bass,0);
  assert.equal(readScene(link({ ...one({effect:'oscilloscope'}), scanlines:300 })).scanlines,100);
  const scene = { ...PLAIN, scanlines:32, ...one({ effect:'scrolling-text', text:'Hello <there> & goodbye' }) };
  assert.deepEqual(readScene(sceneHash(scene)),scene);
  assert.ok(!makeSnippet(scene).includes('<there>'));
});
