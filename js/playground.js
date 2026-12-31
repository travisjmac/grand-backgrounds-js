import { EFFECTS, getEffect, ordinary } from './catalog.js';
import { openingScene, randomSettings, readScene } from './settings.js';
import { mountSceneControls } from './scene-controls.js';
import { copyText } from './site.js';
// The workbench runs on the published single file, like any other website.
import { start } from '../dist/GrandBackgrounds.min.mjs';

const $ = id => document.getElementById(id);
const panel = $('wall-controls'), toggle = $('toggle-controls');
const WANDERING = ['distortion', 'scale', 'brightness'];
let controls = null, driftTimer = 0, driftClock = 0, drift = null; // drift holds the background and the values it wanders around.

const scene = start({ ...(readScene(location.hash) || openingScene('', () => 0)), onEffectChange() { if (drift) startDrift(); controls?.sync(); refresh(); } });

const near = () => Object.fromEntries(WANDERING.map(key => [key, drift.around[key]]));
function startDrift() { const settings = controls.selected.get(); drift = { layer: controls.selected, around: Object.fromEntries(WANDERING.map(key => [key, settings[key]])) }; }
function settle() { if (drift && !drift.layer.removed) drift.layer.set(near()); }
/** After a change: `partial` holds the settings the visitor touched. */
function changed(partial) {
  if (drift) {
    for (const key of WANDERING) if (partial[key] !== undefined) drift.around[key] = partial[key];
    settle();
    if (drift.layer !== controls.selected) startDrift();
    controls.sync();
  }
  refresh();
}

function refresh() {
  if (!controls) return;
  const { selected, hash } = controls, { paused } = scene;
  for (const page of ['index.html', 'detailed-config-guide.html']) document.querySelectorAll(`.section-nav a[href^="${page}"], .wall-docs a[href^="${page}"]`).forEach(link => { link.href = `${page}${hash}`; });
  document.querySelectorAll('[data-style]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.style === selected.effect)));
  $('pause-wall').textContent = paused ? 'Resume motion' : 'Pause motion';
  $('pause-wall').setAttribute('aria-pressed', String(paused));
  $('wall-status').textContent = scene.supported
    ? `${getEffect(selected.effect).name} · ${drift ? 'Drifting around these settings. ' : ''}${paused ? 'Motion paused. Controls and pointer still work.' : selected.get().pointer === 0 ? 'Pointer effect off.' : 'Move your pointer to disturb the flow.'}`
    : 'WebGL 2 is unavailable. Showing a static background instead.';
}
controls = mountSceneControls($('scene'), scene, changed);

$('collection').addEventListener('change', event => {
  const selected = event.target.value;
  for (const button of document.querySelectorAll('[data-style]')) {
    const retro = Boolean(button.querySelector('.retro-art'));
    button.hidden = selected !== 'all' && (selected === 'retro') !== retro;
  }
});
document.querySelectorAll('[data-style]').forEach(button => button.addEventListener('click', () => {
  controls.change({ effect: button.dataset.style });
}));
$('surprise-wall').addEventListener('click', () => {
  const others = EFFECTS.filter(({ slug }) => ordinary(slug) && slug !== controls.selected.effect), { slug } = others[Math.floor(Math.random() * others.length)];
  controls.change({ ...randomSettings(slug), effect: slug });
});
$('drift-wall').addEventListener('click', event => {
  if (drift) { settle(); drift = null; } else startDrift();
  event.currentTarget.setAttribute('aria-pressed', String(Boolean(drift)));
  event.currentTarget.textContent = drift ? 'Stop drifting' : 'Let it drift';
  clearInterval(driftTimer);
  if (drift) driftTimer = setInterval(() => {
    if (scene.paused || document.hidden || drift.layer.removed) return;
    driftClock += 0.05;
    const wave = Math.sin(driftClock * 0.35), { distortion, scale, brightness } = drift.around;
    drift.layer.set({ distortion: distortion + wave * 14, scale: scale + wave * 7, brightness: brightness + Math.sin(driftClock * 0.22) * 6 });
  }, 50);
  controls.sync(); refresh();
});
$('pause-wall').addEventListener('click', () => { if (scene.paused) scene.resume(); else scene.pause(); refresh(); });
$('reset-wall').addEventListener('click', () => { if (drift) $('drift-wall').click(); controls.load({ groups: [{ backgrounds: [{ effect: controls.selected.effect }] }] }); });
$('copy-wall').addEventListener('click', event => {
  settle();
  const { hash } = controls;
  history.replaceState(null, '', hash);
  copyText(`${location.origin}${location.pathname}${hash}`, event.currentTarget);
});
toggle.addEventListener('click', () => {
  panel.hidden = !panel.hidden;
  toggle.textContent = panel.hidden ? 'Show controls' : 'Hide controls';
  toggle.setAttribute('aria-expanded', String(!panel.hidden));
});
$('fullscreen-wall').addEventListener('click', async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { $('wall-status').textContent = 'Fullscreen is unavailable here.'; }
});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => setTimeout(refresh));
refresh();
