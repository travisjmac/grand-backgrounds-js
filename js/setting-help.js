// Names and explanations of the settings, shared by the controls and the guide.
import { BLEND_MODES, TRANSITIONS } from './compositor.js';
import { COLOR_PRESETS } from './config.js';

const title = text => text[0].toUpperCase() + text.slice(1);
const same = names => names.map(name => [name, title(name)]);
/** Settings that are picked from a list: [value, name shown]. */
export const CHOICES = {
  palette: { label: 'Colours', help: 'Original keeps the style’s own colours. A named palette remaps its light into three colours.', options: [...Object.entries(COLOR_PRESETS).map(([key, { name }]) => [key, name]), ['custom', 'Custom colours']] },
  blend: { label: 'Blend', help: 'How this background mixes with what is beneath it.', options: same(BLEND_MODES) },
  morphType: { label: 'Morph bends', help: 'What a morph bends besides the backgrounds beneath. None is a normal background that bends nothing.', options: [['none', 'Nothing'], ['target', 'The target’s background'], ['provided', 'The background you gave'], ['page', 'The page itself (Chrome, Edge)'], ['auto', 'Whichever background there is']] },
  pulse: { label: 'Fades with', help: 'Lets one part of the music open and close the whole background.', options: [['none', 'Nothing'], ['bass', 'Bass'], ['mid', 'Mids'], ['treble', 'Treble'], ['level', 'Overall level'], ['beat', 'Each beat']] },
  tint: { label: 'Tint', help: 'Recolours the finished background.', options: [['none', 'None'], ['warm', 'Warm'], ['cool', 'Cool'], ['rainbow', 'Full rainbow'], ['mono', 'Monochrome']] },
  transition: { label: 'Changes with', help: 'How it goes from one style to another. Cut changes at once. Never keeps the style when its group changes.', options: [...same(TRANSITIONS), ['never', 'Never changes']] },
};
/** How a colour cycle looks, with "" for none. */
export const CYCLES = [['', 'Off'], ['tug', 'Tug of war'], ['center', 'Out from the centre'], ['fade', 'Fade']];
/** Ready-made timings and colour lists for a colour cycle. */
export const CYCLE_TIMINGS = {
  time: { name: 'Every 3 to 10 seconds', values: {} },
  steady: { name: 'Every 2 seconds', values: { every: 2 } },
  flow: { name: 'Nonstop', values: { every: 1, duration: 3000 } },
  fast: { name: 'As fast as is safe', values: { every: 0.34, duration: 300 } },
  beats: { name: 'Every 8 beats', values: { beats: 8 } },
  quick: { name: 'Every 2 beats', values: { beats: 2, duration: 400 } },
  moments: { name: 'Big moments in the song', values: { every: 20, moments: true } },
};
export const CYCLE_COLORS = [['random', 'Made up at random'], ['named', 'All named palettes'], ['mine', 'The colours above, one by one']];
/** Ready-made triggers for a group. */
export const TIMINGS = {
  never: { name: 'Never', triggers: { every: 0, beats: 0, moments: false } },
  time: { name: 'Every 12 seconds', triggers: { every: 12, beats: 0, moments: false } },
  beats: { name: 'Every 16 beats', triggers: { every: 9, beats: 16, moments: false } },
  moments: { name: 'Big moments in the song', triggers: { every: 20, beats: 0, moments: true } },
  random: { name: 'Random timing', triggers: { every: [3, 15], beats: [4, 32], moments: false } },
};
export const timingOf = ({ every, beats, moments }) => Object.keys(TIMINGS).find(name => JSON.stringify(TIMINGS[name].triggers) === JSON.stringify({ every, beats, moments })) || 'own';
/** The triggers as a page would write them, without those that are off. */
export const triggersFor = name => Object.fromEntries(Object.entries(TIMINGS[name].triggers).map(([key, value]) => [key, value || null]));
