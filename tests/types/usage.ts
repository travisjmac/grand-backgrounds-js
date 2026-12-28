import { start, effects, version, type Config, type EffectName, type Name } from 'grand-backgrounds-js';
import { start as startAurora } from 'grand-backgrounds-js/effects/aurora';

const scene = start({
  target: '#hero', background: { source: 'forest.mp4', fit: 'contain' },
  defaultTransition: 'fade', defaultBass: 60, defaultEvery: [3, 15], defaultMoments: null,
  groups: [
    { group: 'sky', backgrounds: [{ effect: 'starfield', transition: 'never', bass: 80, colors: ['#112233'] }] },
    { group: 'storm', beats: [4, 32], backgrounds: [{ effect: 'fog', transparency: 40, speed: null }, { id: 'rain', effect: 'rainstorm', effects: ['rainstorm', 'snowstorm'], morph: 35, morphType: 'provided', blend: 'difference' }] },
  ],
  onEffectChange(background, instance) { const next: EffectName = background.effect; instance.pause(); void next; },
});
const name: Name = scene.add({ backgrounds: [{ effect: 'galaxies' }] }, { index: 0 });
scene.change(name, { effect: 'ember', transition: 'ripple', transitionDuration: 900, every: 20 }).change('rain', { storm: 'heavy' }).next('storm').hide('storm').show('storm', { duration: 500 }).move('sky', 1).remove(name);
scene.set({ position: 'above', clearDark: true, defaultSpeed: 60 }).playSound({ volume: 40 }).strike().stopSound().connectAudio('#player').setAudio({ beat: 100 });
scene.change('sky', { colorCycle: { colors: ['ocean', '#7b2ff7', ['#112233', '#445566']], every: [3, 10], beats: 8, style: 'center' } }).set({ defaultColorCycle: true });
// @ts-expect-error Unknown cycle styles are caught.
scene.change('sky', { colorCycle: { style: 'spin' } });
scene.backgrounds[0]!.set({ treble: 20 }).move(0, { group: null }).remove();
const speed: number = scene.groups[0]!.backgrounds[0]!.get().speed;
const saved: Config = scene.getConfig();
start({ target: document.body, ...saved });
startAurora({ groups: [{ backgrounds: [{ palette: 'ocean' }] }] }).destroy();
start();
const names: string = effects.map(item => item.name).join() + version + speed;
void names;
// @ts-expect-error Unknown styles are caught while typing.
scene.change('sky', { effect: 'lava' });
// @ts-expect-error Unknown blend modes are caught too.
scene.add({ backgrounds: [{ blend: 'burn' }] });
// @ts-expect-error A trigger belongs to the group.
scene.add({ backgrounds: [{ effect: 'fog', beats: 4 }] });
// @ts-expect-error Backgrounds go inside a group.
start({ backgrounds: [{ effect: 'fog' }] });
