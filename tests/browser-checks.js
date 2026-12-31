import '../js/mp3-player.js';
import { EFFECTS, ordinary } from '../js/catalog.js';
const host = document.getElementById('host');
const results = document.getElementById('results');
let passed = 0, failed = 0;
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const only = new URLSearchParams(location.search).get('only') || '';
async function check(name, run) {
  if (!name.includes(only)) return;
  try { await run(); passed++; results.textContent += `PASS ${name}\n`; }
  catch (error) { failed++; results.textContent += `FAIL ${name}: ${error.message}\n`; console.error(name, error); }
}
// Reuse a supplied canvas to avoid exceeding browser limits on simultaneous contexts.
const canvas = document.createElement('canvas'); canvas.style.cssText = 'width:240px;height:160px'; host.append(canvas);
const { start: startAny, effects } = await import('../dist/GrandBackgrounds.min.mjs');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
async function until(test, message, limit = 6000) {
  const end = performance.now() + limit;
  while (!test()) { if (performance.now() > end) throw new Error(message); await wait(30); }
}
function picture() {
  const gl = canvas.getContext('webgl2'), pixels = new Uint8Array(canvas.width * canvas.height * 4);
  gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  assert(gl.getError() === gl.NO_ERROR, 'GPU error');
  return pixels;
}
/** Draw again first. The browser empties the canvas between frames, so a picture is only there right after drawing. */
const redraw = scene => { scene.resize(); return picture(); };
const peak = pixels => pixels.reduce((most, value, index) => (index % 4 < 3 ? Math.max(most, value) : most), 0);
const apart = (one, two) => one.reduce((total, value, index) => total + Math.abs(value - two[index]), 0) / one.length;
const throws = (run, kind) => { try { run(); } catch (error) { return error.name === kind; } return false; };
/** One background alone in a group called "wall". */
const alone = (background, more = {}) => ({ target: canvas, ...more, groups: [{ group: 'wall', backgrounds: [background] }] });
const still = (background, more) => { const scene = startAny(alone({ speed: 0, transition: 'cut', ...background }, more)); scene.pause(); return scene; };
const run = scene => { if (scene.paused) scene.resume(); return scene; };
const playing = (background, more) => run(startAny(alone(background, more)));
/** Take the graphics context away and give it back, with `during` in between. */
async function loseContext(during = () => {}) {
  const extension = canvas.getContext('webgl2').getExtension('WEBGL_lose_context'), next = name => new Promise((resolve, reject) => { setTimeout(() => reject(new Error(`no ${name}`)), 4000); canvas.addEventListener(name, resolve, { once: true }); });
  assert(extension, 'context loss extension unavailable');
  const lost = next('webglcontextlost'); extension.loseContext(); await lost; during();
  const restored = next('webglcontextrestored'); await wait(100); extension.restoreContext(); await restored; await wait(100);
}

for (const effect of EFFECTS) {
  await check(`compile and render ${effect.name}`, async () => {
    const { start } = await import(`../effects/${effect.slug}.js`);
    const scene = start({ target: canvas, groups: [{ backgrounds: [{ speed: 0 }] }] }), [background] = scene.backgrounds;
    try {
      assert(scene.supported, 'WebGL 2 unavailable'); assert(background.effect === effect.slug, 'wrong effect');
      const pixels = picture(); assert(pixels[(80 * canvas.width + 120) * 4 + 3] === 255, 'no rendered frame');
      if (effect.slug === 'galaxies') {
        let visible = 0; for (let at = 0; at < pixels.length; at += 4) if (pixels[at] + pixels[at + 1] + pixels[at + 2] > 20) visible++;
        assert(visible > 200 && visible < canvas.width * canvas.height / 2, `not points on black: ${visible}`);
      }
      scene.pause(); background.set({ brightness: 65, palette: 'ocean' });
      assert(scene.paused && background.get().brightness === 65, 'paused edits failed'); assert(apart(pixels, picture()) > 0.1, 'edit not drawn');
      scene.resume(); assert(!scene.paused, 'resume failed');
      background.get().colors[0] = '#ffffff'; assert(background.get().colors[0] !== '#ffffff', 'snapshot leaked');
      scene.resize(); picture();
    } finally { scene.destroy(); scene.destroy(); }
    assert(canvas.isConnected && scene.destroyed, 'supplied canvas removed or flag missing');
    assert(throws(() => scene.change(1, { speed: 1 }), 'Error') && throws(() => background.set({ speed: 1 }), 'Error'), 'destroyed scene accepted an update');
  });
}
await check('created canvas and host styles are cleaned up', async () => {
  const target = document.createElement('div'); target.id = 'made'; target.style.cssText = 'width:240px;height:160px'; host.after(target);
  const before = target.style.cssText, scene = startAny({ target: '#made', groups: [{ backgrounds: [{ effect: 'aurora' }] }] });
  try { assert(target.querySelector('canvas') === scene.canvas && scene.target === target, 'canvas not created'); } finally { scene.destroy(); }
  assert(!target.querySelector('canvas') && target.style.cssText === before, 'host not restored'); target.remove();
});
await check('no target means the whole page, and no options means one background', async () => {
  const scene = startAny();
  try { assert(scene.target === document.body && scene.canvas.style.position === 'fixed' && scene.backgrounds.length === 1, 'wrong start'); } finally { scene.destroy(); }
});
await check('reduced-motion initialization', async () => {
  const scene = startAny(alone({ effect: 'aurora' }));
  assert(scene.paused === matchMedia('(prefers-reduced-motion: reduce)').matches, 'motion preference ignored'); scene.destroy();
});
await check('one background can show all 55 styles in turn', async () => {
  const seen = [], scene = still({}, { onEffectChange: (background, own) => seen.push(own === scene && background.effect) });
  try {
    let before = picture();
    for (const { slug } of effects.slice(1)) {
      scene.change('wall', { effect: slug }); const now = picture();
      assert(scene.backgrounds[0].effect === slug, `${slug} not selected`); assert(apart(before, now) > 0.2, `${slug} did not change the picture`); before = now;
    }
    assert(seen.join() === effects.slice(1).map(({ slug }) => slug).join(), 'onEffectChange missed a change');
  } finally { scene.destroy(); }
});
for (const transition of ['morph', 'fade', 'dissolve', 'ripple']) await check(`${transition} finishes, and survives being interrupted`, async () => {
  const scene = playing({ effect: 'aurora', transition, transitionDuration: 400 });
  try {
    scene.change('wall', { effect: 'galaxies' }); assert(scene.changing, 'change did not start');
    await wait(120); scene.change('wall', { effect: 'ember' }); await wait(80); scene.change('wall', { effect: 'voronoi' });
    await until(() => !scene.changing, 'change never finished');
    assert(scene.backgrounds[0].effect === 'voronoi', 'wrong final style'); picture();
  } finally { scene.destroy(); }
});
await check('backgrounds stack, blend, reach six, hide and leave', async () => {
  const scene = still({ effect: 'ember' });
  try {
    const plain = picture(), top = { effect: 'starfield', speed: 0, transition: 'cut' };
    assert(scene.add({ group: 'top', backgrounds: [{ ...top, blend: 'add' }] }) === 'top', 'wrong name'); const both = picture();
    assert(apart(plain, both) > 0.2, 'second background is invisible');
    scene.change('top', { transparency: 100 }); assert(apart(plain, picture()) < 0.01, 'transparency 100 still shows');
    scene.change('top', { transparency: 50 }); const half = apart(plain, picture()); assert(half > 0.05 && half < apart(plain, both), 'transparency 50 is not in between');
    scene.change('top', { transparency: null }); const looks = [];
    for (const blend of ['screen', 'add', 'normal', 'multiply', 'overlay', 'lighten', 'difference']) { scene.change('top', { blend }); const look = picture(); for (const other of looks) assert(apart(look, other) > 0.02, `${blend} looks like another blend`); looks.push(look); }
    scene.hide('top'); assert(apart(plain, picture()) < 0.01, 'hidden group still shows'); assert(scene.backgrounds.length === 2, 'hidden group forgotten');
    scene.add({ backgrounds: [{ effect: 'galaxies' }, { effect: 'truchet' }, { effect: 'frost' }, { effect: 'fog' }] }); picture();
    assert(throws(() => scene.add({ backgrounds: [{ effect: 'aurora' }] }), 'RangeError') && scene.backgrounds.length === 6, 'seventh background accepted');
    const saved = scene.getConfig(); scene.remove(1); scene.remove('top'); assert(apart(plain, picture()) < 0.01, 'picture did not return to normal');
    scene.destroy(); const again = startAny({ target: canvas, ...saved });
    assert(JSON.stringify(again.getConfig()) === JSON.stringify(saved) && again.groups[1].hidden, 'saved scene not restored'); again.destroy();
  } finally { scene.destroy(); }
});
await check('the list order is the drawing order, for groups and inside them', async () => {
  const cover = { speed: 0, blend: 'normal', transition: 'cut' }, scene = startAny({ target: canvas, groups: [{ group: 'low', backgrounds: [{ ...cover, effect: 'ember' }] }, { group: 'high', backgrounds: [{ ...cover, effect: 'frost', id: 'one' }, { ...cover, effect: 'voronoi', id: 'two' }] }] }); scene.pause();
  try {
    const voronoi = picture(); scene.backgrounds[2].move(0); const frost = picture(); assert(apart(voronoi, frost) > 1, 'order inside the group ignored');
    scene.move('low', 1); assert(apart(frost, picture()) > 1 && scene.groups[1].group === 'low', 'group order ignored');
    scene.hide('low').hide('one'); assert(apart(voronoi, picture()) < 0.01, 'an id did not reach its background');
  } finally { scene.destroy(); }
});
await check('names, defaults and lists: change by group, by id and by whole list', async () => {
  const scene = startAny({ target: canvas, defaultBass: 40, defaultTransitionDuration: 200, groups: [{ group: 'sky', backgrounds: [{ effect: 'aurora' }] }, { group: 'storm', backgrounds: [{ effect: 'fog', id: 'mist' }, { effect: 'bubbles', bass: 0 }] }, { backgrounds: [{ effect: 'hearts' }] }] });
  run(scene);
  try {
    const group = name => scene.groups.find(item => item.group === name), value = (name, place, key) => group(name).backgrounds[place].get()[key];
    assert(value('sky', 0, 'bass') === 40 && value('storm', 1, 'bass') === 0 && group(1), 'defaults or made-up name wrong');
    scene.set({ defaultBass: 70, defaultSpeed: 60 }); assert(value('sky', 0, 'bass') === 70 && value('storm', 1, 'bass') === 0 && value('sky', 0, 'speed') === 60, 'changed defaults not followed');
    scene.change('storm', { bass: null, treble: 25, beats: 8 }); assert(value('storm', 1, 'bass') === 70 && value('storm', 0, 'treble') === 25 && group('storm').beats === 8, 'group change failed');
    scene.change('mist', { effect: 'caustics' }); assert(value('storm', 0, 'effect') === 'caustics' && value('storm', 1, 'effect') === 'bubbles', 'change by id failed');
    scene.set({ groups: [{ group: 'storm', backgrounds: [{ effect: 'ember' }] }, { group: 'new', backgrounds: [{ effect: 'frost' }] }] });
    assert(scene.groups.map(item => item.group).join() === 'storm,new' && scene.backgrounds.length === 2, 'list not replaced'); await until(() => !scene.changing, 'old groups never left'); picture();
    scene.change('new', { backgrounds: [{ effect: 'frost' }, { effect: 'fireflies' }] }); assert(scene.backgrounds.length === 3, 'group list not replaced');
    scene.set({ groups: [] }); await until(() => !scene.changing, 'nothing left'); assert(peak(redraw(scene)) === 0, 'empty scene draws something');
  } finally { scene.destroy(); }
});
await check('mistakes are refused with a reason and the picture carries on', async () => {
  const scene = still({ id: 'only' });
  try {
    const before = picture(), group = backgrounds => () => scene.add({ backgrounds });
    for (const attempt of [() => scene.change('wall', { effect: 'lava' }), () => scene.change('wall', { transition: 'spin' }), () => scene.change('sea', {}), group([{ effect: 'lava' }]), group([{ blend: 'burn' }]), group([{ id: 'only' }]), group([{ id: 'wall' }]), () => scene.add({ group: 'only', backgrounds: [{}] }), () => scene.set({ position: 'under' }), () => scene.set({ speed: 1, groups: [{ backgrounds: [{ effect: 'lava' }] }] })]) assert(throws(attempt, 'RangeError'), `accepted ${attempt}`);
    for (const attempt of [() => scene.add({ effect: 'ember' }), group([{ effect: 'fog', beats: 4 }]), group([]), () => scene.connectAudio('#nothing'), () => startAny({ target: '#nothing' }), () => startAny(canvas), () => startAny({ target: canvas, backgrounds: [{}] })]) assert(throws(attempt, 'TypeError'), `accepted ${attempt}`);
    assert(scene.backgrounds.length === 1 && scene.backgrounds[0].effect === 'liquid-silk' && apart(before, picture()) < 0.01, 'a refused call changed the scene');
  } finally { scene.destroy(); }
});
await check('spectrum, scope, CRT glass and marquee update in a paused scene', async () => {
  const scene = still({ effect: 'spectrum-bars' });
  try {
    assert(scene.needsDetailedAudio, 'spectrum must request analyser data');
    const idle = picture();
    scene.setAudio({ spectrum: [0,0] });
    const silent = picture();
    assert(apart(idle,silent) > 1, 'a silent source still shows the demo swell');
    scene.setAudio({ spectrum: [90,70,30,50] });
    assert(apart(silent,picture()) > 6, 'spectrum heights ignored');
    scene.change('wall', { effect: 'oscilloscope' });
    assert(scene.needsDetailedAudio, 'scope must request analyser data');
    const flat = picture();
    scene.setAudio({ waveform: [0,.8,-.8,.6,-.5,0] });
    assert(apart(flat,picture()) > 1, 'waveform input ignored');
    scene.change('wall', { effect:'scrolling-text', text:'ABC' });
    const before = picture();
    scene.change('wall', { text:'XYZ' });
    assert(apart(before,picture()) > .5, 'message did not change');
    const clean = picture();
    scene.set({ scanlines:80 });
    assert(scene.getConfig().scanlines === 80 && apart(clean,picture()) > .4,'scene filter not applied');
    scene.set({ scanlines:0 });
    assert(apart(clean,picture()) < .01,'scanlines failed to switch off');
    scene.change('wall', { effect: 'aurora' });
    assert(!scene.needsDetailedAudio, 'ordinary styles only need levels');
    scene.change('wall', { effects: ['aurora', 'oscilloscope'] });
    assert(scene.needsDetailedAudio, 'scheduled scope needs the analyser');
  } finally { scene.destroy(); }
});
await check('music styles survive a transition being interrupted at any moment', async () => {
  const styles = ['spectrum-bars', 'oscilloscope', 'copper-bars', 'falling-code', 'scrolling-text', 'synthwave'], problems = [];
  const context = new AudioContext(), analyser = context.createAnalyser();
  const attempt = (name, run) => { try { run(); assert(canvas.getContext('webgl2').getError() === 0, 'GPU error'); } catch (error) { problems.push(`${name}: ${error.message}`); } };
  // `before` runs right before the interruption, with no frame drawn in between.
  async function interrupt(name, from, to, frames, before = () => {}) {
    const scene = playing({ effect: from, transition: 'morph', transitionDuration: 4000 });
    try {
      assert(!scene.paused, 'scene did not run');
      scene.setAudio({ bass: 50 });
      scene.change('wall', { effect: to });
      for (let frame = 0; frame < frames; frame++) await new Promise(requestAnimationFrame);
      assert(scene.changing, 'transition ended too early');
      before(scene);
      attempt(name, () => scene.change('wall', { effect: 'fog' }));
      await new Promise(requestAnimationFrame);
      attempt(`${name}, next draw`, () => scene.resize());
    } finally { scene.destroy(); }
  }
  try {
    for (const style of styles) {
      await interrupt(`into ${style}, same frame`, 'aurora', style, 0);
      await interrupt(`out of ${style}, same frame`, style, 'aurora', 0);
      await interrupt(`into ${style}, midway`, 'aurora', style, 3);
      await interrupt(`into ${style}, after connectAudio`, 'aurora', style, 3, scene => scene.connectAudio(analyser));
      await interrupt(`into ${style}, after disconnectAudio`, 'aurora', style, 3, scene => scene.disconnectAudio());
    }
    // A scene that stands still draws at once, so these never pass through a transition.
    const scene = still({ effect: 'aurora', transition: 'morph' });
    try {
      for (const style of styles) for (const [name, act] of [['switch', () => scene.change('wall', { effect: style })], ['connectAudio', () => scene.connectAudio(analyser)], ['draw', () => scene.resize()], ['disconnectAudio', () => scene.disconnectAudio()], ['setAudio', () => scene.setAudio({ spectrum: [50], waveform: [0, 1] })], ['leave', () => scene.change('wall', { effect: 'aurora' })]]) attempt(`paused ${style}, ${name}`, act);
    } finally { scene.destroy(); }
  } finally { await context.close(); }
  assert(!problems.length, `${problems.length} failures: ${problems.join(' | ')}`);
});
await check('meter reads a shared analyser without resizing it or losing the original connection', async () => {
  const { startDemoBeat } = await import('../js/demo-beat.js');
  const scene = run(startAny(alone({ effect:'spectrum-bars' })));
  const beat = startDemoBeat(.5);
  const meter = beat.node.context.createAnalyser();
  meter.fftSize = 1024;
  beat.node.connect(meter);
  try {
    scene.connectAudio(meter);
    await until(() => scene.audioLevels.bass > 10, 'no bass from shared input');
    assert(meter.fftSize === 1024,'changed host FFT size');
    scene.disconnectAudio();
    const bins = new Uint8Array(meter.frequencyBinCount);
    await until(() => { meter.getByteFrequencyData(bins); return bins.some(x => x > 80); }, 'host stopped working');
  } finally { beat.node.disconnect(meter); beat.stop(); scene.destroy(); }
});
await check('every style answers to music, and ignores it at strength 0', async () => {
  const scene = still({});
  try {
    for (const { slug } of effects) {
      scene.setAudio(null).change('wall', { effect: slug, bass: 0, mid: 0, treble: 0 }); const quiet = picture();
      scene.setAudio({ bass: 100, mid: 100, treble: 100, beat: 100, waveform: [0,1,-1,0] }); assert(apart(quiet, picture()) < 0.01, `${slug} reacted with every strength at 0`);
      scene.change('wall', { bass: 60, mid: 30, treble: 20 }); assert(apart(quiet, picture()) > 0.1, `${slug} ignored the music`);
    }
  } finally { scene.destroy(); }
});
await check('bass, mids and treble move a background separately', async () => {
  const scene = still({ effect: 'aurora' });
  try {
    const quiet = picture();
    for (const band of ['bass', 'mid', 'treble']) {
      scene.change('wall', { bass: 0, mid: 0, treble: 0, [band]: 100 }).setAudio({ bass: 0, mid: 0, treble: 0, level: 0, beat: 0, [band]: 100 }); assert(apart(quiet, picture()) > 0.1, `${band} ignored`);
      scene.setAudio({ bass: 100, mid: 100, treble: 100, level: 0, beat: 0, [band]: 0 }); assert(apart(quiet, picture()) < 0.01, `${band} strength lets other bands in`);
    }
    scene.change('wall', { treble: 0, pulse: 'treble' }).setAudio({ treble: 0 }); const closed = picture(); scene.setAudio({ treble: 100 }); assert(apart(closed, picture()) > 1, 'pulse ignored');
  } finally { scene.destroy(); }
});
await check('a real audio signal reaches the picture, and a group changes together on its beats', async () => {
  const { startDemoBeat } = await import('../js/demo-beat.js');
  const scene = run(startAny({ target: canvas, defaultTransitionDuration: 100, defaultBass: 60, groups: [{ group: 'sky', backgrounds: [{ effect: 'starfield', transition: 'never' }] }, { group: 'storm', beats: 4, backgrounds: [{ effect: 'aurora', effects: ['aurora', 'ember'] }, { effect: 'fog', effects: ['fog', 'frost'] }, { effect: 'bubbles', transition: 'never' }] }], onEffectChange: () => seen.push(names()) })), beat = startDemoBeat(0.5);
  const seen = [], names = () => scene.backgrounds.map(({ effect }) => effect).join();
  try {
    scene.connectAudio(beat.node);
    await until(() => scene.audioLevels.bass > 30, 'no bass measured');
    await until(() => seen.length, 'the beat did not change the group', 9000);
    assert(seen[0] === 'starfield,ember,frost,bubbles', `not together: ${seen[0]}`);
    scene.disconnectAudio(); assert(scene.audioLevels.bass === 0, 'levels kept after disconnecting');
  } finally { beat.stop(); scene.destroy(); }
});
await check('while music plays, a third group fades in, one fades out and is removed', async () => {
  const { startDemoBeat } = await import('../js/demo-beat.js');
  const scene = run(startAny({ target: canvas, defaultBass: 60, defaultTransitionDuration: 500, groups: [{ group: 'a', backgrounds: [{ effect: 'ember' }] }, { group: 'b', backgrounds: [{ effect: 'starfield' }] }] })), beat = startDemoBeat(0.5);
  try {
    scene.connectAudio(beat.node); await until(() => scene.audioLevels.bass > 30, 'no bass measured');
    scene.add({ group: 'c', backgrounds: [{ effect: 'bubbles' }] }); assert(scene.changing && scene.backgrounds.length === 3, 'third did not start fading in'); await until(() => !scene.changing, 'fade in never finished'); picture();
    scene.hide('a'); assert(scene.changing, 'first did not start fading out'); await until(() => !scene.changing, 'fade out never finished'); scene.remove('a'); assert(!scene.changing && scene.groups.map(({ group }) => group).join() === 'b,c', 'not removed'); picture();
    await until(() => scene.audioLevels.bass > 30, 'the music was lost');
  } finally { beat.stop(); scene.destroy(); }
});
await check('a group changes on the drop of a song, not during its build-up', async () => {
  const { startDemoBeat } = await import('../js/demo-beat.js');
  const scene = run(startAny({ target: canvas, groups: [{ moments: true, every: 500, backgrounds: [{ effect: 'aurora', effects: ['aurora', 'ember'], transitionDuration: 100 }] }] })), beat = startDemoBeat(0.5), started = beat.node.context.currentTime;
  try {
    scene.connectAudio(beat.node);
    await until(() => scene.backgrounds[0].effect === 'ember', 'the drop did not change the style', 24000);
    const time = beat.node.context.currentTime - started, drop = 8 * 4 * 60 / 112;
    assert(time > drop && time < drop + 1.2, `changed at ${time.toFixed(1)} s instead of ${drop.toFixed(1)} s`);
  } finally { beat.stop(); scene.destroy(); }
});
await check('a group changes by itself after seconds, at random times, and when told to', async () => {
  // Avoid a random collision with the timed group's only alternative.
  // The renderer correctly skips styles already visible in another group.
  const choices=EFFECTS.filter(({slug})=>ordinary(slug) && slug!=='frost').map(({slug})=>slug);
  const scene = run(startAny({ target: canvas, defaultTransition: 'cut', groups: [{ group: 'timed', every: 1, backgrounds: [{ effect: 'frost', effects: ['frost', 'circuit'] }] }, { group: 'mine', backgrounds: [{ effect: 'aurora', effects: choices, order: 'shuffle', vary: true }, { effect: 'bubbles', transition: 'never' }] }] }));
  const now = name => scene.groups.find(({ group }) => group === name).backgrounds.map(({ effect }) => effect);
  try {
    await until(() => now('timed')[0] === 'circuit', 'timer did not fire'); assert(now('mine')[0] === 'aurora', 'a group without a trigger changed');
    scene.change('timed', { every: 0 }).next('mine'); const [first, kept] = now('mine');
    assert(first !== 'aurora' && !['circuit', 'bubbles'].includes(first) && kept === 'bubbles', `next() gave ${first},${kept}`); picture();
    const stopped = now('timed')[0], other = stopped === 'frost' ? 'circuit' : 'frost'; scene.next('timed'); assert(now('timed')[0] === other, 'next() ignored the list'); await wait(1300); assert(now('timed')[0] === other, 'a stopped timer fired');
    scene.change('mine', { every: [1, 1.4] }); await until(() => now('mine')[0] !== first, 'random timing did not fire');
  } finally { scene.destroy(); }
});
await check('morph bends the backgrounds beneath and the picture given, with any blend', async () => {
  const ripple = { effect: 'ripple-glass', speed: 0, transition: 'cut', transparency: 100 }, stripes = 'repeating-linear-gradient(90deg, #fff 0 10px, #024 10px 20px)';
  const scene = startAny({ target: canvas, background: stripes, groups: [{ group: 'low', hidden: true, backgrounds: [{ effect: 'voronoi', speed: 0, blend: 'normal', transition: 'cut' }] }, { group: 'top', backgrounds: [ripple] }] }); scene.pause();
  try {
    let before = null; await until(() => { before = redraw(scene); return peak(before) > 200; }, 'the CSS background never appeared'); assert(before[3] === 255, 'not solid');
    scene.change('top', { morph: 60, morphType: 'none' }); assert(apart(before, picture()) < 0.01, 'none bends');
    scene.change('top', { morphType: 'provided' }); const bent = picture(); assert(apart(before, bent) > 3, 'provided is not bent');
    scene.change('top', { morphType: null }); assert(apart(bent, picture()) < 0.01, 'an amount alone does not bend the background');
    scene.change('top', { morph: 100 }); assert(apart(bent, picture()) > 1, 'the amount changes nothing');
    scene.show('low').change('top', { morph: 0 }); const plain = picture(); scene.change('top', { morph: 60 }); assert(apart(plain, picture()) > 1, 'the background beneath is not bent');
    scene.change('top', { transparency: 40, blend: 'difference', morph: 0 }); const difference = picture(); scene.change('top', { morph: 60 }); assert(apart(difference, picture()) > 1, 'morph and difference do not combine');
  } finally { scene.destroy(); }
});
await check('pictures, canvases and the target\'s own CSS all work as a background', async () => {
  const drawn = document.createElement('canvas'); drawn.width = 24; drawn.height = 16; const context = drawn.getContext('2d'); context.fillStyle = '#ff0000'; context.fillRect(0, 0, 24, 16);
  const box = document.createElement('div'); box.style.cssText = 'width:240px;height:160px;background:#0000ff'; host.after(box);
  const middle = scene => { const gl = scene.canvas.getContext('webgl2'), pixel = new Uint8Array(4); scene.resize(); gl.readPixels(scene.canvas.width >> 1, scene.canvas.height >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); return pixel.join(); };
  const groups = [{ backgrounds: [{ effect: 'ember', transparency: 100 }] }];
  try {
    for (const [background, wanted] of [[drawn, '255,0,0,255'], [drawn.toDataURL(), '255,0,0,255'], ['#00ff00', '0,255,0,255'], [{ source: drawn, fit: 'contain' }, '255,0,0,255'], ['target', '0,0,255,255']]) {
      const scene = startAny({ target: box, background, groups });
      try { scene.pause(); await until(() => middle(scene) === wanted, `${String(background).slice(0, 20)} gave ${middle(scene)}`); } finally { scene.destroy(); }
    }
  } finally { box.remove(); }
});
await check('with background none, the lowest blend reaches the page', async () => {
  const scene = still({ effect: 'ember', blend: 'difference' }, { background: 'none' });
  try {
    assert(canvas.style.mixBlendMode === 'difference' && getComputedStyle(canvas).backgroundColor === 'rgba(0, 0, 0, 0)', `blend is ${canvas.style.mixBlendMode}`);
    scene.set({ background: '#203040' }); assert(getComputedStyle(canvas).mixBlendMode === 'normal', 'still blends with the page');
  } finally { scene.destroy(); }
  assert(canvas.style.mixBlendMode === '' && canvas.style.background === '', 'canvas styles not put back');
});
await check('page morph adds its filter only when asked, and takes it away', async () => {
  const count = () => document.querySelectorAll('filter').length, before = count(), box = document.createElement('div'); box.style.cssText = 'width:240px;height:160px'; box.textContent = 'Words'; host.after(box);
  const scene = startAny({ target: box, groups: [{ group: 'wall', backgrounds: [{ effect: 'ripple-glass', morph: 60 }] }] });
  try {
    run(scene); await wait(200); assert(count() === before, 'the page is bent without being asked');
    scene.change('wall', { morphType: 'page' }); await until(() => count() > before, 'no page filter');
    scene.change('wall', { morph: 0 }); await until(() => count() === before, 'page filter left behind');
  } finally { scene.destroy(); box.remove(); }
});
await check('colours cycle in every style while the style stays, and turning it off brings the own colours back', async () => {
  const scene = still({ palette: 'ocean' });
  try {
    for (const { slug } of effects) {
      scene.change('wall', { effect: slug, colorCycle: null }); const plain = picture();
      scene.change('wall', { colorCycle: ['ember'] }); assert(apart(plain, picture()) < 0.01, `${slug} did not start from its own colours`);
      scene.change('wall', { colorCycle: false }).change('wall', { colorCycle: { colors: ['ember', 'candy'] } }); assert(apart(plain, picture()) > 0.05, `${slug} kept its colours`);
      scene.change('wall', { colorCycle: false }); assert(apart(plain, picture()) < 0.01 && scene.backgrounds[0].effect === slug, `${slug} did not return`);
    }
  } finally { scene.destroy(); }
  for (const style of ['tug', 'center', 'fade']) {
    const moving = playing({ effect: 'aurora', speed: 0, palette: 'ocean', colorCycle: { colors: ['ember'], every: 1, duration: 600, style } });
    try {
      await wait(100); const looks = []; for (let turn = 0; turn < 8; turn++) { looks.push(redraw(moving)); await wait(200); }
      assert(looks.some(look => apart(looks[0], look) > 1), `${style} never moved`);
      moving.change('wall', { colorCycle: false }); await wait(2600); const own = redraw(moving); moving.pause(); moving.change('wall', {}); assert(apart(own, picture()) < 0.01, `${style} did not settle`);
    } finally { moving.destroy(); }
  }
});
await check('clearing the dark leaves empty space, in every style', async () => {
  const scene = still({}, { clearDark: true });
  try {
    for (const { slug } of effects) {
      scene.change('wall', { effect: slug, storm: slug === 'lightning' ? 'heavy' : null });
      const pixels = picture(); let empty = 0, broken = 0, seen = 0;
      for (let index = 0; index < pixels.length; index += 4) { const alpha = pixels[index + 3]; if (alpha < 60) empty++; if (alpha > 20) seen++; if (Math.max(pixels[index], pixels[index + 1], pixels[index + 2]) > alpha + 2) broken++; }
      assert(empty > 0 && seen > 0 && !broken, `${slug}: ${empty} empty, ${seen} seen, ${broken} broken`);
    }
    scene.set({ clearDark: false }); assert(picture()[3] === 255, 'solid picture not restored');
  } finally { scene.destroy(); }
});
await check('above the page, clicks pass through and everything is put back', async () => {
  const button = document.createElement('button'); button.textContent = 'under'; button.style.cssText = 'position:fixed;left:20px;top:20px;width:80px;height:30px;z-index:9'; document.body.append(button);
  const scene = startAny({ position: 'above', groups: [{ backgrounds: [{ effect: 'rainstorm', speed: 0 }] }] });
  try {
    assert(document.elementFromPoint(40, 34) === button, 'the picture caught the click');
    assert(Number(scene.canvas.style.zIndex) > 9 && getComputedStyle(scene.canvas).backgroundColor === 'rgba(0, 0, 0, 0)', 'not above and clear');
    scene.set({ position: 'behind' }); assert(scene.canvas.style.zIndex === '-1', 'did not go back behind');
  } finally { scene.destroy(); button.remove(); }
});
await check('storms change strength, strike and make sound', async () => {
  const scene = playing({ effect: 'rainstorm', storm: 'light', lightning: false, transitionDuration: 100 });
  try {
    await wait(150); scene.pause(); const light = picture(); scene.strike(); assert(apart(light, picture()) > 2, 'strike lit nothing');
    scene.resume().change('wall', { storm: 'heavy' }).playSound({ volume: 20 }); assert(scene.sounding, 'no sound');
    scene.change('wall', { effect: 'snowstorm' }).add({ group: 'far', backgrounds: [{ effect: 'lightning', storm: 'steady' }] }); await wait(400); picture();
    assert(scene.getConfig().groups[1].backgrounds[0].storm === 'steady', 'storm not saved');
    scene.remove('far').change('wall', { effect: 'aurora' }); await wait(200); scene.stopSound(); assert(!scene.sounding, 'sound kept going');
  } finally { scene.destroy(); }
});
await check('storm sound grows with the storm and stays below clipping', async () => {
  const { createWeatherSound } = await import('../js/weather.js');
  const loud = {};
  for (const [name, rain, blow, bolt] of [['quiet', 0.3, 0.15], ['steady', 0.62, 0.25], ['downpour', 1, 0.4], ['blizzard', 0, 1], ['thunder', 0.3, 0.15, 0]]) {
    const context = new OfflineAudioContext(2, 44100 * 6, 44100), sound = createWeatherSound(context);
    sound.setVolume(0.6, 0.01); sound.update(rain, blow, 0); if (bolt !== undefined) sound.thunder(bolt);
    const data = (await context.startRendering()).getChannelData(0).subarray(44100); let sum = 0, peak = 0;
    for (const value of data) { sum += value * value; peak = Math.max(peak, Math.abs(value)); }
    loud[name] = Math.sqrt(sum / data.length); assert(peak < 0.9, `${name} clips at ${peak}`);
  }
  console.info(`Storm loudness ${JSON.stringify(loud)}`);
  assert(loud.quiet > 0.01 && loud.steady > loud.quiet * 1.3 && loud.downpour > loud.steady * 1.3 && loud.blizzard > 0.03 && loud.thunder > loud.quiet * 1.5, JSON.stringify(loud));
});
await check('an audio element playing a file reaches the picture, twice over', async () => {
  // Two seconds of a pulsing 80 Hz tone, written as a WAV file.
  const rate = 22050, count = rate * 2, view = new DataView(new ArrayBuffer(44 + count * 2));
  const text = (at, value) => [...value].forEach((letter, index) => view.setUint8(at + index, letter.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + count * 2, true); text(8, 'WAVEfmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); text(36, 'data'); view.setUint32(40, count * 2, true);
  for (let index = 0; index < count; index++) view.setInt16(44 + index * 2, 26000 * Math.sin(index / rate * Math.PI * 160) * Math.exp(-((index / rate) % 0.5) * 8), true);
  const player = window.GrandMusicPlayer();
  const file = new File([view], 'pulse.wav', { type: 'audio/wav' });
  player.audio.loop = true;
  try {
    // The second background proves that one player can be reused after destroy().
    for (let round = 0; round < 2; round++) {
      const background = playing({ effect: 'ember' }, { audio: player.audio });
      try { await player.play(file); await until(() => background.audioLevels.bass > 0.3, `no bass from the file, round ${round + 1}`); } finally { background.destroy(); }
    }
  } finally { player.clear(); }
  assert(player.audio.paused && !player.audio.hasAttribute('src'), 'file stayed loaded after clearing');
});
for (const name of ['aurora', 'galaxies']) await check(`${name} comes back after losing the graphics context`, async () => {
  const scene = still({ effect: name });
  try { const before = picture(); await loseContext(); assert(name === 'galaxies' || apart(before, redraw(scene)) < 0.5, 'another picture came back'); scene.change('wall', { palette: 'ocean', brightness: 60 }); assert(peak(picture()) > 20, 'nothing drawn'); } finally { scene.destroy(); }
});
await check('groups, a background and a running change survive losing the graphics context', async () => {
  const scene = run(startAny({ target: canvas, background: 'linear-gradient(#123, #456)', groups: [{ group: 'low', backgrounds: [{ effect: 'aurora', transitionDuration: 3000 }] }, { backgrounds: [{ effect: 'galaxies', morph: 30 }] }] }));
  try {
    scene.change('low', { effect: 'ember' }); await wait(150);
    await loseContext(() => scene.change('low', { effect: 'voronoi', brightness: 55 }).add({ group: 'late', backgrounds: [{ effect: 'bubbles' }] })); await wait(200);
    assert(scene.backgrounds.map(({ effect }) => effect).join() === 'voronoi,galaxies,bubbles', 'scene lost'); picture();
  } finally { scene.destroy(); }
});

// Integration checks run against the real local pages, with clipboard/fullscreen
// boundaries stubbed only inside the fixtures so the test cannot alter browser UI.
async function fixture(path, ready) {
  const iframe = document.createElement('iframe'); iframe.style.cssText = 'width:390px;height:844px;border:0';
  iframe.src = path; document.body.append(iframe);
  await new Promise((resolve,reject) => { iframe.onload=resolve; iframe.onerror=()=>reject(new Error('fixture failed to load')); });
  const deadline = performance.now() + 8000;
  while (!ready(iframe.contentDocument)) {
    if (performance.now() > deadline) throw new Error(`fixture not ready: ${path}`);
    await new Promise(resolve => setTimeout(resolve,50));
  }
  return iframe;
}
const input = (doc, id, value, type = 'input') => { const field=doc.getElementById(id); field.value=value; field.dispatchEvent(new doc.defaultView.Event(type,{bubbles:true})); };
const sceneLink = groups => `#scene=${encodeURIComponent(JSON.stringify({ groups }))}`;
const catchCopy = frame => { const kept = { text: '' }; Object.defineProperty(frame.contentWindow.navigator, 'clipboard', { configurable: true, value: { writeText: async value => { kept.text = value; } } }); return kept; };
/** The options inside a copied snippet, by running it with a stand-in library. */
function optionsIn(code) { let given; new Function('GrandBackgrounds', code.slice(code.lastIndexOf('<script>') + 8, code.lastIndexOf('</script>')))({ start(options) { given = options; } }); return given; }
await check('guide editor: defaults, editing, invalid values, reset and copy', async () => {
  const frame = await fixture('../detailed-config-guide.html', doc => doc.getElementById('guide-speed'));
  try {
    const doc = frame.contentDocument, copy = catchCopy(frame), get = id => doc.getElementById(id), wanted = () => optionsIn(get('guide-snippet').textContent).groups[0].backgrounds[0];
    input(doc, 'guide-effect', 'galaxies', 'change'); assert(get('guide-density').value === '50' && get('guide-bass').value === '0', 'defaults missing');
    input(doc, 'guide-speed', '60'); input(doc, 'guide-palette', 'ocean', 'change'); input(doc, 'guide-treble', '20');
    assert(JSON.stringify(wanted()) === JSON.stringify({ effect: 'galaxies', palette: 'ocean', speed: 60, treble: 20 }), JSON.stringify(wanted()));
    assert(decodeURIComponent(get('try-workbench').hash).includes('"speed":60'), 'not handed to the workbench');
    get('copy-config').click(); await Promise.resolve(); assert(copy.text === get('guide-snippet').textContent && copy.text.startsWith('<script src="https://cdn.jsdelivr.net/'), 'copied something else');
    input(doc, 'guide-speed', '101'); assert(get('copy-config').disabled && get('try-config').disabled, 'invalid values were allowed');
    get('reset-config').click(); assert(!get('copy-config').disabled && get('guide-speed').value === '50', 'reset failed');
    assert(doc.documentElement.scrollWidth <= 390, 'guide overflows the phone viewport');
  } finally { frame.remove(); }
});
await check('guide help dialog and accessible tabs', async () => {
  const frame = await fixture('../detailed-config-guide.html', doc => doc.getElementById('guide-speed'));
  try {
    const doc = frame.contentDocument;
    doc.querySelector('[aria-label="Help for speed"]').click();
    assert(doc.getElementById('help-dialog').open && doc.getElementById('help-description').textContent.includes('normal pace'), 'wrong help');
    doc.getElementById('close-help').click(); assert(!doc.getElementById('help-dialog').open, 'help did not close');
    doc.getElementById('methods-tab').click();
    assert(doc.getElementById('settings').hidden && !doc.getElementById('methods').hidden, 'tabs did not switch');
    doc.getElementById('methods-tab').dispatchEvent(new doc.defaultView.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    assert(!doc.getElementById('settings').hidden && doc.getElementById('settings-tab').tabIndex === 0, 'keyboard tab selection failed');
  } finally { frame.remove(); }
});
await check('every code sample in the guide and README runs against the library', async () => {
  const guide = new DOMParser().parseFromString(await (await fetch('../detailed-config-guide.html')).text(), 'text/html'), readme = (await (await fetch('../README.md')).text()).replace(/\r\n/g, '\n');
  const samples = [...guide.querySelectorAll('.usage-code code')].map(item => item.textContent).concat([...readme.matchAll(/```(?:js|html)\n([\s\S]*?)```/g)].map(match => match[1].replace(/[\s\S]*<script>\n|<\/script>\s*$/g, '')));
  let tried = 0;
  for (const code of samples) for (const [, options] of code.matchAll(/start\((\{[\s\S]*?\n?\})\);/g)) {
    if (options.includes('...') || options.includes('JSON')) continue;
    const { audio, sound, target, background, ...given } = new Function('console', `return ${options}`)(console), files = typeof background === 'string' && /\.\w+$/.test(background) || background?.source;
    const scene = startAny({ ...given, target: canvas, ...(files ? {} : { background }) }); scene.destroy(); tried++; void [audio, sound, target];
  }
  assert(tried > 15, `only ${tried} samples found`);
});
await check('Start: live controls, copy, reset, slim and immersive layout', async () => {
  const frame = await fixture(`../index.html${sceneLink([{ backgrounds: [{ effect: 'aurora', speed: 0 }] }])}`, doc => doc.getElementById('background-status')?.textContent.includes('Still frame'));
  try {
    const doc = frame.contentDocument, get = id => doc.getElementById(id), copy = catchCopy(frame), first = () => optionsIn(get('current-config-code').textContent).groups[0].backgrounds[0];
    Object.defineProperty(doc.documentElement, 'requestFullscreen', { configurable: true, value: async () => {} });
    input(doc, 'palette', 'ocean', 'change'); assert(first().palette === 'ocean', 'palette not applied');
    get('pause-home').click(); assert(get('pause-home').getAttribute('aria-pressed') === 'true', 'pause failed');
    get('copy-home').click(); await Promise.resolve(); assert(copy.text === get('current-config-code').textContent && copy.text.includes('effect: "aurora"'), 'wrong copy');
    input(doc, 'hex-0', '#123456'); assert(get('palette').value === 'custom' && first().colors[0] === '#123456', 'custom colour failed');
    get('reset-home').click(); assert(get('palette').value === 'original' && get('speed').value === '50' && JSON.stringify(first()) === '{"effect":"aurora"}', 'reset failed');
    for (let turn = 0; turn < 5; turn++) { get('random-home').click(); const speed = Number(get('speed').value); assert(speed >= 48 && speed <= 53, `random speed ${speed}`); }
    get('panel-collapse').click(); assert(get('hero-playground').classList.contains('collapsed'), 'slim failed');
    get('fullscreen-home').click(); assert(doc.body.classList.contains('immersive'), 'immersive layout failed');
    get('exit-fullscreen').click(); assert(!doc.body.classList.contains('immersive'), 'exit immersive failed');
    assert(doc.documentElement.scrollWidth <= 390 && doc.querySelectorAll('.section-nav a').length === 3, 'overflow or navigation');
  } finally { frame.remove(); }
});
await check('Start: an ordinary visit opens fresh and keeps its style on a section link', async () => {
  const frame = await fixture('../index.html', doc => doc.getElementById('background-status')?.textContent.includes('Live background'));
  try {
    const doc = frame.contentDocument, get = id => doc.getElementById(id).value, { openingScene } = await import('../js/settings.js');
    // Request-only effects are skipped by the start page's random draw.
    const pool=EFFECTS.filter(({slug})=>ordinary(slug));
    const style=get('effect'), place=pool.findIndex(({slug})=>slug===style);
    assert(place>=0,'opened on a request-only effect');
    const wanted=openingScene('',()=> (place+.5)/pool.length).groups[0].backgrounds[0].palette || 'original';
    assert(get('palette') === wanted, `opened in ${get('palette')}`); assert(doc.defaultView.location.hash === '', 'the address was pinned to one style');
    doc.querySelector('.skip-link').click(); await wait(30); assert(get('effect') === style && get('palette') === wanted, 'section link changed the background');
  } finally { frame.remove(); }
});
await check('Workbench receives a shared scene and navigation', async () => {
  const frame = await fixture(`../playground.html${sceneLink([{ group: 'sky', every: 12, backgrounds: [{ effect: 'aurora', speed: 0, brightness: 62, colors: ['#06182e', '#187eaa', '#b0f6ef'] }, { effect: 'fog' }] }])}`, doc => doc.getElementById('wall-status')?.textContent.includes('Aurora'));
  try {
    const doc = frame.contentDocument, get = id => doc.getElementById(id).value;
    assert(get('speed') === '0' && get('brightness') === '62' && get('hex-0') === '#06182E' && get('timing') === 'time' && get('group') === 'sky', 'settings lost');
    assert(doc.querySelectorAll('.layer-tab').length === 3 && doc.querySelectorAll('.section-nav a').length === 3 && doc.title.includes('Grand Backgrounds JS'), 'page incomplete');
    assert(doc.documentElement.scrollWidth <= 390, 'overflows a phone');
  } finally { frame.remove(); }
});
await check('shared controls: add, select, order, group, hide, remove, change by themselves and play music', async () => {
  const frame = await fixture(`../index.html${sceneLink([{ backgrounds: [{ effect: 'aurora' }] }])}`, doc => doc.getElementById('current-config-code')?.textContent.includes('aurora'));
  try {
    const doc = frame.contentDocument, get = id => doc.getElementById(id), code = () => optionsIn(get('current-config-code').textContent), tab = place => doc.querySelectorAll('.layer-tab')[place];
    get('layer-add').click(); assert(tab(1).getAttribute('aria-pressed') === 'true' && get('effect').value === 'starfield', 'new background not selected');
    input(doc, 'effect', 'galaxies', 'change'); input(doc, 'blend', 'add', 'change'); input(doc, 'speed', '60'); input(doc, 'transparency', '30'); input(doc, 'morph', '40');
    assert(JSON.stringify(code().groups[1].backgrounds[0]) === JSON.stringify({ effect: 'galaxies', blend: 'add', speed: 60, transparency: 30, morph: 40 }), JSON.stringify(code().groups[1]));
    tab(0).click(); assert(get('speed').value === '50' && get('effect').value === 'aurora', 'settings leaked between backgrounds');
    get('layer-up').click(); assert(code().groups[1].backgrounds[0].effect === 'aurora', 'not raised');
    input(doc, 'group', ' new', 'change'); tab(0).click(); input(doc, 'group', 'group-1', 'change'); assert(code().groups.length === 1 && code().groups[0].backgrounds.length === 2 && code().groups[0].group === 'group-1', 'not grouped');
    input(doc, 'timing', 'beats', 'change'); assert(code().groups[0].beats === 16, 'group trigger missing'); input(doc, 'timing', 'never', 'change'); assert(!('beats' in code().groups[0]), 'trigger stayed');
    get('layer-hide').click(); assert(code().groups[0].backgrounds.some(({ hidden }) => hidden) && get('layer-hide').textContent === 'Show', 'not hidden'); get('layer-hide').click();
    get('music-demo').click(); assert(!get('meters').hidden && code().defaultBass === 60 && code().defaultTreble === 20 && get('mid').value === '30', 'music did not start with the good mix');
    input(doc, 'effect', 'frost', 'change'); assert(!get('meters').hidden, 'changing style stopped the music'); get('music-demo').click(); assert(get('meters').hidden, 'music did not stop');
    input(doc, 'cycle-style', 'tug', 'change'); const cycled = () => code().groups[0].backgrounds.find(({ colorCycle }) => colorCycle)?.colorCycle; assert(cycled() === true, 'no colour cycle');
    input(doc, 'cycle-timing', 'beats', 'change'); input(doc, 'cycle-style', 'center', 'change'); assert(JSON.stringify(cycled()) === JSON.stringify({ beats: 8, style: 'center' }) && get('cycle-timing').value === 'beats', JSON.stringify(cycled()));
    input(doc, 'cycle-style', '', 'change'); assert(!cycled(), 'colour cycle stayed');
    input(doc, 'position', 'above', 'change'); assert(code().position === 'above', 'position missing'); input(doc, 'position', 'behind', 'change');
    input(doc, 'backing-value', 'linear-gradient(red, blue)', 'change'); assert(code().background === 'linear-gradient(red, blue)', 'background missing');
    for (let more = 0; more < 4; more++) get('layer-add').click(); assert(get('layer-add').disabled && code().groups.flatMap(({ backgrounds }) => backgrounds).length === 6, 'no limit at six');
    assert(doc.documentElement.scrollWidth <= 390, 'controls overflow a phone');
    get('layer-remove').click(); assert(!get('layer-add').disabled, 'not removed'); get('reset-home').click(); assert(code().groups.length === 1 && !code().background, 'reset kept something');
  } finally { frame.remove(); }
});
for (const name of ['index', 'basic', 'section', 'switch', 'stack', 'groups', 'morph', 'music', 'microphone', 'show', 'custom-colours', 'colour-cycle', 'weather', 'game']) await check(`example: ${name}`, async () => {
  const frame = await fixture(`../examples/${name}.html`, doc => doc.querySelector('canvas'));
  try {
    const doc = frame.contentDocument; assert(doc.documentElement.scrollWidth <= 390, 'overflows a phone');
    if (name === 'groups') { doc.getElementById('next').click(); doc.getElementById('swap').click(); assert(doc.getElementById('next').disabled, 'swap failed'); }
    if (name === 'stack') { doc.getElementById('toggle').click(); assert(doc.getElementById('toggle').textContent.includes('Show'), 'toggle failed'); }
    if (name === 'switch') input(doc, 'style', 'ember', 'change');
    if (name === 'morph') { input(doc, 'blend', 'difference', 'change'); input(doc, 'morph', '80'); }
    if (name === 'colour-cycle') { input(doc, 'style', 'center', 'change'); input(doc, 'colors', 'list', 'change'); }
    if (name === 'weather') { input(doc, 'storm', 'heavy', 'change'); doc.getElementById('strike').click(); }
  } finally { frame.remove(); }
});
document.getElementById('summary').textContent = `${passed} passed; ${failed} failed`;
document.title = `${failed ? 'FAIL' : 'PASS'} — Grand Backgrounds browser checks`;
