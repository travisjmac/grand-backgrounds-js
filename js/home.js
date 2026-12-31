import { EFFECTS, getEffect, ordinary } from './catalog.js';
import { hasScene, openingScene, randomSettings, readScene } from './settings.js';
import { mountSceneControls } from './scene-controls.js';
import { copyText } from './site.js';
// The page runs on the published single file, so it always shows what visitors get.
import { start } from '../dist/GrandBackgrounds.min.mjs';

const $ = id => document.getElementById(id);
const panel = $('hero-playground');
let dragging = null, controls = null;
const scene = start({ ...openingScene(location.hash), onEffectChange() { controls?.sync(); sync(); } });

for (const item of EFFECTS) {
  if (item.slug === 'spectrum-bars') {
    const heading = document.createElement('h3');
    heading.textContent = 'Old school';
    heading.style.gridColumn = '1 / -1';
    $('styles-grid').append(heading);
  }
  const button = document.createElement('button');
  button.className = 'style-choice'; button.dataset.style = item.slug;
  const title = document.createElement('strong'); title.textContent = item.name;
  const detail = document.createElement('span'); detail.textContent = item.description;
  button.append(title, detail);
  button.addEventListener('click', () => { $('styles-dialog').close(); controls.change({ effect: item.slug }); });
  $('styles-grid').append(button);
}
function sync() {
  if (!controls) return;
  const { selected, hash } = controls, { paused } = scene, { speed, pointer } = selected.get(), others = scene.backgrounds.length - 1;
  $('pause-home').textContent = paused ? 'Resume motion' : 'Pause motion';
  $('pause-home').setAttribute('aria-pressed', String(paused));
  $('background-status').textContent = scene.supported
    ? `${getEffect(selected.effect).name}${others ? ` and ${others} more` : ''} · ${paused ? 'Motion paused.' : speed === 0 ? 'Still frame (speed is zero).' : 'Live background.'} ${pointer === 0 ? 'Pointer effect off.' : 'Move your pointer to disturb the surface.'}`
    : 'WebGL 2 is unavailable. Showing a static background. The guide and configuration still work.';
  $('current-config-code').textContent = controls.snippet;
  $('workbench-link').href = `playground.html${hash}`;
  for (const page of ['playground.html', 'detailed-config-guide.html']) document.querySelector(`.section-nav a[href^="${page}"]`).href = `${page}${hash}`;
  document.querySelectorAll('[data-style]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.style === selected.effect)));
}
controls = mountSceneControls($('scene'), scene, sync);

$('reset-home').addEventListener('click', () => controls.load({ groups: [{ backgrounds: [{ effect: controls.selected.effect }] }] }));
$('pause-home').addEventListener('click', () => { if (scene.paused) scene.resume(); else scene.pause(); sync(); });
$('random-home').addEventListener('click', () => {
  const pool = EFFECTS.filter(({ slug }) => ordinary(slug));
  const { slug } = pool[Math.floor(Math.random() * pool.length)];
  controls.change({ ...randomSettings(slug), effect: slug });
});
$('copy-home').addEventListener('click', async event => {
  await copyText(controls.snippet, event.currentTarget);
  $('config-status').textContent = 'The whole scene is copied, including both script tags.';
});
$('panel-collapse').addEventListener('click', () => {
  const slim = panel.classList.toggle('collapsed');
  $('panel-collapse').textContent = slim ? 'Expand' : 'Slim';
  $('panel-collapse').setAttribute('aria-expanded', String(!slim));
});
$('styles-home').addEventListener('click', () => $('styles-dialog').showModal());
for (const button of document.querySelectorAll('[data-close]')) button.addEventListener('click', () => $(button.dataset.close).close());

function exitImmersive() {
  document.body.classList.remove('immersive'); panel.style.left = ''; panel.style.top = ''; panel.style.transform = '';
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
async function enterImmersive() {
  document.body.classList.add('immersive'); $('scroll-fullscreen').hidden = true;
  if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
    try { await document.documentElement.requestFullscreen(); } catch { /* The page-sized immersive view still works. */ }
  }
}
$('fullscreen-home').addEventListener('click', enterImmersive);
$('scroll-fullscreen').addEventListener('click', enterImmersive);
$('exit-fullscreen').addEventListener('click', exitImmersive);
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) exitImmersive(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !document.querySelector('dialog[open]')) exitImmersive(); });
$('hero-drag-handle').addEventListener('pointerdown', event => {
  if (!document.body.classList.contains('immersive') || event.target.closest('button')) return;
  const rect = panel.getBoundingClientRect(); dragging = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  event.currentTarget.setPointerCapture(event.pointerId);
});
$('hero-drag-handle').addEventListener('pointermove', event => {
  if (!dragging) return;
  panel.style.transform = 'none';
  panel.style.left = `${Math.max(0, Math.min(innerWidth-panel.offsetWidth, event.clientX-dragging.x))}px`;
  panel.style.top = `${Math.max(0, Math.min(innerHeight-panel.offsetHeight, event.clientY-dragging.y))}px`;
});
$('hero-drag-handle').addEventListener('pointerup', () => { dragging = null; });
$('hero-drag-handle').addEventListener('pointercancel', () => { dragging = null; });
window.addEventListener('resize', () => { if (document.body.classList.contains('immersive')) { panel.style.left = ''; panel.style.top = ''; panel.style.transform = ''; } });
const observer = new IntersectionObserver(([entry]) => { $('scroll-fullscreen').hidden = entry.isIntersecting || document.body.classList.contains('immersive'); });
observer.observe(panel);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => setTimeout(sync));
window.addEventListener('pagehide', event => { if (!event.persisted) observer.disconnect(); });
window.addEventListener('hashchange', () => {
  // Ordinary section anchors do not change the background.
  if (hasScene(location.hash)) { const shared = readScene(location.hash); if (shared) controls.load(shared); }
});
sync();
